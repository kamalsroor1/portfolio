#!/usr/bin/env node
/**
 * Builds the IP → country lookup used by public/analytics-lib.php (ks_country).
 *
 *   node scripts/build-geoip.mjs <out-dir>      e.g. out/_private (blocked by its own .htaccess)
 *
 * Source: DB-IP "IP to Country Lite" (CC BY 4.0, https://db-ip.com), updated monthly.
 * Output: geo4.bin (IPv4) and geo6.bin (IPv6): sorted fixed-width records of
 * [range start, big-endian (4 or 16 bytes)][country code, 2 ASCII bytes]. Adjacent ranges with the same
 * country are merged. The server binary-searches the file, so visitor IPs never leave the server.
 *
 * Never fails the build: on any error it logs and exits 0 (the dashboard then just shows no countries).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { isIPv4 } from "node:net";

const outDir = process.argv[2] ?? "out/_private";
const log = (...m) => console.log("[geoip]", ...m);

function monthUrl(offset) {
  const d = new Date();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() - offset);
  const ym = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  return `https://download.db-ip.com/free/dbip-country-lite-${ym}.csv.gz`;
}

function ipv4Bytes(ip) {
  return Buffer.from(ip.split(".").map(Number));
}

function ipv6Bytes(ip) {
  // expand "::" and any embedded IPv4 tail, then pack 8 groups
  let [head, tail] = ip.includes("::") ? ip.split("::") : [ip, null];
  const parts = (s) => (s ? s.split(":") : []);
  let h = parts(head), t = parts(tail);
  const v4 = (arr) => {
    const last = arr[arr.length - 1];
    if (last && last.includes(".")) {
      const b = ipv4Bytes(last);
      arr.splice(-1, 1, ((b[0] << 8) | b[1]).toString(16), ((b[2] << 8) | b[3]).toString(16));
    }
  };
  if (tail === null) v4(h); else v4(t);
  const groups = tail === null ? h : [...h, ...Array(8 - h.length - t.length).fill("0"), ...t];
  const buf = Buffer.alloc(16);
  groups.forEach((g, i) => buf.writeUInt16BE(parseInt(g || "0", 16), i * 2));
  return buf;
}

async function main() {
  let gz = null;
  for (const offset of [0, 1]) {
    const url = monthUrl(offset);
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (res.ok) {
        gz = Buffer.from(await res.arrayBuffer());
        log(`downloaded ${url} (${(gz.length / 1e6).toFixed(1)} MB)`);
        break;
      }
      log(`${url} → HTTP ${res.status}`);
    } catch (e) {
      log(`${url} → ${e.message}`);
    }
  }
  if (!gz) return log("no database downloaded; countries will be empty");

  const v4 = [], v6 = [];
  for (const line of gunzipSync(gz).toString("utf8").split("\n")) {
    if (!line) continue;
    const [start, , cc] = line.split(",");
    if (!cc || cc.length !== 2) continue;
    const rec = isIPv4(start) ? { list: v4, bytes: ipv4Bytes(start) } : { list: v6, bytes: ipv6Bytes(start) };
    const prev = rec.list[rec.list.length - 1];
    if (prev && prev.cc === cc) continue; // contiguous range, same country
    rec.list.push({ bytes: rec.bytes, cc });
  }

  mkdirSync(outDir, { recursive: true });
  for (const [name, list, width] of [["geo4.bin", v4, 4], ["geo6.bin", v6, 16]]) {
    const buf = Buffer.alloc(list.length * (width + 2));
    list.forEach((r, i) => {
      r.bytes.copy(buf, i * (width + 2));
      buf.write(r.cc, i * (width + 2) + width, "ascii");
    });
    writeFileSync(join(outDir, name), buf);
    log(`${name}: ${list.length} ranges, ${(buf.length / 1e6).toFixed(2)} MB`);
  }
}

main().catch((e) => log(`failed, countries will be empty: ${e.message}`));

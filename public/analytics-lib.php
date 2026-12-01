<?php
/**
 * Shared helpers for notify.php (collects events) and stats.php (dashboard).
 *
 * Config comes from two places (the second overrides the first):
 *   public_html/_private/config.php  written by CI from GitHub secrets (STATS_PASSWORD, TELEGRAM_BOT_TOKEN,
 *                                    TELEGRAM_CHAT_ID); the folder is blocked by its own .htaccess
 *   kamal-notify.php                 optional, one level ABOVE the web root, edited by hand on the server
 * Data lives one level above the web root, which deploys never touch:
 *   kamal-analytics.sqlite the events database (created automatically)
 *   kamal-analytics.salt   random salt for the daily visitor hash (created automatically)
 *
 * Privacy: no cookies for visitors and no raw IPs. A visitor is a hash of
 * salt + day + IP + user agent, so the same person counts once per day and can't be traced across days.
 */

if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) {
    http_response_code(404);
    exit;
}

const KS_TZ = 'Africa/Cairo';
const KS_RETENTION_DAYS = 400;

function ks_private_dir(): string
{
    $env = getenv('KS_DATA_DIR');
    if ($env) return rtrim($env, '/');
    return dirname(rtrim($_SERVER['DOCUMENT_ROOT'] ?? __DIR__, '/'));
}

function ks_config(): array
{
    static $cfg = null;
    if ($cfg !== null) return $cfg;
    $cfg = [];
    foreach ([__DIR__ . '/_private/config.php', ks_private_dir() . '/kamal-notify.php'] as $file) {
        if (!is_readable($file)) continue;
        $part = require $file;
        if (is_array($part)) $cfg = array_merge($cfg, array_filter($part, fn($v) => is_string($v) && $v !== ''));
    }
    return $cfg;
}

function ks_db(): ?PDO
{
    static $db = false;
    if ($db !== false) return $db;
    $db = null;
    if (!class_exists('PDO') || !in_array('sqlite', PDO::getAvailableDrivers(), true)) return null;
    try {
        $pdo = new PDO('sqlite:' . ks_private_dir() . '/kamal-analytics.sqlite', null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
        $pdo->exec('PRAGMA busy_timeout = 3000');
        $pdo->exec('CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY,
            ts INTEGER NOT NULL,
            day TEXT NOT NULL,
            hour INTEGER NOT NULL,
            type TEXT NOT NULL,
            path TEXT,
            ref TEXT,
            label TEXT,
            target TEXT,
            device TEXT,
            browser TEXT,
            os TEXT,
            lang TEXT,
            country TEXT,
            vh TEXT
        )');
        $pdo->exec('CREATE INDEX IF NOT EXISTS events_day_type ON events (day, type)');
        $db = $pdo;
    } catch (Throwable $e) {
        error_log('[analytics] ' . $e->getMessage());
    }
    return $db;
}

function ks_salt(): string
{
    $file = ks_private_dir() . '/kamal-analytics.salt';
    $salt = is_readable($file) ? trim((string) file_get_contents($file)) : '';
    if ($salt === '') {
        $salt = bin2hex(random_bytes(16));
        @file_put_contents($file, $salt, LOCK_EX);
    }
    return $salt;
}

function ks_now(): DateTime
{
    return new DateTime('now', new DateTimeZone(KS_TZ));
}

/**
 * IP → ISO country code from the DB-IP Lite tables built at deploy time (scripts/build-geoip.mjs):
 * sorted [range start][2-letter code] records, binary-searched on disk. The IP is never stored or sent anywhere.
 * IP Geolocation by DB-IP (https://db-ip.com), CC BY 4.0.
 */
function ks_country(string $ip): ?string
{
    $packed = @inet_pton($ip);
    if ($packed === false) return null;
    if (strlen($packed) === 16 && str_starts_with($packed, str_repeat("\0", 10) . "\xff\xff")) $packed = substr($packed, 12); // ::ffff:a.b.c.d
    $width = strlen($packed);
    $file = __DIR__ . '/_private/' . ($width === 4 ? 'geo4.bin' : 'geo6.bin');
    $rec = $width + 2;
    $fh = @fopen($file, 'rb');
    if (!$fh) return null;
    $n = intdiv((int) filesize($file), $rec);
    $lo = 0;
    $hi = $n - 1;
    $found = null;
    while ($lo <= $hi) {
        $mid = ($lo + $hi) >> 1;
        fseek($fh, $mid * $rec);
        $row = fread($fh, $rec);
        if (strcmp(substr($row, 0, $width), $packed) <= 0) {
            $found = substr($row, $width, 2);
            $lo = $mid + 1;
        } else {
            $hi = $mid - 1;
        }
    }
    fclose($fh);
    return $found && preg_match('/^[A-Z]{2}$/', $found) && $found !== 'ZZ' ? $found : null;
}

function ks_is_bot(string $ua): bool
{
    return $ua === '' || (bool) preg_match('/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|whatsapp|telegram|curl|wget|python|httpclient|java\/|go-http|monitor|uptime|scan/i', $ua);
}

function ks_browser(string $ua): string
{
    foreach (['Edg/' => 'Edge', 'OPR/' => 'Opera', 'SamsungBrowser' => 'Samsung', 'Firefox/' => 'Firefox', 'FxiOS' => 'Firefox', 'CriOS' => 'Chrome', 'Chrome/' => 'Chrome', 'Safari/' => 'Safari'] as $needle => $name) {
        if (stripos($ua, $needle) !== false) return $name;
    }
    return 'Other';
}

function ks_os(string $ua): string
{
    foreach (['iPhone' => 'iOS', 'iPad' => 'iOS', 'Android' => 'Android', 'Windows' => 'Windows', 'Mac OS X' => 'macOS', 'CrOS' => 'ChromeOS', 'Linux' => 'Linux'] as $needle => $name) {
        if (stripos($ua, $needle) !== false) return $name;
    }
    return 'Other';
}

function ks_clean(?string $v, int $max, string $pattern = '/[^\p{L}\p{N}\/\-_.:?=&%#@+~ ]/u'): ?string
{
    if ($v === null) return null;
    $v = trim(preg_replace($pattern, '', $v) ?? '');
    return $v === '' ? null : mb_substr($v, 0, $max);
}

/** Records one event. Returns false when it was skipped (bot, owner, bad input, no storage). */
function ks_record(array $in): bool
{
    $ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
    if (ks_is_bot($ua) || !empty($_COOKIE['ks_owner'])) return false;

    $type = (string) ($in['type'] ?? '');
    if ($type === 'visit') $type = 'pageview'; // older clients
    if (!in_array($type, ['pageview', 'cv', 'click', 'chat'], true)) return false;

    $db = ks_db();
    if (!$db) return false;

    $path = ks_clean(is_string($in['path'] ?? null) ? $in['path'] : '/', 200) ?? '/';
    if ($path[0] !== '/') $path = '/';
    $path = strtok($path, '?#') ?: '/';
    if (!str_ends_with($path, '/') && !str_contains(basename($path), '.')) $path .= '/';

    $now = ks_now();
    $day = $now->format('Y-m-d');
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
    $vh = substr(hash('sha256', ks_salt() . '|' . $day . '|' . $ip . '|' . $ua), 0, 16);
    $country = ks_clean($_SERVER['HTTP_CF_IPCOUNTRY'] ?? $_SERVER['GEOIP_COUNTRY_CODE'] ?? null, 2, '/[^A-Za-z]/') ?? ks_country($ip);

    $stmt = $db->prepare('INSERT INTO events (ts, day, hour, type, path, ref, label, target, device, browser, os, lang, country, vh)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([
        $now->getTimestamp(),
        $day,
        (int) $now->format('G'),
        $type,
        $path,
        $type === 'pageview' ? ks_clean(is_string($in['ref'] ?? null) ? $in['ref'] : null, 80, '/[^A-Za-z0-9.\-_]/') : null,
        $type === 'click' ? ks_clean(is_string($in['label'] ?? null) ? $in['label'] : null, 40, '/[^a-z0-9\-]/') : null,
        $type === 'click' ? ks_clean(is_string($in['target'] ?? null) ? $in['target'] : null, 200) : null,
        !empty($in['mobile']) ? 'mobile' : 'desktop',
        ks_browser($ua),
        ks_os($ua),
        ks_clean(is_string($in['lang'] ?? null) ? $in['lang'] : null, 12, '/[^A-Za-z\-]/'),
        $country ? strtoupper($country) : null,
        $vh,
    ]);

    if (random_int(1, 200) === 1) {
        $db->prepare('DELETE FROM events WHERE ts < ?')->execute([time() - KS_RETENTION_DAYS * 86400]);
    }
    return true;
}

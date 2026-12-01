/**
 * Visitor / CV-opened pings. The browser only talks to our own `/notify.php` (public/notify.php),
 * which holds the Telegram token server-side; no secret ships in the bundle.
 */
export function notify(type: "visit" | "cv"): void {
  if (typeof navigator === "undefined") return;
  const body = JSON.stringify({ type, mobile: /mobile|iphone|ipad|android/i.test(navigator.userAgent) });
  try {
    // text/plain keeps it a "simple" request; sendBeacon survives the CV link opening a new tab.
    const blob = new Blob([body], { type: "text/plain" });
    if (navigator.sendBeacon?.("/notify.php", blob)) return;
    void fetch("/notify.php", { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
  } catch {
    /* never break the page for analytics */
  }
}

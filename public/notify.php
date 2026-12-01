<?php
/**
 * Event collector for the static site (Hostinger runs PHP next to the exported HTML).
 *
 * Browser → POST /notify.php  body: {"type":"pageview"|"cv"|"click"|"chat", "path", "ref", "label", "target", "first", "mobile", "lang"}
 *  1. Stores the event for the /stats.php dashboard (see analytics-lib.php; data lives outside the web root).
 *  2. Pings Telegram on a session's first page view and on every CV open. The bot token never reaches
 *     the browser: it lives in ~/domains/kamal-sroor.online/kamal-notify.php, one level above public_html:
 *       <?php return ['token' => '123:ABC...', 'chat_id' => '123456789', 'stats_password' => '...'];
 *     No config file → events are still stored, Telegram is skipped.
 */

require __DIR__ . '/analytics-lib.php';

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    exit;
}

// Same-site only (sendBeacon / fetch from the site itself).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $host) {
    http_response_code(403);
    exit;
}

$body = json_decode(file_get_contents('php://input', false, null, 0, 2048) ?: '', true);
if (!is_array($body)) {
    http_response_code(400);
    exit;
}
$type = ($body['type'] ?? '') === 'visit' ? 'pageview' : (string) ($body['type'] ?? '');
$firstVisit = ($body['type'] ?? '') === 'visit' || ($type === 'pageview' && !empty($body['first']));

try {
    $stored = ks_record($body);
} catch (Throwable $e) {
    error_log('[analytics] ' . $e->getMessage());
    $stored = false;
}

// ---- Telegram ping: first page view of a session, or a CV open ----
$notify = $stored && ($type === 'cv' || $firstVisit);
$config = $notify ? ks_config() : [];
$token = $config['token'] ?? '';
$chatId = $config['chat_id'] ?? '';
if (!$notify || $token === '' || $chatId === '') {
    http_response_code(204);
    exit;
}

// Rate limit per IP and type: 5 visit pings and 5 CV pings per day.
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$kind = $type === 'cv' ? 'cv' : 'visit';
$bucket = sys_get_temp_dir() . '/ks-notify-' . hash('sha256', $ip . '|' . $kind . '|' . gmdate('Y-m-d'));
$count = (int) @file_get_contents($bucket);
if ($count >= 5) {
    http_response_code(204);
    exit;
}
@file_put_contents($bucket, (string) ($count + 1), LOCK_EX);

$time = ks_now()->format('Y-m-d H:i');
$device = !empty($body['mobile']) ? '📱 موبايل' : '💻 كمبيوتر';
$page = is_string($body['path'] ?? null) ? mb_substr(preg_replace('/[^\w\/\-.]/u', '', $body['path']), 0, 80) : '/';
$ref = is_string($body['ref'] ?? null) && $body['ref'] !== '' ? "\n↩️ من: " . mb_substr(preg_replace('/[^A-Za-z0-9.\-_]/', '', $body['ref']), 0, 60) : '';
$text = $kind === 'cv'
    ? "📄 زائر فتح الـ CV\n📅 {$time} (القاهرة)\n{$device}\n🌐 kamal-sroor.online"
    : "🌐 زيارة جديدة للموقع\n📅 {$time} (القاهرة)\n{$device}\n📍 {$page}{$ref}\n🌐 kamal-sroor.online";

$ctx = stream_context_create([
    'http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json\r\n",
        'content' => json_encode(['chat_id' => $chatId, 'text' => $text, 'disable_web_page_preview' => true]),
        'timeout' => 5,
        'ignore_errors' => true,
    ],
]);
@file_get_contents('https://api.telegram.org/bot' . $token . '/sendMessage', false, $ctx);

http_response_code(204);

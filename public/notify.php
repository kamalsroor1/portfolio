<?php
/**
 * Tiny Telegram relay for the static site (Hostinger runs PHP next to the exported HTML).
 * The bot token never reaches the browser: it lives in a config file OUTSIDE the web root,
 * one level above public_html, which deploys never touch:
 *
 *   ~/domains/kamal-sroor.online/kamal-notify.php
 *   <?php return ['token' => '123:ABC...', 'chat_id' => '123456789'];
 *
 * Browser → POST /notify.php  body: {"type":"visit"|"cv","mobile":true|false}
 * No config file → silently does nothing (204).
 */

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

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

$configFile = dirname($_SERVER['DOCUMENT_ROOT'] ?? __DIR__) . '/kamal-notify.php';
if (!is_readable($configFile)) {
    http_response_code(204);
    exit;
}
$config = require $configFile;
$token = $config['token'] ?? '';
$chatId = $config['chat_id'] ?? '';
if ($token === '' || $chatId === '') {
    http_response_code(204);
    exit;
}

$body = json_decode(file_get_contents('php://input', false, null, 0, 512) ?: '', true);
$type = is_array($body) && ($body['type'] ?? '') === 'cv' ? 'cv' : 'visit';
$mobile = is_array($body) && !empty($body['mobile']);

// Rate limit per IP and type: 5 visit pings and 5 CV pings per day.
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$bucket = sys_get_temp_dir() . '/ks-notify-' . hash('sha256', $ip . '|' . $type . '|' . gmdate('Y-m-d'));
$count = (int) @file_get_contents($bucket);
if ($count >= 5) {
    http_response_code(429);
    exit;
}
@file_put_contents($bucket, (string) ($count + 1), LOCK_EX);

$time = (new DateTime('now', new DateTimeZone('Africa/Cairo')))->format('Y-m-d H:i');
$device = $mobile ? '📱 موبايل' : '💻 كمبيوتر';
$text = $type === 'cv'
    ? "📄 زائر فتح الـ CV\n📅 {$time} (القاهرة)\n{$device}\n🌐 kamal-sroor.online"
    : "🌐 زيارة جديدة للموقع\n📅 {$time} (القاهرة)\n{$device}\n🌐 kamal-sroor.online";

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

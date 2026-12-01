<?php
/**
 * Private analytics dashboard: https://kamal-sroor.online/stats.php
 * Password = 'stats_password' in ~/domains/kamal-sroor.online/kamal-notify.php (outside the web root).
 * Data comes from notify.php via analytics-lib.php. No external scripts, fonts or images.
 */

require __DIR__ . '/analytics-lib.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

$secure = (($_SERVER['HTTPS'] ?? '') !== '' && ($_SERVER['HTTPS'] ?? '') !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
session_name('ks_stats');
session_set_cookie_params(['lifetime' => 0, 'path' => '/stats.php', 'secure' => $secure, 'httponly' => true, 'samesite' => 'Strict']);
// Only start a session for someone logging in or already logged in (no session files for bots).
if (isset($_COOKIE['ks_stats']) || ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    session_start();
    if (!empty($_SESSION['ok']) && time() - (int) ($_SESSION['seen'] ?? 0) > 6 * 3600) $_SESSION = []; // 6 h idle timeout
    if (!empty($_SESSION['ok'])) $_SESSION['seen'] = time();
}

function h($v): string
{
    return htmlspecialchars((string) $v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
function n($v): string
{
    return number_format((float) $v);
}

$config = ks_config();
$password = (string) ($config['stats_password'] ?? '');
$error = '';

// ---- auth ----
if (isset($_GET['logout'])) {
    $_SESSION = [];
    session_destroy();
    header('Location: stats.php');
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && isset($_POST['password'])) {
    // Brute-force limit, race-safe: 5 failures per IP per 15 min and 30 failures overall per hour.
    // The attempt is recorded under an exclusive lock BEFORE the password is checked.
    $ipKey = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '0');
    $fh = fopen(sys_get_temp_dir() . '/ks-stats-login.json', 'c+');
    $allowed = false;
    if ($fh && flock($fh, LOCK_EX)) {
        $st = json_decode((string) stream_get_contents($fh), true) ?: [];
        $now = time();
        $all = array_values(array_filter($st['all'] ?? [], fn($t) => $t > $now - 3600));
        $mine = array_values(array_filter($st['ip'][$ipKey] ?? [], fn($t) => $t > $now - 900));
        if (count($mine) < 5 && count($all) < 30) {
            $allowed = true;
            $all[] = $now;
            $mine[] = $now;
        }
        $st['all'] = $all;
        $st['ip'] = array_filter(array_map(fn($l) => array_values(array_filter($l, fn($t) => $t > $now - 900)), $st['ip'] ?? []));
        $st['ip'][$ipKey] = $mine;
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($st));
        fflush($fh);
        flock($fh, LOCK_UN);
    }
    if ($fh) fclose($fh);

    if (!$allowed) {
        $error = 'محاولات كتير. جرّب تاني بعد شوية.';
    } elseif ($password !== '' && hash_equals($password, (string) $_POST['password'])) {
        session_regenerate_id(true);
        $_SESSION['ok'] = true;
        $_SESSION['seen'] = time();
        // A successful login clears this IP's failures.
        $fh = fopen(sys_get_temp_dir() . '/ks-stats-login.json', 'c+');
        if ($fh && flock($fh, LOCK_EX)) {
            $st = json_decode((string) stream_get_contents($fh), true) ?: [];
            unset($st['ip'][$ipKey]);
            ftruncate($fh, 0);
            rewind($fh);
            fwrite($fh, json_encode($st));
            flock($fh, LOCK_UN);
        }
        if ($fh) fclose($fh);
        header('Location: stats.php');
        exit;
    } else {
        usleep(300000);
        $error = 'كلمة السر غلط.';
    }
}

// Exclude the owner's own visits: a long-lived cookie that notify.php checks.
if (!empty($_SESSION['ok']) && isset($_GET['me'])) {
    $on = $_GET['me'] === '1';
    setcookie('ks_owner', $on ? '1' : '', ['expires' => $on ? time() + 3 * 365 * 86400 : time() - 3600, 'path' => '/', 'secure' => $secure, 'httponly' => true, 'samesite' => 'Lax']);
    header('Location: stats.php' . (isset($_GET['d']) ? '?d=' . (int) $_GET['d'] : ''));
    exit;
}

$authed = !empty($_SESSION['ok']);
$db = $authed ? ks_db() : null;

// ---- range ----
$ranges = [1 => 'النهارده', 7 => '٧ أيام', 30 => '٣٠ يوم', 90 => '٩٠ يوم', 365 => 'سنة'];
$d = (int) ($_GET['d'] ?? 30);
if (!isset($ranges[$d])) $d = 30;
$today = ks_now();
$to = $today->format('Y-m-d');
$from = (clone $today)->modify('-' . ($d - 1) . ' days')->format('Y-m-d');
$prevTo = (clone $today)->modify('-' . $d . ' days')->format('Y-m-d');
$prevFrom = (clone $today)->modify('-' . (2 * $d - 1) . ' days')->format('Y-m-d');

function q(PDO $db, string $sql, array $p = []): array
{
    $s = $db->prepare($sql);
    $s->execute($p);
    return $s->fetchAll();
}
function one(PDO $db, string $sql, array $p = []): int
{
    $s = $db->prepare($sql);
    $s->execute($p);
    return (int) $s->fetchColumn();
}

// ---- CSV export ----
if ($authed && $db && ($_GET['export'] ?? '') === 'csv') {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="kamal-sroor-analytics-' . $from . '-to-' . $to . '.csv"');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF");
    fputcsv($out, ['time', 'type', 'path', 'referrer', 'label', 'target', 'device', 'browser', 'os', 'lang', 'country', 'visitor']);
    $s = $db->prepare('SELECT ts, type, path, ref, label, target, device, browser, os, lang, country, vh FROM events WHERE day BETWEEN ? AND ? ORDER BY ts');
    $s->execute([$from, $to]);
    while ($r = $s->fetch()) {
        $r['ts'] = (new DateTime('@' . $r['ts']))->setTimezone(new DateTimeZone(KS_TZ))->format('Y-m-d H:i:s');
        // Values come from visitors: neutralise spreadsheet formulas.
        $r = array_map(fn($v) => is_string($v) && preg_match('/^[=+\-@\t\r]/', $v) ? "'" . $v : $v, $r);
        fputcsv($out, array_values($r));
    }
    exit;
}

// ---- metrics ----
$m = null;
if ($authed && $db) {
    $kpi = function (string $a, string $b) use ($db): array {
        $p = [$a, $b];
        $visitors = one($db, "SELECT COUNT(DISTINCT vh) FROM events WHERE type='pageview' AND day BETWEEN ? AND ?", $p);
        $cvUsers = one($db, "SELECT COUNT(DISTINCT vh) FROM events WHERE type='cv' AND day BETWEEN ? AND ?", $p);
        return [
            'visitors' => $visitors,
            'views' => one($db, "SELECT COUNT(*) FROM events WHERE type='pageview' AND day BETWEEN ? AND ?", $p),
            'cv' => one($db, "SELECT COUNT(*) FROM events WHERE type='cv' AND day BETWEEN ? AND ?", $p),
            'cvUsers' => $cvUsers,
            'cvRate' => $visitors ? round($cvUsers / $visitors * 100, 1) : 0,
            'contact' => one($db, "SELECT COUNT(*) FROM events WHERE type='click' AND label IN ('whatsapp','email','phone','linkedin') AND day BETWEEN ? AND ?", $p),
            'chat' => one($db, "SELECT COUNT(*) FROM events WHERE type='chat' AND day BETWEEN ? AND ?", $p),
            'posts' => one($db, "SELECT COUNT(*) FROM events WHERE type='click' AND label='linkedin-post' AND day BETWEEN ? AND ?", $p),
        ];
    };
    $cur = $kpi($from, $to);
    $prev = $kpi($prevFrom, $prevTo);

    if ($d === 1) {
        $rows = q($db, "SELECT hour AS k, COUNT(DISTINCT CASE WHEN type='pageview' THEN vh END) AS v, SUM(type='pageview') AS pv, SUM(type='cv') AS cv FROM events WHERE day = ? GROUP BY hour", [$to]);
        $byKey = array_column($rows, null, 'k');
        $series = [];
        for ($i = 0; $i < 24; $i++) $series[] = ['label' => sprintf('%02d:00', $i), 'v' => (int) ($byKey[$i]['v'] ?? 0), 'pv' => (int) ($byKey[$i]['pv'] ?? 0), 'cv' => (int) ($byKey[$i]['cv'] ?? 0)];
    } else {
        $rows = q($db, "SELECT day AS k, COUNT(DISTINCT CASE WHEN type='pageview' THEN vh END) AS v, SUM(type='pageview') AS pv, SUM(type='cv') AS cv FROM events WHERE day BETWEEN ? AND ? GROUP BY day", [$from, $to]);
        $byKey = array_column($rows, null, 'k');
        $series = [];
        $cursor = new DateTime($from, new DateTimeZone(KS_TZ));
        for ($i = 0; $i < $d; $i++) {
            $k = $cursor->format('Y-m-d');
            $series[] = ['label' => $k, 'v' => (int) ($byKey[$k]['v'] ?? 0), 'pv' => (int) ($byKey[$k]['pv'] ?? 0), 'cv' => (int) ($byKey[$k]['cv'] ?? 0)];
            $cursor->modify('+1 day');
        }
    }

    $p = [$from, $to];
    $m = [
        'pages' => q($db, "SELECT path, COUNT(*) AS c, COUNT(DISTINCT vh) AS u FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY path ORDER BY c DESC LIMIT 15", $p),
        'refs' => q($db, "SELECT COALESCE(ref, '') AS ref, COUNT(DISTINCT vh) AS u FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY COALESCE(ref, '') ORDER BY u DESC LIMIT 12", $p),
        'clicks' => q($db, "SELECT label, COUNT(*) AS c, COUNT(DISTINCT vh) AS u FROM events WHERE type='click' AND day BETWEEN ? AND ? GROUP BY label ORDER BY c DESC", $p),
        'posts' => q($db, "SELECT target, COUNT(*) AS c FROM events WHERE type='click' AND label='linkedin-post' AND day BETWEEN ? AND ? GROUP BY target ORDER BY c DESC LIMIT 10", $p),
        'cvFrom' => q($db, "SELECT path, COUNT(*) AS c FROM events WHERE type='cv' AND day BETWEEN ? AND ? GROUP BY path ORDER BY c DESC LIMIT 8", $p),
        'devices' => q($db, "SELECT device AS k, COUNT(DISTINCT vh) AS u FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY device ORDER BY u DESC", $p),
        'browsers' => q($db, "SELECT browser AS k, COUNT(DISTINCT vh) AS u FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY browser ORDER BY u DESC", $p),
        'os' => q($db, "SELECT os AS k, COUNT(DISTINCT vh) AS u FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY os ORDER BY u DESC", $p),
        'langs' => q($db, "SELECT COALESCE(substr(lang, 1, 2), '?') AS k, COUNT(DISTINCT vh) AS u FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY k ORDER BY u DESC LIMIT 8", $p),
        'countries' => array_map(fn($r) => ['k' => country_name($r['k']), 'u' => $r['u']], q($db, "SELECT country AS k, COUNT(DISTINCT vh) AS u FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY country ORDER BY u DESC LIMIT 15", $p)),
        'cvCountries' => array_map(fn($r) => ['k' => country_name($r['k']), 'u' => $r['u']], q($db, "SELECT country AS k, COUNT(DISTINCT vh) AS u FROM events WHERE type='cv' AND day BETWEEN ? AND ? GROUP BY country ORDER BY u DESC LIMIT 10", $p)),
        'hours' => q($db, "SELECT hour AS k, COUNT(*) AS c FROM events WHERE type='pageview' AND day BETWEEN ? AND ? GROUP BY hour", $p),
        'recent' => q($db, "SELECT ts, type, path, ref, label, target, device, browser, os, country FROM events ORDER BY id DESC LIMIT 60"),
        'total' => one($db, 'SELECT COUNT(*) FROM events'),
    ];
}

$labels = ['linkedin' => 'بروفايل LinkedIn', 'linkedin-post' => 'بوست LinkedIn', 'whatsapp' => 'واتساب', 'email' => 'إيميل', 'phone' => 'تليفون', 'github' => 'GitHub', 'external' => 'لينك خارجي'];
$types = ['pageview' => 'زيارة صفحة', 'cv' => 'فتح الـ CV', 'click' => 'ضغطة', 'chat' => 'فتح الشات'];

/** "🇪🇬 مصر" from "EG" (Arabic name when PHP intl is available). */
function country_name(?string $cc): string
{
    if (!$cc || !preg_match('/^[A-Z]{2}$/', $cc)) return 'غير معروف';
    $flag = function_exists('mb_chr') ? mb_chr(0x1F1E6 + ord($cc[0]) - 65) . mb_chr(0x1F1E6 + ord($cc[1]) - 65) : '';
    $name = class_exists('Locale') ? Locale::getDisplayRegion('-' . $cc, 'ar') : '';
    return $flag . ' ' . ($name && $name !== $cc ? $name : $cc);
}

function delta(int|float $cur, int|float $prev): string
{
    if ($prev == 0) return $cur > 0 ? '<span class="up">جديد</span>' : '<span class="flat">—</span>';
    $pct = round(($cur - $prev) / $prev * 100);
    $cls = $pct > 0 ? 'up' : ($pct < 0 ? 'down' : 'flat');
    return '<span class="' . $cls . '">' . ($pct > 0 ? '▲ ' : ($pct < 0 ? '▼ ' : '')) . abs($pct) . '%</span>';
}

function bars(array $rows, string $key, string $val, array $names = []): string
{
    if (!$rows) return '<p class="empty">لسه مفيش بيانات.</p>';
    $max = max(array_column($rows, $val)) ?: 1;
    $html = '<ul class="bars">';
    foreach ($rows as $r) {
        $k = (string) $r[$key];
        $name = $names[$k] ?? ($k === '' ? 'مباشر / غير معروف' : $k);
        $w = max(2, round($r[$val] / $max * 100));
        $html .= '<li><span class="bar" style="width:' . $w . '%"></span><span class="k" dir="auto">' . h($name) . '</span><b>' . n($r[$val]) . '</b></li>';
    }
    return $html . '</ul>';
}

function chart(array $series): string
{
    $W = 900; $H = 220; $pad = 28; $n = count($series);
    $top = max(1, ...array_map(fn($s) => max($s['v'], $s['cv']), $series));
    $max = max(4, (int) (ceil($top / 4) * 4)); // four whole-number gridlines
    $bw = ($W - $pad * 2) / max(1, $n);
    $svg = '<svg viewBox="0 0 ' . $W . ' ' . ($H + 26) . '" role="img" aria-label="الزوار وفتح الـ CV">';
    foreach ([0.25, 0.5, 0.75, 1] as $g) {
        $y = $H - ($H - $pad) * $g;
        $svg .= '<line x1="' . $pad . '" x2="' . ($W - $pad) . '" y1="' . $y . '" y2="' . $y . '" class="grid"/><text x="' . ($pad - 6) . '" y="' . ($y + 4) . '" class="axis" text-anchor="end">' . (int) ($max * $g) . '</text>';
    }
    $points = [];
    foreach ($series as $i => $s) {
        $x = $pad + $i * $bw;
        $h = ($H - $pad) * $s['v'] / $max;
        $svg .= '<rect x="' . round($x + $bw * 0.15, 1) . '" y="' . round($H - $h, 1) . '" width="' . round($bw * 0.7, 1) . '" height="' . round($h, 1) . '" rx="2" class="b"><title>' . h($s['label']) . ' — ' . $s['v'] . ' زائر · ' . $s['pv'] . ' مشاهدة · ' . $s['cv'] . ' CV</title></rect>';
        $points[] = round($x + $bw / 2, 1) . ',' . round($H - ($H - $pad) * $s['cv'] / $max, 1);
        $every = max(1, (int) ceil($n / 8));
        if ($i % $every === 0) {
            $lbl = strlen($s['label']) > 5 ? substr($s['label'], 5) : $s['label'];
            $svg .= '<text x="' . round($x + $bw / 2, 1) . '" y="' . ($H + 18) . '" class="axis" text-anchor="middle">' . h($lbl) . '</text>';
        }
    }
    $svg .= '<polyline points="' . implode(' ', $points) . '" class="cvline"/>';
    foreach ($points as $pt) {
        [$x, $y] = explode(',', $pt);
        $svg .= '<circle cx="' . $x . '" cy="' . $y . '" r="2.5" class="cvdot"/>';
    }
    return $svg . '</svg>';
}
?>
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>لوحة التقارير — kamal-sroor.online</title>
<style>
  :root { --bg:#0b0b0a; --surface:#141413; --surface2:#1b1b19; --line:#2a2925; --ink:#f3efe6; --ink2:#c9c4b8; --mute:#8d887d; --gold:#e8b04b; --green:#6fcf8f; --red:#ef7b6d; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--ink); font: 15px/1.6 system-ui, "Segoe UI", Tahoma, "Noto Sans Arabic", sans-serif; }
  a { color: var(--gold); text-decoration: none; }
  .wrap { max-width: 1180px; margin: 0 auto; padding: 24px 16px 64px; }
  header { display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center; justify-content: space-between; margin-bottom: 22px; }
  h1 { font-size: 22px; margin: 0; }
  h1 small { color: var(--mute); font-weight: 400; font-size: 14px; margin-inline-start: 8px; }
  .ranges { display: flex; flex-wrap: wrap; gap: 6px; }
  .ranges a, .btn { border: 1px solid var(--line); border-radius: 999px; padding: 6px 14px; color: var(--ink2); font-size: 14px; background: var(--surface); }
  .ranges a.on { background: var(--gold); border-color: var(--gold); color: #1a1408; font-weight: 700; }
  .tools { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 13.5px; color: var(--mute); }
  .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 18px; }
  .kpi { background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 16px; }
  .kpi .l { color: var(--mute); font-size: 13.5px; }
  .kpi .v { font-size: 30px; font-weight: 800; letter-spacing: -0.02em; margin: 4px 0 2px; font-variant-numeric: tabular-nums; }
  .kpi .s { font-size: 13px; color: var(--mute); }
  .up { color: var(--green); } .down { color: var(--red); } .flat { color: var(--mute); }
  .card { background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 18px; }
  .card h2 { font-size: 16px; margin: 0 0 12px; }
  .card h2 small { color: var(--mute); font-weight: 400; font-size: 13px; }
  .grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(330px, 1fr)); gap: 12px; margin-top: 12px; }
  .chart svg { width: 100%; height: auto; display: block; direction: ltr; }
  .chart .grid { stroke: var(--line); stroke-width: 1; }
  .chart .axis { fill: var(--mute); font-size: 11px; }
  .chart .b { fill: #3d5a80; } .chart .b:hover { fill: #5b84b8; }
  .chart .cvline { fill: none; stroke: var(--gold); stroke-width: 2; }
  .chart .cvdot { fill: var(--gold); }
  .legend { display: flex; gap: 16px; font-size: 13px; color: var(--mute); margin-top: 6px; }
  .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-inline-end: 6px; vertical-align: -1px; }
  .bars { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .bars li { position: relative; display: flex; justify-content: space-between; gap: 12px; padding: 6px 10px; border-radius: 8px; overflow: hidden; font-size: 14px; }
  .bars .bar { position: absolute; inset-block: 0; inset-inline-start: 0; background: rgba(232, 176, 75, 0.12); border-radius: 8px; }
  .bars .k, .bars b { position: relative; }
  .bars .k { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ink2); }
  .bars b { font-variant-numeric: tabular-nums; }
  .empty { color: var(--mute); margin: 0; font-size: 14px; }
  .hours { display: grid; grid-template-columns: repeat(24, 1fr); gap: 3px; direction: ltr; }
  .hours div { aspect-ratio: 1; border-radius: 4px; background: var(--surface2); position: relative; }
  .hrs-axis { display: grid; grid-template-columns: repeat(24, 1fr); gap: 3px; font-size: 10px; color: var(--mute); direction: ltr; text-align: center; margin-top: 4px; }
  .hrs-axis i { font-style: normal; }
  table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  th, td { text-align: start; padding: 8px 6px; border-bottom: 1px solid var(--line); vertical-align: top; }
  th { color: var(--mute); font-weight: 500; }
  td.t { white-space: nowrap; color: var(--mute); font-variant-numeric: tabular-nums; }
  .tag { display: inline-block; padding: 1px 8px; border-radius: 999px; font-size: 12px; background: var(--surface2); border: 1px solid var(--line); white-space: nowrap; }
  .tag.cv { color: var(--gold); border-color: #6b5427; } .tag.click { color: #8ab4f8; } .tag.chat { color: var(--green); }
  .scroll { overflow-x: auto; }
  .login { max-width: 360px; margin: 12vh auto; }
  .login input { width: 100%; padding: 12px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface2); color: var(--ink); font-size: 16px; margin: 12px 0; }
  .login button { width: 100%; padding: 12px; border: 0; border-radius: 10px; background: var(--gold); color: #1a1408; font-weight: 700; font-size: 16px; cursor: pointer; }
  .err { color: var(--red); }
  code, pre { direction: ltr; text-align: left; background: var(--surface2); border: 1px solid var(--line); border-radius: 8px; }
  pre { padding: 12px; overflow-x: auto; font-size: 13px; }
  .note { color: var(--mute); font-size: 13px; margin-top: 18px; }
</style>
</head>
<body>
<div class="wrap">
<?php if (!$authed): ?>
  <div class="card login">
    <h1>لوحة التقارير</h1>
    <?php if ($password === ''): ?>
      <p>اللوحة لسه مش متفعّلة. ضيف <code>stats_password</code> في ملف الإعدادات اللي برّه <code>public_html</code>:</p>
      <pre>~/domains/kamal-sroor.online/kamal-notify.php

&lt;?php return [
  'token' => '...',          // Telegram (اختياري)
  'chat_id' => '...',        // Telegram (اختياري)
  'stats_password' => 'كلمة-سر-قوية',
];</pre>
    <?php else: ?>
      <form method="post" action="stats.php">
        <label for="pw">كلمة السر</label>
        <input id="pw" type="password" name="password" autocomplete="current-password" required autofocus>
        <?php if ($error): ?><p class="err"><?= h($error) ?></p><?php endif; ?>
        <button type="submit">دخول</button>
      </form>
    <?php endif; ?>
  </div>
<?php elseif (!$db): ?>
  <div class="card"><h1>مشكلة في التخزين</h1><p>PHP على السيرفر مش قادر يفتح قاعدة SQLite. تأكد إن امتداد <code>pdo_sqlite</code> شغال من إعدادات PHP في Hostinger.</p></div>
<?php else: ?>
  <header>
    <h1>لوحة التقارير <small><?= h($from) ?> → <?= h($to) ?></small></h1>
    <nav class="ranges" aria-label="الفترة">
      <?php foreach ($ranges as $k => $label): ?>
        <a href="?d=<?= $k ?>" class="<?= $k === $d ? 'on' : '' ?>"><?= h($label) ?></a>
      <?php endforeach; ?>
    </nav>
  </header>
  <div class="tools" style="margin-bottom:18px">
    <?php if (!empty($_COOKIE['ks_owner'])): ?>
      <span>✓ زياراتك من الجهاز ده مش بتتحسب</span> <a class="btn" href="?me=0&amp;d=<?= $d ?>">احسبها تاني</a>
    <?php else: ?>
      <a class="btn" href="?me=1&amp;d=<?= $d ?>">متحسبش زياراتي من الجهاز ده</a>
    <?php endif; ?>
    <a class="btn" href="?export=csv&amp;d=<?= $d ?>">تنزيل CSV</a>
    <a class="btn" href="/" target="_blank" rel="noopener">الموقع ↗</a>
    <a class="btn" href="?logout=1">خروج</a>
  </div>

  <section class="kpis">
    <div class="kpi"><div class="l">الزوار</div><div class="v"><?= n($cur['visitors']) ?></div><div class="s"><?= delta($cur['visitors'], $prev['visitors']) ?> عن الفترة اللي قبلها</div></div>
    <div class="kpi"><div class="l">مشاهدات الصفحات</div><div class="v"><?= n($cur['views']) ?></div><div class="s"><?= delta($cur['views'], $prev['views']) ?> · <?= $cur['visitors'] ? round($cur['views'] / $cur['visitors'], 1) : 0 ?> صفحة/زائر</div></div>
    <div class="kpi"><div class="l">فتحوا الـ CV</div><div class="v"><?= n($cur['cvUsers']) ?></div><div class="s"><?= delta($cur['cvUsers'], $prev['cvUsers']) ?> · <?= n($cur['cv']) ?> مرة فتح</div></div>
    <div class="kpi"><div class="l">نسبة اللي فتحوا الـ CV</div><div class="v"><?= h($cur['cvRate']) ?>%</div><div class="s">من الزوار · قبلها <?= h($prev['cvRate']) ?>%</div></div>
    <div class="kpi"><div class="l">ضغطات تواصل</div><div class="v"><?= n($cur['contact']) ?></div><div class="s"><?= delta($cur['contact'], $prev['contact']) ?> · واتساب، إيميل، LinkedIn</div></div>
    <div class="kpi"><div class="l">فتحوا الشات</div><div class="v"><?= n($cur['chat']) ?></div><div class="s"><?= delta($cur['chat'], $prev['chat']) ?> · <?= n($cur['posts']) ?> ضغطة على بوستات</div></div>
  </section>

  <section class="card chart">
    <h2><?= $d === 1 ? 'النهارده بالساعة' : 'الزوار يوم بيوم' ?> <small>(حط الماوس على العمود للتفاصيل)</small></h2>
    <?= chart($series) ?>
    <div class="legend"><span><i style="background:#3d5a80"></i>زوار</span><span><i style="background:var(--gold)"></i>فتح الـ CV</span></div>
  </section>

  <div class="grid2">
    <section class="card"><h2>الدول <small>زوار</small></h2><?= bars($m['countries'], 'k', 'u') ?></section>
    <section class="card"><h2>الـ CV اتفتح من أنهي دولة</h2><?= bars($m['cvCountries'], 'k', 'u') ?></section>
    <section class="card"><h2>أكتر الصفحات <small>مشاهدات</small></h2><?= bars($m['pages'], 'path', 'c') ?></section>
    <section class="card"><h2>جايين منين <small>زوار</small></h2><?= bars($m['refs'], 'ref', 'u') ?></section>
    <section class="card"><h2>ضغطوا على إيه</h2><?= bars($m['clicks'], 'label', 'c', $labels) ?></section>
    <section class="card"><h2>الـ CV اتفتح من أنهي صفحة</h2><?= bars($m['cvFrom'], 'path', 'c') ?></section>
    <section class="card"><h2>بوستات LinkedIn اللي اتفتحت</h2><?= bars(array_map(fn($r) => ['target' => preg_replace('~^https://www\.linkedin\.com/feed/update/urn:li:activity:(\d+)/?$~', 'بوست #$1', (string) $r['target']), 'c' => $r['c']], $m['posts']), 'target', 'c') ?></section>
    <section class="card"><h2>الأجهزة</h2><?= bars($m['devices'], 'k', 'u', ['mobile' => 'موبايل', 'desktop' => 'كمبيوتر']) ?></section>
    <section class="card"><h2>المتصفحات</h2><?= bars($m['browsers'], 'k', 'u') ?></section>
    <section class="card"><h2>أنظمة التشغيل</h2><?= bars($m['os'], 'k', 'u') ?></section>
    <section class="card"><h2>لغة المتصفح</h2><?= bars($m['langs'], 'k', 'u') ?></section>
    <section class="card">
      <h2>أوقات الزيارة <small>بتوقيت القاهرة</small></h2>
      <?php $hc = array_column($m['hours'], 'c', 'k'); $hmax = max(1, ...array_values($hc ?: [0])); ?>
      <div class="hours"><?php for ($i = 0; $i < 24; $i++): $c = (int) ($hc[$i] ?? 0); ?><div title="<?= sprintf('%02d:00', $i) ?> — <?= $c ?>" style="background:rgba(232,176,75,<?= $c ? round(0.12 + 0.88 * $c / $hmax, 2) : 0.04 ?>)"></div><?php endfor; ?></div>
      <div class="hrs-axis"><?php for ($i = 0; $i < 24; $i++): ?><i><?= $i % 3 === 0 ? $i : '' ?></i><?php endfor; ?></div>
    </section>
  </div>

  <section class="card" style="margin-top:12px">
    <h2>آخر النشاط <small>آخر ٦٠ حدث</small></h2>
    <?php if (!$m['recent']): ?><p class="empty">لسه مفيش بيانات. أول ما حد يفتح الموقع هيظهر هنا.</p><?php else: ?>
    <div class="scroll"><table>
      <thead><tr><th>الوقت</th><th>الحدث</th><th>الدولة</th><th>الصفحة</th><th>تفاصيل</th><th>الجهاز</th></tr></thead>
      <tbody>
      <?php foreach ($m['recent'] as $r):
          $t = (new DateTime('@' . $r['ts']))->setTimezone(new DateTimeZone(KS_TZ)); ?>
        <tr>
          <td class="t"><?= h($t->format('m-d H:i')) ?></td>
          <td><span class="tag <?= h($r['type']) ?>"><?= h($types[$r['type']] ?? $r['type']) ?></span></td>
          <td class="t"><?= h(country_name($r['country'])) ?></td>
          <td dir="ltr" style="text-align:end"><?= h($r['path']) ?></td>
          <td dir="auto"><?= h($r['type'] === 'click' ? ($labels[$r['label']] ?? $r['label']) : ($r['ref'] ? 'من ' . $r['ref'] : '')) ?></td>
          <td class="t"><?= h(($r['device'] === 'mobile' ? 'موبايل' : 'كمبيوتر') . ' · ' . $r['browser'] . ' · ' . $r['os']) ?></td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table></div>
    <?php endif; ?>
  </section>

  <p class="note">
    الزائر بيتحسب مرة واحدة في اليوم، من غير cookies ومن غير ما نخزّن الـ IP (بصمة مشفّرة بتتغير كل يوم).
    الـ bots ومعاينات الروابط مش بتتحسب. الدولة بتتحسب على السيرفر من غير ما الـ IP يتخزن أو يتبعت لأي حد (<a href="https://db-ip.com" rel="noopener">IP Geolocation by DB-IP</a>). إجمالي الأحداث المخزنة: <?= n($m['total']) ?> · البيانات بتتمسح بعد <?= KS_RETENTION_DAYS ?> يوم.
  </p>
<?php endif; ?>
</div>
</body>
</html>

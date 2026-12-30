<?php
// API de l'espace d'administration (générique, piloté par schema.json)
require __DIR__ . '/lib.php';

$secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
session_name('wmadm');
session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'samesite' => 'Strict', 'secure' => $secure]);
session_start();
$a = (string)($_GET['a'] ?? '');
// Téléchargement de fichier : lien direct (session obligatoire), sinon en-tête anti-CSRF requis
if ($a !== 'file' && ($_SERVER['HTTP_X_WM'] ?? '') !== '1') fail('Requête refusée', 403);
$b = ($_SERVER['REQUEST_METHOD'] === 'POST' && empty($_FILES)) ? body() : [];
$S = wm_schema();

$setupOpen = fn() => kv_get('setup_used') !== wm_cfg()['setup_hash'];
if ($a === 'setup') {
    if (!$setupOpen()) fail('Ce lien a déjà été utilisé', 403);
    if (rate_hit('setup:' . client_key(), 20, 3600)) fail('Trop de tentatives. Réessayez plus tard.', 429);
    if (!password_verify((string)($b['code'] ?? ''), wm_cfg()['setup_hash'])) fail('Lien invalide', 403);
    $user = mb_substr(trim((string)($b['user'] ?? '')), 0, 60); $pass = (string)($b['pass'] ?? '');
    if (mb_strlen($user) < 3) fail("L'identifiant doit faire au moins 3 caractères");
    if (mb_strlen($pass) < 10) fail('Le mot de passe doit faire au moins 10 caractères');
    $h = password_hash($pass, PASSWORD_DEFAULT);
    db()->prepare('DELETE FROM wm_admins')->execute();
    db()->prepare('INSERT INTO wm_admins (username,pass) VALUES (?,?)')->execute([$user, $h]);
    kv_set('setup_used', wm_cfg()['setup_hash']);
    session_regenerate_id(true);
    $_SESSION = ['uid' => (int)db()->lastInsertId(), 'user' => $user, 'pv' => substr($h, -12)];
    $_SESSION['uid'] = (int)db()->query('SELECT id FROM wm_admins LIMIT 1')->fetchColumn();
    json_out(['ok' => true, 'user' => $user]);
}
if ($a === 'login') {
    $rk = 'login:' . client_key();
    if (rate_hit($rk, 6, 900, false) || rate_hit('login', 300, 900, false)) fail('Trop de tentatives. Réessayez dans 15 minutes.', 429);
    $st = db()->prepare('SELECT * FROM wm_admins WHERE username=?');
    $st->execute([trim((string)($b['user'] ?? ''))]);
    $u = $st->fetch();
    if (!password_verify((string)($b['pass'] ?? ''), $u ? $u['pass'] : '$2y$10$usesomesillystringfore7hnbRJHxXVLeakoG8K30oukPsA.ztMG') || !$u) { rate_hit($rk, 999, 900); rate_hit('login', 9999, 900); usleep(500000); fail('Identifiant ou mot de passe incorrect', 401); }
    session_regenerate_id(true);
    $_SESSION = ['uid' => (int)$u['id'], 'user' => $u['username'], 'pv' => substr($u['pass'], -12)];
    json_out(['ok' => true, 'user' => $u['username']]);
}
if ($a === 'logout') { $_SESSION = []; session_destroy(); json_out(['ok' => true]); }
if (empty($_SESSION['uid'])) fail('Non connecté', 401);
$ck = db()->prepare('SELECT pass FROM wm_admins WHERE id=?'); $ck->execute([$_SESSION['uid']]); $cp = $ck->fetchColumn();
if (!$cp || substr($cp, -12) !== ($_SESSION['pv'] ?? '')) { $_SESSION = []; fail('Session expirée', 401); }

$pdo = db();
$findSec = function (string $k) use ($S) { foreach ($S['pages'] as $p) foreach ($p['sections'] as $s) if ($s['k'] === $k) return $s; return null; };

if (strpos($a, 'cx_') === 0) { require __DIR__ . '/compta.php'; }
switch ($a) {
case 'me': {
    // Copie de sauvegarde quotidienne (14 jours)
    $bk = wm_cfg()['dir'] . '/sauvegardes'; if (!is_dir($bk)) @mkdir($bk, 0700);
    $f = $bk . '/.ht.' . date('Y-m-d') . '.sqlite';
    if (is_dir($bk) && !is_file($f)) { try { $pdo->exec('VACUUM INTO ' . $pdo->quote($f)); } catch (Throwable $e) {} $old = glob($bk . '/.ht.*.sqlite') ?: []; sort($old); foreach (array_slice($old, 0, -14) as $o) @unlink($o); }
    json_out(['ok' => true, 'user' => $_SESSION['user'], 'schema' => $S]);
}

case 'stats': {
    $out = ['forms' => []];
    foreach ($S['forms'] as $k => $F) {
        $st = $pdo->prepare('SELECT status, COUNT(*) n FROM wm_subs WHERE form=? GROUP BY status'); $st->execute([$k]);
        $by = []; foreach ($st as $r) $by[$r['status']] = (int)$r['n'];
        $rec = $pdo->prepare('SELECT id, ref, created, status, data FROM wm_subs WHERE form=? ORDER BY created DESC LIMIT 6'); $rec->execute([$k]);
        $recent = array_map(function ($r) { $r['data'] = json_decode($r['data'], true); return $r; }, $rec->fetchAll());
        $groups = [];
        foreach ($F['stats'] ?? [] as $gk) {
            $all = $pdo->prepare("SELECT data FROM wm_subs WHERE form=? AND status<>'cancelled'"); $all->execute([$k]);
            $g = [];
            foreach ($all as $r) { $d = json_decode($r['data'], true); $v = $d[$gk . '_label'] ?? $d[$gk] ?? '—'; $g[$v] = ($g[$v] ?? 0) + 1; }
            arsort($g);
            $groups[$gk] = $g;
        }
        $wk = $pdo->prepare('SELECT COUNT(*) FROM wm_subs WHERE form=? AND created>=?'); $wk->execute([$k, time() - 7 * 86400]);
        $out['forms'][$k] = ['total' => array_sum($by), 'by' => $by, 'recent' => $recent, 'groups' => $groups, 'week' => (int)$wk->fetchColumn()];
    }
    $out['colls'] = [];
    foreach ($S['collections'] as $k => $_) { $c = $pdo->prepare('SELECT COUNT(*) FROM wm_items WHERE coll=?'); $c->execute([$k]); $out['colls'][$k] = (int)$c->fetchColumn(); }
    json_out(['ok' => true] + $out);
}

// ---------------------------------------------------------------- Contenu des pages
case 'section': { $k = (string)($_GET['k'] ?? ''); if (!$findSec($k)) fail('Section inconnue'); json_out(['ok' => true, 'data' => section_data($k)]); }
case 'section_save': {
    $sec = $findSec((string)($b['k'] ?? ''));
    if (!$sec) fail('Section inconnue');
    $data = [];
    foreach ($sec['fields'] as $f) $data[$f['k']] = clean_field($f, $b['data'][$f['k']] ?? null);
    if (strpos($sec['k'], 'txt_') === 0) foreach (wm_texts()[substr($sec['k'], 4)] ?? [] as $f) if (($data[$f['k']] ?? null) === $f['v'] || ($data[$f['k']] ?? '') === '') unset($data[$f['k']]);
    kv_set('c:' . $sec['k'], $data);
    json_out(['ok' => true]);
}

// ---------------------------------------------------------------- Traductions français / anglais
case 'i18n': {
    require __DIR__ . '/i18n.php'; require __DIR__ . '/render.php';
    $all = TR_scan(R_load()); $rows = [];
    foreach ($all as $k => $miss) $rows[] = ['ar' => (string)$k, 'fr' => TR_try((string)$k, 0) ?? '', 'en' => TR_try((string)$k, 1) ?? '', 'miss' => $miss];
    json_out(['ok' => true, 'rows' => $rows]);
}
case 'i18n_save': {
    $k = trim((string)($b['ar'] ?? '')); if ($k === '' || mb_strlen($k) > 5000) fail('Texte inconnu');
    $t = kv_get('c:i18n', []) ?: []; if (!isset($t[$k]) && count($t) > 5000) fail('Trop de textes');
    $t[$k] = [mb_substr(trim((string)($b['fr'] ?? '')), 0, 5000), mb_substr(trim((string)($b['en'] ?? '')), 0, 5000)];
    if ($t[$k] === ['', '']) unset($t[$k]);
    kv_set('c:i18n', $t); json_out(['ok' => true]);
}

// ---------------------------------------------------------------- Rubriques (listes)
case 'items': { $c = (string)($_GET['c'] ?? ''); if (!isset($S['collections'][$c])) fail('Rubrique inconnue'); json_out(['ok' => true, 'items' => items($c, true)]); }
case 'item_save': {
    $c = (string)($b['c'] ?? ''); $C = $S['collections'][$c] ?? null;
    if (!$C) fail('Rubrique inconnue');
    $data = [];
    foreach ($C['fields'] as $f) {
        $data[$f['k']] = clean_field($f, $b['data'][$f['k']] ?? null);
        if (!empty($f['required']) && ($data[$f['k']] === '' || $data[$f['k']] === null || $data[$f['k']] === [])) fail('Champ obligatoire : ' . $f['label']);
    }
    $id = (int)($b['_id'] ?? 0);
    $active = isset($b['active']) && !$b['active'] ? 0 : 1;
    if ($id) {
        $pdo->prepare('UPDATE wm_items SET data=?, active=?, updated=? WHERE id=? AND coll=?')->execute([json_encode($data, JSON_UNESCAPED_UNICODE), $active, time(), $id, $c]);
    } else {
        $slug = '';
        if (!empty($C['slug'])) {
            $chk = $pdo->prepare('SELECT 1 FROM wm_items WHERE slug=?');
            do { $slug = $C['slug'] . '-' . random_int(1000, 9999); $chk->execute([$slug]); } while ($chk->fetch());
        }
        $mx = $pdo->prepare('SELECT COALESCE(MAX(sort),0)+1 FROM wm_items WHERE coll=?'); $mx->execute([$c]);
        $pdo->prepare('INSERT INTO wm_items (coll,slug,data,sort,active,updated) VALUES (?,?,?,?,?,?)')->execute([$c, $slug, json_encode($data, JSON_UNESCAPED_UNICODE), (int)$mx->fetchColumn(), $active, time()]);
    }
    json_out(['ok' => true]);
}
case 'item_delete': {
    if (($b['c'] ?? '') === 'hotels') foreach (items('hotels', true) as $h) if ($h['_id'] === (int)($b['_id'] ?? 0)) { // les départs gardent le nom de l'hôtel supprimé
        $up = $pdo->prepare('UPDATE wm_items SET data=? WHERE id=?');
        foreach (items('rihlat', true) as $o) if (($o['hotel'] ?? '') === $h['id']) { $i = $o['_id']; unset($o['id'], $o['_id'], $o['_active']); $o['hotel'] = $h['nom']; $up->execute([json_encode($o, JSON_UNESCAPED_UNICODE), $i]); }
    }
     $pdo->prepare('DELETE FROM wm_items WHERE id=? AND coll=?')->execute([(int)($b['_id'] ?? 0), (string)($b['c'] ?? '')]); json_out(['ok' => true]); }
case 'items_order': {
    $up = $pdo->prepare('UPDATE wm_items SET sort=? WHERE id=? AND coll=?');
    foreach ((array)($b['ids'] ?? []) as $i => $id) $up->execute([$i, (int)$id, (string)($b['c'] ?? '')]);
    json_out(['ok' => true]);
}

// ---------------------------------------------------------------- Formulaires reçus
case 'subs': {
    $f = (string)($_GET['f'] ?? ''); if (!isset($S['forms'][$f])) fail('Formulaire inconnu');
    $w = 'form=?'; $p = [$f];
    $st = (string)($_GET['status'] ?? ''); if ($st !== '') { $w .= ' AND status=?'; $p[] = $st; }
    $q = trim((string)($_GET['q'] ?? '')); if ($q !== '') { $w .= ' AND (ref LIKE ? OR data LIKE ?)'; array_push($p, "%$q%", '%' . substr(json_encode($q, JSON_UNESCAPED_UNICODE), 1, -1) . '%'); }
    $s = $pdo->prepare("SELECT id, ref, created, status, data, file_name FROM wm_subs WHERE $w ORDER BY created DESC LIMIT 500"); $s->execute($p);
    json_out(['ok' => true, 'subs' => array_map(function ($r) { $r['data'] = json_decode($r['data'], true); return $r; }, $s->fetchAll())]);
}
case 'sub': {
    $s = $pdo->prepare('SELECT * FROM wm_subs WHERE id=?'); $s->execute([(int)($_GET['id'] ?? 0)]);
    $r = $s->fetch(); if (!$r) fail('Introuvable', 404);
    $r['data'] = json_decode($r['data'], true); unset($r['file']);
    json_out(['ok' => true, 'sub' => $r]);
}
case 'sub_update': {
    $pdo->prepare('UPDATE wm_subs SET status=?, note=? WHERE id=?')->execute([(string)($b['status'] ?? 'new'), mb_substr((string)($b['note'] ?? ''), 0, 2000), (int)($b['id'] ?? 0)]);
    json_out(['ok' => true]);
}
case 'sub_delete': {
    $s = $pdo->prepare('SELECT file FROM wm_subs WHERE id=?'); $s->execute([(int)($b['id'] ?? 0)]);
    $file = $s->fetchColumn();
    if ($file) @unlink(dirname(wm_cfg()['sqlite_file']) . '/files/' . basename($file));
    $pdo->prepare('DELETE FROM wm_subs WHERE id=?')->execute([(int)($b['id'] ?? 0)]);
    json_out(['ok' => true]);
}
case 'file': {
    $s = $pdo->prepare('SELECT file, file_name FROM wm_subs WHERE id=?'); $s->execute([(int)($_GET['id'] ?? 0)]);
    $r = $s->fetch();
    $path = $r && $r['file'] ? dirname(wm_cfg()['sqlite_file']) . '/files/' . basename($r['file']) : '';
    if (!$path || !is_file($path)) { http_response_code(404); exit('Fichier introuvable'); }
    header('Content-Type: application/octet-stream');
    header('Content-Disposition: attachment; filename="' . str_replace('"', '', $r['file_name'] ?: basename($path)) . '"');
    header('X-Content-Type-Options: nosniff');
    readfile($path);
    exit;
}
case 'csv': {
    $f = (string)($_GET['f'] ?? ''); $F = $S['forms'][$f] ?? null; if (!$F) fail('Formulaire inconnu');
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $f . '-' . date('Y-m-d') . '.csv"');
    $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF");
    $st = array_column($F['statuses'], 1, 0);
    fputcsv($o, array_merge(['Référence', 'Date', 'Statut'], array_map(fn($x) => $x['label'], $F['fields']), ['Questions en plus', 'Fichier joint', 'Note']), ';');
    $s = $pdo->prepare('SELECT * FROM wm_subs WHERE form=? ORDER BY created DESC'); $s->execute([$f]);
    foreach ($s as $r) {
        $d = json_decode($r['data'], true);
        $safe = fn($x) => preg_match('/^[=+\-@\t\r]/', (string)$x) ? "'" . $x : (string)$x; // pas de formule Excel injectée
        fputcsv($o, array_map($safe, array_merge([$r['ref'], date('d/m/Y H:i', (int)$r['created']), $st[$r['status']] ?? $r['status']],
            array_map(fn($x) => (!empty($x['when']) && count(array_filter(array_keys($x['when']), fn($w) => ($d[$w] ?? '') !== $x['when'][$w]))) ? '' : ($d[$x['k'] . '_label'] ?? $d[$x['k']] ?? ''), $F['fields']), [implode(' | ', array_map(fn($e) => $e[0] . ' : ' . $e[1], $d['_extra'] ?? [])), $r['file_name'] ? 'oui' : '', $r['note']])), ';');
    }
    exit;
}

// ---------------------------------------------------------------- Réglages
case 'password': {
    $st = $pdo->prepare('SELECT * FROM wm_admins WHERE id=?'); $st->execute([$_SESSION['uid']]); $u = $st->fetch();
    if (!password_verify((string)($b['old'] ?? ''), $u['pass'])) fail('Mot de passe actuel incorrect');
    if (mb_strlen((string)($b['new'] ?? '')) < 10) fail('Le mot de passe doit faire au moins 10 caractères');
    $pdo->prepare('UPDATE wm_admins SET pass=? WHERE id=?')->execute([$nh = password_hash((string)$b['new'], PASSWORD_DEFAULT), $u['id']]);
    $_SESSION['pv'] = substr($nh, -12);
    json_out(['ok' => true]);
}
case 'upload': {
    if (empty($_FILES['f']) || $_FILES['f']['error'] !== UPLOAD_ERR_OK) fail("Échec de l'envoi de l'image");
    if ($_FILES['f']['size'] > 10 * 1048576) fail('Image trop lourde (10 Mo max)');
    $info = @getimagesize($_FILES['f']['tmp_name']);
    $types = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp'];
    if (!$info || !isset($types[$info[2]])) fail('Format accepté : JPG, PNG ou WEBP');
    $dir = dirname(__DIR__) . '/uploads';
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $name = date('ymd') . '-' . bin2hex(random_bytes(5));
    $saved = null;
    if (function_exists('imagecreatefromstring') && function_exists('imagewebp')) {
        $src = @imagecreatefromstring(file_get_contents($_FILES['f']['tmp_name']));
        if ($src) {
            [$w, $h] = [imagesx($src), imagesy($src)];
            $r = min(1, 1800 / max($w, $h));
            $dst = imagecreatetruecolor((int)round($w * $r), (int)round($h * $r));
            imagealphablending($dst, false); imagesavealpha($dst, true);
            imagecopyresampled($dst, $src, 0, 0, 0, 0, imagesx($dst), imagesy($dst), $w, $h);
            if (imagewebp($dst, "$dir/$name.webp", 82)) $saved = "$name.webp";
        }
    }
    if (!$saved) { $saved = "$name." . $types[$info[2]]; move_uploaded_file($_FILES['f']['tmp_name'], "$dir/$saved"); }
    json_out(['ok' => true, 'path' => "uploads/$saved"]);
}
default: fail('Action inconnue', 404);
}

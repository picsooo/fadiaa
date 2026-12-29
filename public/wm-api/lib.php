<?php
// Webminds Admin (vitrine) — noyau générique piloté par schema.json
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

function wm_cfg(): array { static $c = null; return $c ??= require __DIR__ . '/config.php'; }
function wm_schema(): array { static $s = null; return $s ??= json_decode(file_get_contents(__DIR__ . '/schema.json'), true); }
function is_mysql(): bool { return false; }

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = wm_cfg();
    $pdo = new PDO('sqlite:' . $c['sqlite_file']);
    $pdo->exec('PRAGMA journal_mode = WAL');
    $pdo->exec('PRAGMA busy_timeout = 4000');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    wm_install($pdo);
    return $pdo;
}

function wm_install(PDO $pdo): void {
    try { $pdo->query('SELECT 1 FROM wm_kv LIMIT 1'); return; } catch (Throwable $e) {}
    $ai = is_mysql() ? 'INT AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $t = is_mysql() ? 'MEDIUMTEXT' : 'TEXT';
    $e = is_mysql() ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4' : '';
    foreach ([
        "CREATE TABLE wm_kv (k VARCHAR(64) PRIMARY KEY, v $t)$e",
        "CREATE TABLE wm_items (id $ai, coll VARCHAR(40), slug VARCHAR(80), data $t, sort INT DEFAULT 0, active INT DEFAULT 1, updated INT)$e",
        "CREATE TABLE wm_subs (id $ai, form VARCHAR(40), ref VARCHAR(40), created INT, status VARCHAR(20), data $t, file VARCHAR(255), file_name VARCHAR(255), note $t)$e",
        "CREATE TABLE wm_admins (id $ai, username VARCHAR(64) UNIQUE, pass VARCHAR(255))$e",
        "CREATE TABLE wm_rate (k VARCHAR(80), t INT)",
        "CREATE INDEX wm_items_coll ON wm_items(coll)",
        "CREATE INDEX wm_subs_form ON wm_subs(form)",
    ] as $q) $pdo->exec($q);
    $seed = json_decode(@file_get_contents(__DIR__ . '/seed.json') ?: '{}', true) ?: [];
    $pdo->beginTransaction();
    $kv = $pdo->prepare('INSERT INTO wm_kv (k,v) VALUES (?,?)');
    foreach (($seed['content'] ?? []) as $k => $v) $kv->execute(['c:' . $k, json_encode($v, JSON_UNESCAPED_UNICODE)]);
    $it = $pdo->prepare('INSERT INTO wm_items (coll,slug,data,sort,active,updated) VALUES (?,?,?,?,1,?)');
    foreach (($seed['items'] ?? []) as $coll => $rows)
        foreach ($rows as $i => $r) { $slug = $r['_slug'] ?? ''; unset($r['_slug']); $it->execute([$coll, $slug, json_encode($r, JSON_UNESCAPED_UNICODE), $i, time()]); }
    $pdo->commit();
}

function kv_get(string $k, $def = null) {
    $s = db()->prepare('SELECT v FROM wm_kv WHERE k=?'); $s->execute([$k]);
    $v = $s->fetchColumn();
    return $v === false ? $def : json_decode($v, true);
}
function kv_set(string $k, $v): void {
    db()->prepare('DELETE FROM wm_kv WHERE k=?')->execute([$k]);
    db()->prepare('INSERT INTO wm_kv (k,v) VALUES (?,?)')->execute([$k, json_encode($v, JSON_UNESCAPED_UNICODE)]);
}

function items(string $coll, bool $all = false): array {
    $s = db()->prepare('SELECT * FROM wm_items WHERE coll=?' . ($all ? '' : ' AND active=1') . ' ORDER BY sort, id');
    $s->execute([$coll]);
    $out = [];
    foreach ($s as $r) { $d = json_decode($r['data'], true) ?: []; $d['id'] = $r['slug'] ?: (string)$r['id']; $d['_id'] = (int)$r['id']; $d['_active'] = (int)$r['active']; $out[] = $d; }
    return $out;
}

function slugify(string $s): string {
    $s = strtolower(trim(iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $s) ?: $s));
    return trim(preg_replace('/[^a-z0-9]+/', '-', $s), '-');
}

function json_out($d, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($d, JSON_UNESCAPED_UNICODE);
    exit;
}
function fail(string $m, int $code = 400): void { json_out(['ok' => false, 'error' => $m], $code); }
function body(): array { $d = json_decode(file_get_contents('php://input') ?: '[]', true); return is_array($d) ? $d : []; }

/** Nettoie une valeur selon le type de champ du schéma. */
function clean_field(array $f, $v) {
    $t = $f['type'] ?? 'text';
    switch ($t) {
        case 'number': return is_numeric($v) && $v >= 0 ? $v + 0 : null;
        case 'bool': return (bool)$v;
        case 'list': return array_values(array_filter(array_map(fn($x) => mb_substr(trim((string)$x), 0, 500), (array)$v), fn($x) => $x !== ''));
        case 'images': return array_values(array_filter(array_map('strval', (array)$v)));
        case 'rows':
            $out = [];
            foreach ((array)$v as $row) {
                $r = [];
                foreach ($f['fields'] as $sf) $r[$sf['k']] = clean_field($sf, $row[$sf['k']] ?? '');
                if (implode('', array_map(fn($x) => is_array($x) ? json_encode($x) : (string)$x, $r)) !== '') $out[] = $r;
            }
            return $out;
        case 'html': return clean_html((string)$v);
        case 'pdf': $v = trim((string)$v); return preg_match('~^uploads/docs/[a-z0-9-]{1,80}\.pdf$~', $v) ? $v : '';
        case 'link': $v = trim((string)$v); return ($v !== '' && !preg_match('~^\s*(javascript|data|vbscript):~i', $v) && preg_match('~^(https?://|mailto:|tel:|[a-z0-9_\-./?=&%#]+$)~i', $v)) ? mb_substr($v, 0, 500) : '';
        case 'select': $vals = array_map(fn($o) => is_array($o) ? (string)$o[0] : (string)$o, $f['options'] ?? []); return in_array((string)$v, $vals, true) ? (string)$v : ($vals[0] ?? '');
        default: return mb_substr(trim((string)$v), 0, ($t === 'textarea' || $t === 'rich') ? 5000 : 1000);
    }
}

/** Nettoie le HTML de l'éditeur de texte : balises et attributs autorisés uniquement. */
function clean_html(string $html): string {
    $html = trim($html);
    if ($html === '') return '';
    $allowed = ['p' => [], 'br' => [], 'strong' => [], 'b' => [], 'em' => [], 'i' => [], 'u' => [], 'h2' => [], 'h3' => [], 'ul' => [], 'ol' => [], 'li' => [], 'blockquote' => [], 'a' => ['href'], 'img' => ['src', 'alt']];
    $doc = new DOMDocument();
    libxml_use_internal_errors(true);
    $doc->loadHTML('<?xml encoding="UTF-8"><div id="r">' . mb_substr($html, 0, 100000) . '</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
    libxml_clear_errors();
    $out = new DOMDocument();
    $walk = function (DOMNode $src, DOMNode $dst) use (&$walk, $allowed, $out) {
        foreach (iterator_to_array($src->childNodes) as $n) {
            if ($n instanceof DOMText) { $dst->appendChild($out->createTextNode($n->nodeValue)); continue; }
            if (!($n instanceof DOMElement)) continue;
            $tag = strtolower($n->tagName);
            if (in_array($tag, ['script', 'style', 'iframe', 'object', 'embed', 'form'], true)) continue;
            if ($tag === 'div') $tag = 'p';
            if (!isset($allowed[$tag])) { $walk($n, $dst); continue; }
            $el = $out->createElement($tag);
            foreach ($allowed[$tag] as $at) {
                $v = trim($n->getAttribute($at));
                if ($v === '') continue;
                if (in_array($at, ['href', 'src'], true) && (preg_match('#^\s*(javascript|data|vbscript):#i', $v))) continue;
                $el->setAttribute($at, $v);
            }
            if ($tag === 'a') { $el->setAttribute('rel', 'noopener'); if (preg_match('#^https?://#i', $el->getAttribute('href'))) $el->setAttribute('target', '_blank'); }
            $dst->appendChild($el);
            $walk($n, $el);
        }
    };
    $root = $doc->getElementById('r');
    $wrap = $out->createElement('div');
    $out->appendChild($wrap);
    if ($root) $walk($root, $wrap);
    $res = '';
    foreach ($wrap->childNodes as $c) $res .= $out->saveHTML($c);
    return trim(preg_replace('#<p>\s*</p>#', '', $res));
}

/** Limite d'essais : vrai si la clé a dépassé $max actions en $sec secondes. */
function rate_hit(string $k, int $max, int $sec, bool $add = true): bool {
    db()->prepare('DELETE FROM wm_rate WHERE t<?')->execute([time() - 86400]);
    $s = db()->prepare('SELECT COUNT(*) FROM wm_rate WHERE k=? AND t>?'); $s->execute([$k, time() - $sec]);
    if ((int)$s->fetchColumn() >= $max) return true;
    if ($add) db()->prepare('INSERT INTO wm_rate (k,t) VALUES (?,?)')->execute([$k, time()]);
    return false;
}
function client_key(): string {
    $ip = $_SERVER['REMOTE_ADDR'] ?? ''; // derrière le proxy NGINX du serveur : vraie adresse dans X-Real-IP
    if ($ip === ($_SERVER['SERVER_ADDR'] ?? '-') || !filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) $ip = $_SERVER['HTTP_X_REAL_IP'] ?? $ip;
    return substr(hash('sha256', $ip . wm_cfg()['setup_hash']), 0, 24);
}
function wm_texts(): array { static $t = null; return $t ??= json_decode((string)@file_get_contents(__DIR__ . '/texts.json'), true) ?: []; }
/** Contenu d'une section : textes d'origine du site + modifications du client. */
function section_data(string $k): array {
    $v = kv_get('c:' . $k, []) ?: [];
    if (strpos($k, 'txt_') === 0) { $d = []; foreach (wm_texts()[substr($k, 4)] ?? [] as $f) $d[$f['k']] = $f['v']; return array_merge($d, $v); }
    return $v;
}

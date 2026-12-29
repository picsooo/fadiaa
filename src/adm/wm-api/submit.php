<?php
// Demandes envoyées depuis le site (enregistrées dans l'admin, en plus de WhatsApp)
require __DIR__ . '/lib.php';
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail('Requête refusée', 405);
$o = $_SERVER['HTTP_ORIGIN'] ?? ''; if ($o && parse_url($o, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) fail('Requête refusée', 403);
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) fail('Trop long', 413);
$b = body();
$cut = fn($v, $n) => mb_substr(trim(preg_replace('/[\x00-\x08\x0B-\x1F]/', '', is_scalar($v) ? (string)$v : '')), 0, $n);
$objet = $cut($b['t'] ?? '', 160); if ($objet === '') fail('Demande vide');
if (rate_hit('sub:' . client_key(), 12, 3600) || rate_hit('sub', 500, 86400)) fail('Trop de demandes', 429);
$nom = ''; $tel = ''; $x = [];
foreach (array_slice((array)($b['f'] ?? []), 0, 20) as $r) {
    $l = $cut($r[0] ?? '', 80); $v = $cut($r[1] ?? '', 1000); if ($l === '' || $v === '') continue;
    if (($r[2] ?? '') === 'nom') $nom = $v; elseif (($r[2] ?? '') === 'tel') $tel = $v; else $x[] = [$l, $v];
}
$d = ['nom' => $nom ?: '—', 'tel' => $tel, 'objet' => $objet, '_extra' => $x];
db()->prepare('INSERT INTO wm_subs (form,ref,created,status,data,file,file_name,note) VALUES (?,?,?,?,?,?,?,?)')->execute(['demandes', '', time(), 'new', json_encode($d, JSON_UNESCAPED_UNICODE), '', '', '']);
$id = (int)db()->lastInsertId(); db()->prepare('UPDATE wm_subs SET ref=? WHERE id=?')->execute(['FT-' . str_pad((string)$id, 4, '0', STR_PAD_LEFT), $id]);
json_out(['ok' => true]);

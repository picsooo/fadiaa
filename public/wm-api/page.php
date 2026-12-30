<?php
// Affiche les pages du site avec le contenu de l'admin. Si la base est indisponible, contenu d'origine (seed.json).
require __DIR__ . '/lib.php';
require __DIR__ . '/i18n.php';
require __DIR__ . '/render.php';
if (in_array($_GET['l'] ?? '', ['fr', 'en'], true)) $GLOBALS['LG'] = $_GET['l'];
$p = (string)($_GET['p'] ?? 'index');
header('Cache-Control: no-cache, must-revalidate'); header('X-Accel-Expires: 0');
$D = R_load();
if ($p === '_sitemap') { header('Content-Type: application/xml; charset=utf-8'); echo R_sitemap($D); exit; }
header('Content-Type: text/html; charset=utf-8');
if (!preg_match('/^[a-z0-9-]{1,80}$/', $p)) $p = '404';
$html = R_page($p, $D);
if ($html === null) {
    if (preg_match('/^(chaaban|ramadan|chawwal|manazil|makarem|omra)-/', $p)) { header('Location: ' . TR_url($GLOBALS['LG'], 'omra'), true, 302); exit; }
    $p = '404'; $html = R_page('404', $D);
}
if ($p === '404') http_response_code(404);
echo $html;

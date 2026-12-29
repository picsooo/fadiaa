<?php
// Configuration de l'admin. Aucun mot de passe ici : le compte se crée avec un lien à usage unique.
// Données hors du dossier public ; repli dans wm-api/data si l'hébergeur ne le permet pas.
$out = dirname(__DIR__, 2) . '/fadia-data';
if (!is_dir($out)) @mkdir($out, 0700);
$dir = is_dir($out) && is_writable($out) ? $out : __DIR__ . '/data';
return [
    'driver' => 'sqlite',
    'dir' => $dir,
    'sqlite_file' => $dir . '/.ht.site.sqlite',
    'setup_hash' => '$2y$10$xR1qHbOVROa0qYRPSTEleutIyf.Gw.8IcKZEpBkTYQ4QzGHtKyXIq',
];

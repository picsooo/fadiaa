<?php
// Langues du site : arabe (origine), français, anglais. Le client écrit en arabe ; les traductions
// viennent de i18n.json, complétées ou corrigées dans l'admin (« Traductions »).
const R_LANGS = ['ar' => ['العربية', 'dz'], 'fr' => ['Français', 'fr'], 'en' => ['English', 'gb']];
const TR_AR = '/[\x{0600}-\x{06FF}]/u';
$GLOBALS['LG'] = 'ar'; $GLOBALS['TR_MISS'] = null; $GLOBALS['TR_USED'] = null;

function TR_dict(): array {
    static $d = null;
    if ($d !== null) return $d;
    $d = json_decode((string)@file_get_contents(__DIR__ . '/i18n.json'), true) ?: [];
    try { foreach (kv_get('c:i18n', []) ?: [] as $k => $v) foreach ([0, 1] as $i) if (($v[$i] ?? '') !== '') $d[$k][$i] = $v[$i]; } catch (Throwable $e) {}
    return $d;
}
/** Modèles « … {} … » du dictionnaire. */
function TR_pats(): array {
    static $p = null;
    if ($p !== null) return $p;
    $p = []; foreach (TR_dict() as $k => $v) if (strpos($k, '{}') !== false) $p['/^' . str_replace('\{\}', '(.+?)', preg_quote($k, '/')) . '$/u'] = [strlen($k), $v];
    uasort($p, fn($a, $b) => $b[0] <=> $a[0]);
    return $p;
}
function TR_try(string $s, int $i, int $deep = 0): ?string {
    if (!preg_match(TR_AR, $s)) return $s;
    $d = TR_dict();
    if (($d[$s][$i] ?? '') !== '') return $d[$s][$i];
    if (($d["$s."][$i] ?? '') !== '') return rtrim($d["$s."][$i], '.');
    if ($deep > 5) return null;
    $mois = ['جانفي' => ['janvier', 'January'], 'فيفري' => ['février', 'February'], 'مارس' => ['mars', 'March'], 'أفريل' => ['avril', 'April'], 'ماي' => ['mai', 'May'], 'جوان' => ['juin', 'June'], 'جويلية' => ['juillet', 'July'], 'أوت' => ['août', 'August'], 'سبتمبر' => ['septembre', 'September'], 'أكتوبر' => ['octobre', 'October'], 'نوفمبر' => ['novembre', 'November'], 'ديسمبر' => ['décembre', 'December']];
    if (preg_match('/^(\d{1,2}) (\S+?)( \d{4})?$/u', $s, $m) && isset($mois[$m[2]])) return $m[1] . ' ' . $mois[$m[2]][$i] . ($m[3] ?? '');
    if (preg_match('/^(\d+) (?:يوما|يوم|أيام)$/u', $s, $m)) return $m[1] . [' jours', ' days'][$i];
    if (preg_match('/^(\d+) (?:ليلة|ليالٍ|ليال|ليالي)$/u', $s, $m)) return $m[1] . [' nuits', ' nights'][$i];
    if (preg_match('/^(\d+) (?:رحلات|رحلة)$/u', $s, $m)) return $m[1] . [' départs', ' departures'][$i];
    if (preg_match('/^([\d\x{202f}]+) دج$/u', $s, $m)) return $m[1] . [' DA', ' DZD'][$i];
    foreach (TR_pats() as $re => [, $v]) if (($v[$i] ?? '') !== '' && preg_match($re, $s, $m)) {
        $ok = true; $o = $v[$i];
        foreach (array_slice($m, 1) as $x) { $t = TR_try(trim($x), $i, $deep + 1); if ($t === null) { $ok = false; break; } $o = preg_replace('/\{\}/', str_replace(['\\', '$'], ['\\\\', '\\$'], $t), $o, 1); }
        if ($ok) return $o;
    }
    foreach ([' / ' => ' / ', ': ' => ': ', '. ' => '. ', '، ' => ', '] as $sep => $j) {
        if (strpos($s, $sep) === false) continue;
        $o = []; foreach (explode($sep, $s) as $x) { $t = TR_try(trim($x), $i, $deep + 1); if ($t === null) { $o = null; break; } $o[] = $t; }
        if ($o) return implode($sep === ': ' && $i === 0 ? ' : ' : $j, $o);
    }
    if (preg_match('/^(.*[^.])\.$/u', $s, $m)) { $t = TR_try($m[1], $i, $deep + 1); return $t === null ? null : "$t."; }
    return null;
}
/** Traduit un texte complet ; sinon le laisse en arabe et le signale à l'admin. */
function TR(string $s): string {
    $l = $GLOBALS['LG'];
    if ($l === 'ar' || !preg_match(TR_AR, $s)) return $s;
    $k = trim(preg_replace('/[ \t\r\n]+/', ' ', $s));
    $t = TR_try($k, $l === 'fr' ? 0 : 1);
    if ($GLOBALS['TR_USED'] !== null) $GLOBALS['TR_USED'][$k] = 1;
    if ($t === null) { if ($GLOBALS['TR_MISS'] !== null) $GLOBALS['TR_MISS'][$k] = 1; return $s; }
    return $t;
}
/** Passe finale sur la page : textes et attributs encore en arabe. */
function TR_html(string $h): string {
    $l = $GLOBALS['LG']; if ($l === 'ar') return $h;
    $dec = fn($x) => html_entity_decode($x, ENT_QUOTES, 'UTF-8');
    $out = ''; $skip = false; $keep = 0;
    foreach (preg_split('/(<[^>]*>)/', $h, -1, PREG_SPLIT_DELIM_CAPTURE) as $p) {
        if ($p === '') continue;
        if ($p[0] === '<') {
            if (preg_match('/^<(script|style)/i', $p)) $skip = true; elseif (preg_match('~^</(script|style)~i', $p)) $skip = false;
            if ($keep) { if (preg_match('~^</a>~', $p)) $keep = 0; } elseif (strpos($p, 'class="lng') !== false) $keep = 1;
            if (preg_match(TR_AR, $p)) $p = preg_replace_callback('/ (alt|placeholder|aria-label|title|data-l|data-t|data-wa|data-h|data-a|data-r)="([^"]*)"/', function ($m) use ($dec) {
                if (!preg_match(TR_AR, $m[2])) return $m[0];
                $o = " {$m[1]}=\"" . e(TR($dec($m[2]))) . '"';
                return $m[1] === 'data-l' || $m[1] === 'data-t' ? $o . " data-o{$m[1][5]}=\"{$m[2]}\"" : $o; // libellé arabe gardé pour l'admin
            }, $p);
            $out .= $p; continue;
        }
        if ($skip || $keep || !preg_match(TR_AR, $p)) { $out .= $p; continue; }
        preg_match('/^(\s*)(.*?)(\s*)$/su', $p, $m);
        $out .= $m[1] . e(TR($dec($m[2]))) . $m[3];
    }
    $out = preg_replace('/<html[^>]*>/', "<html dir=\"ltr\" lang=\"$l\">", $out, 1);
    $out = str_replace('<base href="/">', "<base href=\"/$l/\">", $out);
    return preg_replace('~ (src|href)="(a|uploads)/~', ' $1="/$2/', $out);
}
function TR_url(string $l, string $p): string { return '/' . ($l === 'ar' ? '' : "$l/") . ($p === 'index' || $p === '404' ? '' : "$p.html"); }
function TR_switch(string $p): string {
    $h = ''; foreach (R_LANGS as $l => [$n, $f]) $h .= '<a class="lng' . ($l === $GLOBALS['LG'] ? ' on" aria-current="true' : '') . '" href="' . e(TR_url($l, $p)) . "\" hreflang=\"$l\" lang=\"$l\"><img src=\"/a/$f.svg\" alt=\"\" width=\"24\" height=\"16\"><span>$n</span></a>";
    return "<div class=\"lgs\" role=\"group\" aria-label=\"Languages\">$h</div>";
}
/** Parcourt tout le site et renvoie [texte arabe => manquant ?]. */
function TR_scan(array $D): array {
    $P = array_filter(array_map(fn($f) => basename($f, '.html'), glob(__DIR__ . '/tpl/*.html')), fn($x) => $x[0] !== '_');
    foreach (array_merge($D['rihlat'], $D['visas']) as $o) $P[] = $o['id'];
    $GLOBALS['TR_USED'] = []; $miss = [];
    foreach (['fr', 'en'] as $l) { $GLOBALS['LG'] = $l; $GLOBALS['TR_MISS'] = []; foreach ($P as $p) R_page($p, $D); $miss += $GLOBALS['TR_MISS']; }
    $GLOBALS['LG'] = 'ar'; $u = $GLOBALS['TR_USED']; $GLOBALS['TR_USED'] = $GLOBALS['TR_MISS'] = null;
    return array_map(fn($k) => isset($miss[$k]), array_combine(array_keys($u), array_keys($u)));
}

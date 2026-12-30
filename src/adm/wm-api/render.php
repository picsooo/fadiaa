<?php
// Rendu des pages : départs, hôtels, visas, questions, textes et photos.
const R_ROOMS = ['p5' => 'خماسية', 'p4' => 'رباعية', 'p3' => 'ثلاثية', 'p2' => 'ثنائية'];
const R_ROUTE = ['mj' => 'المدينة / جدة', 'jm' => 'جدة / المدينة', '' => ''];
const R_SEASON = ['rajab' => 'رجب', 'chaaban' => 'شعبان', 'ramadan' => 'رمضان', 'chawwal' => 'شوال', 'printemps' => 'الربيع', 'ete' => 'الصيف', 'mouloud' => 'المولد النبوي', 'hiver' => 'الشتاء'];
const R_SEASON_IMG = ['chaaban' => 'haram', 'ramadan' => 'nuit', 'chawwal' => 'mecque'];
const R_SEASON_TXT = ['chaaban' => 'قبل زحام رمضان.', 'ramadan' => 'أوائل الشهر، أواسطه أو أواخره.', 'chawwal' => 'بعد عيد الفطر.'];

function e($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function money($x): string { return '<bdi>' . number_format((float)$x, 0, '', "\u{202f}") . ' دج</bdi>'; }
function src($p, $def = 'a/haram.webp'): string { $p = (string)$p; return e(preg_match('~^(a|uploads)/[A-Za-z0-9._-]+$~', $p) ? $p : $def); }

function R_load(): array {
    $colls = ['rihlat', 'hotels', 'visas', 'faq']; $secs = ['contact', 'tarifs', 'documents'];
    $D = ['txt' => []];
    try {
        foreach ($colls as $c) $D[$c] = items($c);
        $D['cache'] = array_filter(items('hotels', true), fn($h) => !$h['_active']);
        foreach ($secs as $s) $D[$s] = kv_get('c:' . $s, []);
        foreach (array_keys(wm_texts()) as $pg) $D['txt'][$pg] = kv_get('c:txt_' . $pg, []);
    } catch (Throwable $x) {
        error_log('Fadia admin: ' . $x->getMessage());
        $S = json_decode((string)file_get_contents(__DIR__ . '/seed.json'), true);
        foreach ($colls as $c) $D[$c] = array_map(function ($r) { $r['id'] = $r['_slug'] ?? ''; return $r; }, $S['items'][$c] ?? []);
        foreach ($secs as $s) $D[$s] = $S['content'][$s] ?? [];
        $D['txt'] = [];
    }
    $D['H'] = []; foreach ($D['hotels'] as $h) $D['H'][$h['id']] = $h;
    $out = [];
    foreach ($D['rihlat'] as $o) {
        $o['rooms'] = []; foreach (R_ROOMS as $k => $l) if (!empty($o[$k])) $o['rooms'][] = [$k, $l, (float)$o[$k]];
        if (!$o['rooms']) continue; // pas de prix : pas encore publié
        $o['min'] = min(array_column($o['rooms'], 2));
        $o['h'] = R_hotel((string)($o['hotel'] ?? ''), $D);
        $o['full'] = ($o['statut'] ?? '') === 'complet';
        $o['ro'] = R_ROUTE[$o['route'] ?? ''] ?? '';
        $o['court'] = trim(preg_replace('/\s*20\d\d$/', '', $o['date']));
        $out[] = $o;
    }
    $D['rihlat'] = $out;
    $op = array_filter($out, fn($o) => !$o['full']) ?: $out; // prix d'appel : départs encore ouverts
    $D['min'] = $op ? min(array_column($op, 'min')) : 0;
    return $D;
}

function R_nom($s): string { return preg_replace('/^فندق /u', '', preg_replace('/\s+/u', ' ', trim((string)$s))); }
/** Hôtel d'un départ : fiche existante (identifiant ou nom), sinon nom écrit librement par l'agence. */
function R_hotel(string $v, array &$D): array {
    $vide = ['id' => '', 'nom' => '', 'distance' => '', 'adresse' => '', 'badge' => '', 'note_prix' => '', 'description' => '', 'image' => '', 'photos' => []];
    if (isset($D['H'][$v])) return $D['H'][$v] + $vide;
    $n = R_nom($v); if ($n === '') return $vide;
    foreach ($D['H'] as $h) if (R_nom($h['nom']) === $n) return $h + $vide;
    foreach ($D['cache'] ?? [] as $h) if ($h['id'] === $v || R_nom($h['nom']) === $n) return ['nom' => R_nom($h['nom'])] + $vide; // fiche masquée : nom seul
    if (preg_match('/^(rawaat|manazil|makarem|fondok-\d{4})$/', $v)) return $vide;
    $h = ['id' => 'h-' . substr(md5($n), 0, 8), 'nom' => $n] + $vide;
    $D['H'][$h['id']] = $h; $D['hotels'][] = $h;
    return $h;
}

/** Texte saisi -> HTML : échappement, [texte](lien), jetons {prix_min}… */
function R_txt($s, array $D): string {
    $h = nl2br(e(TR((string)$s)), false);
    $h = preg_replace_callback('~\[([^\]]{1,120})\]\(((?:https?://|tel:|mailto:)[^)\s]{1,300}|[a-z0-9-]+\.html(?:[?#][^)\s]*)?)\)~u', fn($m) => '<a href="' . $m[2] . '">' . $m[1] . '</a>', $h);
    $T = $D['tarifs'];
    return strtr($h, ['{prix_min}' => $D['min'] ? money($D['min']) : '', '{nb}' => (string)count($D['rihlat']), '{repas}' => money($T['repas'] ?? 0), '{enfant_lit}' => money($T['enfant_lit'] ?? 0), '{enfant_sans_lit}' => money($T['enfant_sans_lit'] ?? 0), '{bebe}' => money($T['bebe'] ?? 0)]);
}
function R_ck($l, array $D, string $c = ''): string { return '<ul class="ck' . $c . '">' . implode('', array_map(fn($x) => '<li><span>' . R_txt($x, $D) . '</span></li>', (array)$l)) . '</ul>'; }
function R_kv(array $l): string { $h = ''; foreach ($l as [$a, $b]) if ((string)$b !== '') $h .= '<div><dt>' . e($a) . '</dt><dd>' . e($b) . '</dd></div>'; return "<dl class=\"kv\">$h</dl>"; }
function R_ol(array $l): string { return '<ol class="dy">' . implode('', array_map(fn($r) => '<li><b>' . e($r[0]) . '</b><div><h3>' . e($r[1]) . '</h3><p>' . e($r[2]) . '</p></div></li>', $l)) . '</ol>'; }
function R_faq($l, array $D): string { return implode('', array_map(fn($r) => '<details class="q"><summary>' . e($r['q']) . '</summary><p>' . R_txt($r['r'], $D) . '</p></details>', array_filter((array)$l, fn($r) => ($r['q'] ?? '') !== ''))); }
function R_sec(string $t, string $b, string $g = '', string $id = '', string $p = ''): string { return "<section class=\"s $g\"" . ($id ? ' id="' . e($id) . '"' : '') . '><div class="w"><div class="hh"><div><h2>' . e($t) . '</h2>' . ($p !== '' ? "<p>$p</p>" : '') . "</div></div>$b</div></section>"; }
function R_wa(string $t): string { return 'data-wa="' . e('السلام عليكم فاديا تورز، ' . $t) . '" href="#" target="_blank" rel="noopener"'; }
function R_count(int $n): string { return $n === 1 ? 'رحلة واحدة' : ($n === 2 ? 'رحلتان' : ($n <= 10 ? "$n رحلات" : "$n رحلة")); }
function R_progs(array $D, string $h): array { return array_values(array_filter($D['rihlat'], fn($o) => $o['h']['id'] === $h)); }

function Z_rows(array $D): string {
    return implode('', array_map(fn($o) => '<tr data-s="' . e($o['saison']) . '" data-h="' . e($o['h']['nom']) . '" data-a="' . e($o['ro']) . '" data-p="' . $o['min'] . '"><td><a href="' . e($o['id']) . '.html">' . e($o['titre']) . '</a>' . ($o['full'] ? ' <span class="st x">مكتمل</span>' : '') . '</td><td data-l="المدة">' . e($o['duree']) . '</td><td data-l="المسار">' . e($o['ro'] ?: 'اسأل الوكالة') . '</td><td data-l="الفندق في مكة">' . e($o['h']['nom'] ?: 'اسأل الوكالة') . '</td><td data-l="ابتداء من"><b>' . money($o['min']) . '</b></td><td><a class="m" href="' . e($o['id']) . '.html">التفاصيل</a></td></tr>', $D['rihlat']));
}
function R_matrix(array $L): string {
    $cols = array_filter(R_ROOMS, fn($k) => (bool)array_filter($L, fn($o) => !empty($o[$k])), ARRAY_FILTER_USE_KEY);
    $h = '<div class="tw mx"><table><thead><tr><th>الانطلاق</th><th>المدة والمسار</th>' . implode('', array_map(fn($l) => "<th>$l</th>", $cols)) . '</tr></thead><tbody>';
    foreach ($L as $o) {
        $h .= '<tr><th scope="row"><a href="' . e($o['id']) . '.html"><b>' . e($o['court']) . '</b><span>' . e($o['full'] ? 'مكتمل' : $o['periode']) . '</span></a></th><td class="in">' . e($o['duree']) . '<br>' . e($o['ro']) . '</td>';
        foreach ($cols as $k => $l) { $i = array_search($k, array_column($o['rooms'], 0), true); $h .= "<td data-l=\"غرفة $l\">" . ($i === false ? '—' : '<a href="' . e($o['id']) . ".html?r=$i\">" . money($o[$k]) . '</a>') . '</td>'; }
        $h .= '</tr>';
    }
    return $h . '</tbody></table></div>';
}
function R_enfants(array $D): string {
    $T = $D['tarifs'];
    return '<dl class="xt"><div><dt>الإطعام في مكة، فطور صباح وعشاء</dt><dd>' . money($T['repas'] ?? 0) . '</dd></div><div><dt>طفل مع سرير</dt><dd>سعر البالغ ناقص ' . money($T['enfant_lit'] ?? 0) . '</dd></div><div><dt>طفل بدون سرير، أقل من 12 سنة</dt><dd>' . money($T['enfant_sans_lit'] ?? 0) . '</dd></div><div><dt>رضيع، أقل من سنتين</dt><dd>' . money($T['bebe'] ?? 0) . '</dd></div></dl>';
}
function Z_hotel_prices(array $D): string {
    $a = ''; $cards = ''; $g = 'g';
    foreach ($D['hotels'] as $h) {
        $L = R_progs($D, $h['id']); if (!$L) continue;
        if (count($L) >= 3) {
            $a .= R_sec('أسعار فندق ' . $h['nom'], R_matrix($L) . (array_filter($L, fn($o) => !empty($o['enfants'])) ? R_enfants($D) : ''), $g, '', R_txt($h['note_prix'], $D));
            $g = $g ? '' : 'g'; continue;
        }
        $rooms = array_filter(R_ROOMS, fn($k) => (bool)array_filter($L, fn($o) => !empty($o[$k])), ARRAY_FILTER_USE_KEY);
        if (count($L) === 1 && count($L[0]['rooms']) === 1) $t = '<p class="bg">ابتداء من <b>' . money($L[0]['min']) . '</b> للشخص في غرفة ' . $L[0]['rooms'][0][1] . '</p>';
        else {
            $t = '<div class="tw"><table class="mt"><thead><tr><th></th>' . implode('', array_map(fn($l) => "<th>$l</th>", $rooms)) . '</tr></thead><tbody>';
            foreach ($L as $o) { $t .= '<tr><th scope="row">' . e($o['court']) . '</th>'; foreach ($rooms as $k => $_) $t .= '<td>' . (!empty($o[$k]) ? money($o[$k]) : '—') . '</td>'; $t .= '</tr>'; }
            $t .= '</tbody></table></div>';
        }
        $cards .= '<article class="of"><img src="' . src($h['image']) . '" alt="' . e('فندق ' . $h['nom']) . '" loading="lazy"><div class="c">' . ($h['badge'] ? '<span class="st">' . e($h['badge']) . '</span>' : '') . '<h3>' . e('فندق ' . $h['nom']) . '</h3><p class="su">' . R_txt($h['note_prix'], $D) . "</p>$t<div class=\"ac\">" . implode('', array_map(fn($o) => '<a class="b" href="' . e($o['id']) . '.html">' . e(count($L) > 1 ? $o['periode'] : 'التفاصيل والحجز') . '</a>', $L)) . '</div></div></article>';
    }
    return $a . ($cards ? R_sec('فنادق أخرى', $cards, $g, 'fanadik', 'أقرب إلى الحرم، أو بسعر أقل.') : '');
}
function Z_seasons(array $D): string {
    $h = '';
    foreach (R_SEASON as $k => $l) {
        $L = array_values(array_filter($D['rihlat'], fn($o) => $o['saison'] === $k)); if (!$L) continue;
        $n = count($L);
        $h .= '<a class="cd" href="' . ($n === 1 ? e($L[0]['id']) . '.html' : "omra.html?s=$k") . '"><img src="a/' . (R_SEASON_IMG[$k] ?? 'pelerins') . ".webp\" alt=\"\" loading=\"lazy\"><div><h3>عمرة $l</h3><p>" . (R_SEASON_TXT[$k] ?? '') . '</p><p>' . R_count($n) . ($n === 1 ? ': ' . e($L[0]['court']) : '') . '</p><b>ابتداء من ' . money(min(array_column($L, 'min'))) . '</b></div></a>';
    }
    return $h ? "<div class=\"hg\">$h</div>" : '<p class="su">البرنامج الجديد يصدر قريبا. اتصل بنا لتعرف المواعيد.</p>';
}
function Z_hotel_cards(array $D): string {
    $h = '';
    foreach ($D['hotels'] as $x) {
        $L = R_progs($D, $x['id']); if (!$L) continue;
        $s = array_values(array_unique(array_map(fn($o) => R_SEASON[$o['saison']] ?? '', $L)));
        $h .= '<a class="cd" href="hotels.html#' . e($x['id']) . '"><img src="' . src($x['image']) . '" alt="" loading="lazy"><div><h3>' . e($x['nom']) . '</h3><p>' . e(implode('، ', array_filter([$x['distance'], ...$s]))) . '</p><b>ابتداء من ' . money(min(array_column($L, 'min'))) . '</b></div></a>';
    }
    return "<div class=\"hg\">$h</div>";
}
function Z_hotels(array $D): string {
    $H = array_values(array_filter($D['hotels'], fn($h) => R_progs($D, $h['id']))); $o = '';
    if (count($H) > 1) {
        $cmp = array_slice($H, 0, 4); $r = ['المسافة عن الحرم' => [], 'المواسم' => [], 'الغرف' => [], 'ابتداء من' => []];
        foreach ($cmp as $h) {
            $L = R_progs($D, $h['id']); $rm = [];
            foreach (R_ROOMS as $k => $l) foreach ($L as $p) if (!empty($p[$k])) { $rm[$k] = $l; break; }
            $r['المسافة عن الحرم'][] = e($h['distance'] ?: 'اسأل الوكالة');
            $r['المواسم'][] = e(implode('، ', array_unique(array_map(fn($p) => R_SEASON[$p['saison']] ?? '', $L))));
            $r['الغرف'][] = implode('، ', $rm); $r['ابتداء من'][] = money(min(array_column($L, 'min')));
        }
        $t = '<div class="tw cp h3c"><table><thead><tr><th></th>' . implode('', array_map(fn($h) => '<th>' . e($h['nom']) . '</th>', $cmp)) . '</tr></thead><tbody>';
        foreach ($r as $l => $c) $t .= "<tr><th scope=\"row\">$l</th><td>" . implode('</td><td>', $c) . '</td></tr>';
        $o .= R_sec('مقارنة سريعة', $t . '</tbody></table></div>', 'g');
    }
    foreach ($H as $i => $h) {
        $L = R_progs($D, $h['id']);
        $list = count($L) >= 3 ? '' : '<ul class="vs">' . implode('', array_map(fn($p) => '<li><a href="' . e($p['id']) . '.html">' . e($p['titre']) . '</a><span>ابتداء من ' . money($p['min']) . '</span></li>', $L)) . '</ul>';
        $txt = '<p class="su">' . R_txt($h['description'], $D) . '</p>';
        $im = $h['image'] ? '<img class="ri" src="' . src($h['image']) . '" alt="' . e('فندق ' . $h['nom']) . '" loading="lazy">' : '';
        $b = $im ? "<div class=\"cols\">$im<div>$txt$list</div></div>" : $txt . $list;
        if (count($L) >= 3) $b .= '<div style="margin-top:22px">' . R_matrix($L) . '</div>';
        if (!empty($h['photos'])) $b .= '<div class="gal">' . implode('', array_map(fn($p) => '<img src="' . src($p) . '" alt="' . e('فندق ' . $h['nom']) . '" loading="lazy">', array_slice($h['photos'], 0, 8))) . '</div>';
        $o .= R_sec($h['nom'], $b, $i % 2 ? 'g' : '', $h['id']);
    }
    return $o;
}
function Z_visas(array $D): string {
    return '<div class="tw li"><table><thead><tr><th>التأشيرة</th><th>الإجراء</th><th>مدة الإقامة</th><th>صلاحية الجواز</th><th></th></tr></thead><tbody>' . implode('', array_map(fn($v) => '<tr><td><a href="' . e($v['id']) . '.html">' . e($v['nom']) . '</a></td><td data-l="الإجراء">' . e($v['procedure']) . '</td><td data-l="مدة الإقامة">' . e($v['duree']) . '</td><td data-l="صلاحية الجواز">' . e($v['passeport']) . '</td><td><a class="m" href="' . e($v['id']) . '.html">الوثائق والشروط</a></td></tr>', $D['visas'])) . '</tbody></table></div>';
}
function Z_nav_visas(array $D): string { return implode('', array_map(fn($v) => '<a href="' . e($v['id']) . '.html">' . e($v['nom']) . '</a>', $D['visas'])); }
function Z_nav_omra(array $D): string { $h = ''; foreach (R_SEASON as $k => $l) if (array_filter($D['rihlat'], fn($o) => $o['saison'] === $k)) $h .= "<a href=\"omra.html?s=$k\">عمرة $l</a>"; return $h; }
function Z_docs(array $D): string { return R_ck($D['documents']['liste'] ?? [], $D); }
function Z_filter(array $D): string {
    $op = fn($l) => implode('', $l); $u = fn($c) => array_values(array_unique(array_filter($c)));
    $b = array_unique(array_map(fn($o) => (int)(ceil($o['min'] / 50000) * 50000), $D['rihlat'])); sort($b);
    $s = []; foreach (R_SEASON as $k => $l) if (in_array($k, array_column($D['rihlat'], 'saison'), true)) $s[] = "<option value=\"$k\">$l</option>";
    $w = fn($n, $l, $o) => "<label>$l<select name=\"$n\"><option value=\"\">الكل</option>$o</select></label>";
    return '<form id="f" action="omra.html">' . $w('s', 'الموسم', $op($s)) . $w('h', 'الفندق في مكة', $op(array_map(fn($x) => '<option>' . e($x) . '</option>', $u(array_map(fn($o) => $o['h']['nom'], $D['rihlat']))))) . $w('a', 'المسار', $op(array_map(fn($x) => '<option>' . e($x) . '</option>', $u(array_column($D['rihlat'], 'ro'))))) . $w('b', 'الميزانية للشخص', $op(array_map(fn($x) => "<option value=\"$x\">إلى " . strip_tags(money($x)) . '</option>', $b))) . '<button class="b">ابحث</button></form>';
}
function Z_faq(array $D): string {
    $G = []; foreach ($D['faq'] as $f) $G[$f['groupe'] ?: 'أسئلة أخرى'][] = ['q' => $f['question'], 'r' => $f['reponse']];
    $h = ''; $i = 0; foreach ($G as $t => $l) $h .= R_sec((string)$t, R_faq($l, $D), $i++ % 2 ? '' : 'g'); return $h;
}

function R_rihla(array $o, array $D): string {
    $h = $o['h']['nom'] ?: 'مكة'; $T = $D['tarifs']; $en = !empty($o['enfants']); $init = !empty($o['prix_initial']);
    $nm = (int)($o['nuits_medine'] ?? 0); $nk = (int)($o['nuits_makka'] ?? 0);
    $nu = fn($n) => $n ? ($n === 1 ? 'ليلة واحدة' : ($n === 2 ? 'ليلتان' : ($n <= 10 ? "$n ليالٍ" : "$n ليلة"))) : '';
    $K = [['الانطلاق', $o['date']], ['المدة', $o['duree']], ['الطيران', $o['compagnie']], ['الدخول / الخروج', $o['ro'] ?: 'اسأل الوكالة'], ['الفندق في مكة', $o['h']['nom']], ['الموقع', ($o['h']['adresse'] ?? '') ?: ($o['h']['distance'] ?? '')], ['فندق المدينة', $o['hotel_medine'] ?? ''], ['المدينة المنورة', $nu($nm)], ['مكة المكرمة', $nu($nk)]];
    $tb = implode('', array_map(fn($r) => '<tr data-p="' . $r[2] . '" data-h="' . e($h) . '" data-r="غرفة ' . $r[1] . '"><td>غرفة ' . $r[1] . '</td><td>' . money($r[2]) . '</td></tr>', $o['rooms']));
    $row = fn($a, $b) => "<tr><td>$a</td><td>$b</td></tr>"; $tbl = fn($x) => "<div class=\"tw pt\"><table><tbody>$x</tbody></table></div>";
    $kid = $en ? '<section><h2>الأطفال والإطعام</h2>' . $tbl($row('طفل مع سرير', 'سعر البالغ ناقص ' . money($T['enfant_lit'])) . $row('طفل بدون سرير، أقل من 12 سنة', money($T['enfant_sans_lit'])) . $row('رضيع، أقل من سنتين', money($T['bebe'])) . $row('الإطعام في مكة، فطور صباح وعشاء', money($T['repas']))) . '</section>' : '';
    $x = '';
    if (!empty($o['p2'])) $x .= $row('زوجان في غرفة ثنائية', money(2 * $o['p2']));
    if (!empty($o['p3'])) $x .= $en ? $row('زوجان مع طفل بسرير، غرفة ثلاثية', money(3 * $o['p3'] - $T['enfant_lit'])) . $row('زوجان مع طفل بسرير ورضيع، غرفة ثلاثية', money(3 * $o['p3'] - $T['enfant_lit'] + $T['bebe'])) : $row('ثلاثة أشخاص في غرفة ثلاثية', money(3 * $o['p3']));
    if (!empty($o['p4'])) $x .= $en ? $row('أربعة بالغين في غرفة رباعية، مع الإطعام', money(4 * $o['p4'] + 4 * $T['repas'])) : $row('أربعة أشخاص في غرفة رباعية', money(4 * $o['p4']));
    if (!$x) $x = $row('شخصان في غرفة خماسية', money(2 * $o['p5'])) . $row('خمسة أشخاص في غرفة خماسية', money(5 * $o['p5']));
    $m = 'الصلاة في المسجد النبوي وزيارة المزارات.' . ($nm ? ' ' . $nu($nm) . '.' : ''); $k = "الإقامة في فندق $h." . ($nk ? ' ' . $nu($nk) . '.' : '');
    $R = ($o['route'] ?? '') === 'jm' ? [['1', 'الجزائر ثم جدة', 'الإحرام في الطائرة قبل المرور بالميقات، ثم الوصول إلى مطار جدة.'], ['2', 'مكة المكرمة', "أداء العمرة، ثم $k"], ['3', 'المدينة المنورة', $m], ['4', 'العودة', 'من مطار المدينة المنورة إلى الجزائر.']]
        : (($o['route'] ?? '') === 'mj' ? [['1', 'الجزائر ثم المدينة المنورة', 'الوصول مباشرة إلى المدينة المنورة.'], ['2', 'المدينة المنورة', $m], ['3', 'مكة المكرمة', "الإحرام من ذي الحليفة (أبيار علي)، أداء العمرة، ثم $k"], ['4', 'العودة', 'من مطار جدة إلى الجزائر.']]
        : [['1', 'الذهاب من الجزائر', $o['compagnie'] ?: 'مع المجموعة.'], ['2', 'المدينة المنورة', $m], ['3', 'مكة المكرمة', "أداء العمرة، ثم $k"], ['4', 'العودة إلى الجزائر', 'مع المجموعة.']]);
    $note = $nm && $nk ? '' : '<p class="nt">توزيع الليالي بين مكة والمدينة وفندق المدينة: اسأل الوكالة قبل الحجز.</p>';
    $q = fn($n, $l, $v = 0, $mn = 0) => "<label>$l<input name=\"$n\" type=\"number\" min=\"$mn\" max=\"50\" value=\"$v\" inputmode=\"numeric\"></label>";
    $op = ''; foreach ($o['rooms'] as $i => $r) $op .= "<option value=\"$i\">غرفة {$r[1]}</option>";
    $side = $o['full'] ? '<aside class="bk"><h3>هذه الرحلة مكتملة</h3><p class="su">يمكننا أن نقترح عليك تاريخا قريبا بسعر مماثل.</p><a class="b" ' . R_wa('رحلة ' . $o['titre'] . ' مكتملة، أبحث عن تاريخ آخر') . '>اسأل عن تاريخ آخر</a></aside>'
        : '<form class="bk" id="bk" data-t="' . e($o['titre']) . '" data-k="' . implode(',', array_map(fn($z) => (float)($T[$z] ?? 0), ['enfant_lit', 'enfant_sans_lit', 'bebe', 'repas'])) . '"><div id="c"></div><div class="v" id="v"></div><div>' . ($init ? 'السعر الابتدائي' : 'سعر الشخص البالغ') . "</div><label>الغرفة<select name=\"r\">$op</select></label>" . $q('n', 'البالغون', 2, 1) . ($en ? '<div class="g2">' . $q('cb', 'أطفال مع سرير') . $q('cs', 'أطفال بدون سرير') . $q('bb', 'رضع') . $q('m', 'الإطعام، عدد الأشخاص') . '</div>' : '') . '<div class="g2"><label>الاسم<input name="nom" type="text" maxlength="80" autocomplete="name"></label><label>الهاتف<input name="tel" type="tel" dir="ltr" maxlength="25" autocomplete="tel"></label></div><div class="t"><span>المجموع التقديري</span><bdi id="t"></bdi></div><button class="b">احجز عبر واتساب</button><small>تأكد من توفر المقاعد والمجموع النهائي مع الوكالة. نستعمل معلوماتك للرد على طلبك فقط.</small></form>';
    $oth = array_values(array_filter($D['rihlat'], fn($z) => $z['id'] !== $o['id'] && !$z['full'])); usort($oth, fn($a, $b) => ($a['saison'] !== $o['saison']) <=> ($b['saison'] !== $o['saison']));
    $oth = implode('', array_map(fn($z) => '<li><a href="' . e($z['id']) . '.html">' . e($z['titre']) . '</a><span>ابتداء من ' . money($z['min']) . '</span></li>', array_slice($oth, 0, 5)));
    $S = fn($t, $b) => "<section><h2>$t</h2>$b</section>";
    return '<div class="w"><p class="bc"><a href="./">الرئيسية</a> / <a href="omra.html">العمرة</a> / ' . e($o['titre']) . '</p><div class="dh"><div>' . ($o['full'] ? '<span class="st x">مكتمل</span>' : '<span class="st">مفتوح للحجز</span>') . '<h1>' . e($o['titre']) . '</h1><p>' . R_txt($o['resume'], $D) . '</p></div><img src="' . src($o['image'] ?: ($o['h']['image'] ?? '')) . '" alt=""></div><div class="dl"><div>'
        . $S('معلومات الرحلة', R_kv($K)) . $S('الأسعار حسب الغرفة', $tbl($tb)) . $kid . $S('كم تدفع العائلة؟', $tbl($x) . '<p class="nt">أمثلة محسوبة من أسعار هذا البرنامج' . ($init ? '، السعر الابتدائي' : '') . '.</p>') . $S('مسار الرحلة', R_ol($R) . $note)
        . ($o['inclus'] ? $S('ما يشمله البرنامج', R_ck($o['inclus'], $D)) : '') . $S('الوثائق المطلوبة', Z_docs($D) . '<p class="nt"><a href="visa-omra.html">كل التفاصيل عن تأشيرة العمرة</a></p>') . ($oth ? $S('رحلات أخرى', "<ul class=\"vs\">$oth</ul>") : '') . "</div>$side</div></div>";
}
function R_visa(array $v, array $D): string {
    $S = fn($t, $b) => $b === '' ? '' : "<section><h2>$t</h2>$b</section>";
    $et = []; foreach ($v['etapes'] ?? [] as $i => $r) $et[] = [(string)($i + 1), $r['titre'], $r['texte']];
    $pr = ''; foreach ($v['profils'] ?? [] as $i => $r) $pr .= '<details class="q"' . ($i ? '' : ' open') . '><summary>' . e($r['profil']) . '</summary>' . R_ck(array_filter(array_map('trim', explode("\n", $r['documents']))), $D) . '</details>';
    $sel = fn($l, $o) => $o ? "<label>$l<select data-l=\"$l\">" . implode('', array_map(fn($x) => '<option>' . e($x) . '</option>', $o)) . '</select></label>' : '';
    return '<div class="w"><p class="bc"><a href="./">الرئيسية</a> / <a href="visas.html">التأشيرات</a> / ' . e($v['titre']) . '</p><div class="dh"><div><h1>' . e($v['titre']) . '</h1><p>' . R_txt($v['intro'], $D) . '</p></div><img src="' . src($v['image'], 'a/pass.webp') . '" alt=""></div><div class="dl"><div>'
        . $S('المعلومات الأساسية', R_kv(array_merge(array_map(fn($r) => [$r['l'], $r['v']], $v['infos'] ?? []), [['السعر', $v['prix'] ?: 'اسأل الوكالة']]))) . $S('الوثائق المطلوبة', $v['documents'] ? R_ck($v['documents'], $D) : '') . $S('وثائق إضافية حسب وضعيتك', $pr) . $S('كيف نعالج طلبك؟', $et ? R_ol($et) : '') . $S('انتبه قبل السفر', $v['attention'] ? R_ck($v['attention'], $D) : '') . $S('أسئلة متكررة', R_faq($v['faq'] ?? [], $D))
        . '<p class="nt">قرار منح التأشيرة يعود إلى سلطات البلد وحدها، وقد تتغير الشروط. نؤكد لك القائمة النهائية قبل إيداع الملف.</p></div><aside class="bk"><h3>اطلب تأشيرتك</h3><form class="gf" data-t="' . e('أرغب في ' . $v['titre']) . '"><label>الاسم واللقب<input data-l="الاسم" data-n="nom" type="text" required autocomplete="name"></label><label>الهاتف<input data-l="الهاتف" data-n="tel" type="tel" dir="ltr" autocomplete="tel"></label>' . $sel('البلد', $v['pays'] ?? []) . $sel('وضعيتك', array_column($v['profils'] ?? [], 'profil')) . '<label>تاريخ السفر<input data-l="تاريخ السفر" type="date"></label><label>عدد المسافرين<input data-l="عدد المسافرين" type="number" min="1" max="90" value="1" inputmode="numeric"></label><label class="fu">ملاحظات<textarea data-l="ملاحظات" rows="3"></textarea></label><button class="b fu">أرسل الطلب عبر واتساب</button></form><small>نجيبك عبر واتساب أو الهاتف. نستعمل معلوماتك للرد على طلبك فقط.</small></aside></div></div>';
}

function R_page(string $p, array $D): ?string {
    $tpl = __DIR__ . "/tpl/$p.html"; $main = null;
    if (!is_file($tpl)) {
        foreach ($D['rihlat'] as $o) if ($o['id'] === $p) { $main = R_rihla($o, $D); $tpl = __DIR__ . '/tpl/_rihla.html'; }
        foreach ($D['visas'] as $v) if ($v['id'] === $p) { $main = R_visa($v, $D); $tpl = __DIR__ . '/tpl/_visa.html'; }
        if ($main === null) return null;
    }
    $html = (string)file_get_contents($tpl);
    $html = preg_replace_callback('/%%([a-z_]+)%%/', function ($m) use ($D, $main) { if ($m[1] === 'langs') return '%%langs%%'; if ($m[1] === 'main') return (string)$main; $f = 'Z_' . $m[1]; return function_exists($f) ? $f($D) : ''; }, $html);
    $def = []; foreach (wm_texts()[$p] ?? [] as $f) $def[$f['k']] = $f['v'];
    $cur = ($D['txt'][$p] ?? []) + $def; $C = $D['contact'];
    $html = preg_replace_callback('/\{\{([tic]):([a-z0-9_]+)\}\}/', function ($m) use ($cur, $def, $C, $D) {
        if ($m[1] === 't') return R_txt($cur[$m[2]] ?? '', $D);
        if ($m[1] === 'i') return src($cur[$m[2]] ?? '', $def[$m[2]] ?? 'a/haram.webp');
        if (substr($m[2], -4) === '_int') { $d = preg_replace('/\D/', '', $C[substr($m[2], 0, -4)] ?? ''); return $d === '' ? '' : ($d[0] === '0' ? '213' . substr($d, 1) : $d); }
        return e($C[$m[2]] ?? '');
    }, $html);
    $html = TR_html(str_replace('%%langs%%', TR_switch($p), $html)); $L = $GLOBALS['LG'];
    // Titre et description Google repris du titre de la page
    $tx = fn($x) => trim(preg_replace('/\s+/u', ' ', html_entity_decode(strip_tags($x), ENT_QUOTES, 'UTF-8')));
    $N = $L === 'ar' ? 'فاديا تورز' : 'Fadia Tours';
    $t = preg_match('~<h1>(.*?)</h1>~s', $html, $m) ? $tx($m[1]) : $N; $ds = preg_match('~</h1>\s*<p>(.*?)</p>~s', $html, $m) ? $tx($m[1]) : $t;
    $T = $p === 'index' ? "$N | $t" : ($t === $N ? $t : "$t | $N");
    $u = 'https://fadiatours.com'; $alt = ''; if ($p !== '404') { foreach (['ar', 'fr', 'en'] as $l) $alt .= "<link rel=\"alternate\" hreflang=\"$l\" href=\"$u" . TR_url($l, $p) . '">'; $alt .= "<link rel=\"alternate\" hreflang=\"x-default\" href=\"$u" . TR_url('ar', $p) . '">'; }
    return strtr(str_replace('</head>', "$alt</head>", $html), ['[[title]]' => e($T), '[[desc]]' => e($ds), '[[url]]' => $u . TR_url($L, $p)]);
}
function R_sitemap(array $D): string {
    $L = []; foreach (glob(__DIR__ . '/tpl/*.html') as $f) { $b = basename($f, '.html'); if ($b[0] !== '_' && $b !== '404') $L[] = $b === 'index' ? '' : "$b.html"; }
    foreach (array_merge($D['rihlat'], $D['visas']) as $o) $L[] = $o['id'] . '.html';
    return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . implode('', array_map(fn($u) => "<url><loc>https://fadiatours.com/$u</loc></url><url><loc>https://fadiatours.com/fr/$u</loc></url><url><loc>https://fadiatours.com/en/$u</loc></url>", $L)) . '</urlset>';
}

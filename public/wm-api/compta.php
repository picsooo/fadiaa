<?php
// Comptabilité : dossiers clients et paiements encaissés (montants en dinars, sans centimes).
const CX_MODES = ['especes' => 'Espèces', 'ccp' => 'CCP', 'baridimob' => 'BaridiMob', 'virement' => 'Virement', 'cheque' => 'Chèque', 'autre' => 'Autre'];
$pdo->exec('CREATE TABLE IF NOT EXISTS wm_dos (id INTEGER PRIMARY KEY AUTOINCREMENT, nom TEXT, tel TEXT, depart TEXT, label TEXT, chambre TEXT, nb INT, total INT, note TEXT, sub_id INT DEFAULT 0, created INT)');
$pdo->exec('CREATE TABLE IF NOT EXISTS wm_pay (id INTEGER PRIMARY KEY AUTOINCREMENT, dos INT, jour TEXT, montant INT, mode TEXT, note TEXT, annule INT DEFAULT 0, created INT)');
$pdo->exec('CREATE INDEX IF NOT EXISTS wm_pay_dos ON wm_pay(dos)');
$cxTxt = fn($k, $n) => mb_substr(trim(preg_replace('/[\x00-\x08\x0B-\x1F]/', '', is_scalar($b[$k] ?? null) ? (string)$b[$k] : '')), 0, $n);
$cxInt = function ($v, string $l, int $min) { if (!is_numeric($v) || $v != (int)$v || $v < $min || $v > 1000000000) fail('Montant ou nombre invalide : ' . $l); return (int)$v; };
$cxDos = function (int $id) use ($pdo) { $s = $pdo->prepare('SELECT * FROM wm_dos WHERE id=?'); $s->execute([$id]); return $s->fetch() ?: fail('Dossier introuvable', 404); };
$cxPay = function (int $dos, $p) use ($pdo, $cxInt) {
    $p = (array)$p; $m = $cxInt($p['montant'] ?? null, 'montant', 1); $j = (string)($p['jour'] ?? '');
    if (!preg_match('/^(20\d\d)-(\d\d)-(\d\d)$/', $j, $x) || !checkdate((int)$x[2], (int)$x[3], (int)$x[1])) fail('Date invalide');
    $mode = isset(CX_MODES[$p['mode'] ?? '']) ? $p['mode'] : 'autre';
    $pdo->prepare('INSERT INTO wm_pay (dos,jour,montant,mode,note,created) VALUES (?,?,?,?,?,?)')->execute([$dos, $j, !empty($p['remb']) ? -$m : $m, $mode, mb_substr(trim((string)($p['note'] ?? '')), 0, 300), time()]);
};
switch ($a) {
case 'cx_list':
    json_out(['ok' => true, 'dos' => $pdo->query('SELECT * FROM wm_dos ORDER BY id DESC')->fetchAll(), 'pay' => $pdo->query('SELECT * FROM wm_pay ORDER BY jour DESC, id DESC')->fetchAll()]);
case 'cx_save': {
    $nom = $cxTxt('nom', 120); if ($nom === '') fail('Champ obligatoire : Nom du client');
    $lab = $cxTxt('label', 200); if ($lab === '') fail('Champ obligatoire : Départ ou service');
    $v = [$nom, $cxTxt('tel', 40), $cxTxt('depart', 80), $lab, $cxTxt('chambre', 4), $cxInt($b['nb'] ?? null, 'nombre de personnes', 1), $cxInt($b['total'] ?? null, 'prix total', 0), $cxTxt('note', 2000)];
    $id = (int)($b['id'] ?? 0);
    $pdo->beginTransaction();
    if ($id) { $cxDos($id); $pdo->prepare('UPDATE wm_dos SET nom=?,tel=?,depart=?,label=?,chambre=?,nb=?,total=?,note=? WHERE id=?')->execute([...$v, $id]); }
    else {
        $pdo->prepare('INSERT INTO wm_dos (nom,tel,depart,label,chambre,nb,total,note,sub_id,created) VALUES (?,?,?,?,?,?,?,?,?,?)')->execute([...$v, (int)($b['sub_id'] ?? 0), time()]);
        $id = (int)$pdo->lastInsertId();
    }
    if (!empty($b['pay'])) $cxPay($id, $b['pay']); // montant saisi puis « Enregistrer » : il est gardé aussi
    $pdo->commit(); json_out(['ok' => true, 'id' => $id]);
}
case 'cx_pay': $cxDos((int)($b['dos'] ?? 0)); $cxPay((int)$b['dos'], $b); json_out(['ok' => true]);
case 'cx_annule': // un paiement n'est jamais effacé : il est barré et ne compte plus
    $pdo->prepare('UPDATE wm_pay SET annule=? WHERE id=?')->execute([empty($b['annule']) ? 0 : 1, (int)($b['id'] ?? 0)]); json_out(['ok' => true]);
case 'cx_del': {
    $id = (int)($b['id'] ?? 0); $s = $pdo->prepare('SELECT COUNT(*) FROM wm_pay WHERE dos=? AND annule=0'); $s->execute([$id]);
    if ($s->fetchColumn()) fail("Ce dossier contient des paiements. Annulez-les d'abord.");
    $pdo->prepare('DELETE FROM wm_pay WHERE dos=?')->execute([$id]); $pdo->prepare('DELETE FROM wm_dos WHERE id=?')->execute([$id]); json_out(['ok' => true]);
}
case 'cx_csv': {
    $safe = fn($x) => is_int($x) ? $x : (preg_match('/^[=+\-@\t\r]/', (string)$x) ? "'" . $x : (string)$x);
    $de = (string)($_GET['de'] ?? ''); $au = (string)($_GET['au'] ?? '');
    header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="comptabilite.csv"');
    $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF");
    $D = []; foreach ($pdo->query('SELECT * FROM wm_dos ORDER BY id') as $d) $D[$d['id']] = $d;
    if (($_GET['t'] ?? '') === 'pay') {
        fputcsv($o, ['Date', 'Client', 'Téléphone', 'Départ ou service', 'Montant (DA)', 'Mode', 'Note', 'Annulé'], ';', '"', '');
        foreach ($pdo->query('SELECT * FROM wm_pay ORDER BY jour, id') as $p) {
            if (($de && $p['jour'] < $de) || ($au && $p['jour'] > $au)) continue;
            $d = $D[$p['dos']] ?? ['nom' => '', 'tel' => '', 'label' => ''];
            fputcsv($o, array_map($safe, [$p['jour'], $d['nom'], $d['tel'], $d['label'], (int)$p['montant'], CX_MODES[$p['mode']] ?? '', $p['note'], $p['annule'] ? 'oui' : '']), ';', '"', '');
        }
    } else {
        $P = []; foreach ($pdo->query('SELECT dos, SUM(montant) s FROM wm_pay WHERE annule=0 GROUP BY dos') as $r) $P[$r['dos']] = (int)$r['s'];
        fputcsv($o, ['Client', 'Téléphone', 'Départ ou service', 'Personnes', 'Prix total (DA)', 'Encaissé (DA)', 'Reste (DA)', 'Note'], ';', '"', '');
        foreach ($D as $i => $d) fputcsv($o, array_map($safe, [$d['nom'], $d['tel'], $d['label'], (int)$d['nb'], (int)$d['total'], $P[$i] ?? 0, (int)$d['total'] - ($P[$i] ?? 0), $d['note']]), ';', '"', '');
    }
    exit;
}
}
fail('Action inconnue');

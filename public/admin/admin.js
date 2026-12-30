/* Webminds Admin — interface générique pilotée par wm-api/schema.json */
(() => {
'use strict';
const oops = m => { const b = document.createElement('div'); b.className = 'oops'; b.textContent = 'Erreur : ' + m + ' (capture à envoyer à Webminds)'; document.body.appendChild(b); setTimeout(() => b.remove(), 9000); };
addEventListener('error', e => e.message && oops(e.message));
addEventListener('unhandledrejection', e => { if (!(e.reason && e.reason.shown)) oops(e.reason && e.reason.message || String(e.reason)); });
// Interface en arabe par défaut, bouton français. Seuls les libellés connus sont traduits, jamais le contenu.
const AR = {"Statistiques": "الإحصائيات", "Omra": "العمرة", "Billetterie": "تذاكر الطيران", "Voyages organisés": "الرحلات المنظمة", "Visa": "التأشيرات", "Autres services": "خدمات أخرى", "Vue générale": "نظرة عامة", "Nouveau client": "زبون جديد", "Service": "الخدمة", "Prix": "السعر", "Remise": "التخفيض", "Remises accordées": "التخفيضات الممنوحة", "Nouveaux clients": "زبائن جدد", "Ventes": "المبيعات", "prix après remise": "السعر بعد التخفيض", "Demandes du site": "طلبات الموقع", "Devenues clients": "أصبحوا زبائن", "Encaissements des 12 derniers mois": "المقبوضات في آخر 12 شهرا", "Par service": "حسب الخدمة", "Par mode de paiement": "حسب طريقة الدفع", "Personnes qui ont envoyé une demande depuis le site. Quand le client confirme ou paie, appuyez sur « Enregistrer ce client ».": "أشخاص أرسلوا طلبا من الموقع. عندما يؤكد الزبون أو يدفع، اضغط على « تسجيل هذا الزبون ».", "Enregistrer ce client": "تسجيل هذا الزبون", "Voir": "عرض", "Aucune demande en attente.": "لا توجد طلبات في الانتظار.", "Client et service": "الزبون والخدمة", "Nom et prénom *": "الاسم واللقب *", "Catégorie": "الصنف", "Service choisi": "الخدمة المختارة", "Nom du service ou destination": "اسم الخدمة أو الوجهة", "Autre, à écrire": "أخرى، للكتابة", "Prix et remise": "السعر والتخفيض", "Remise accordée": "تم منح تخفيض", "Montant de la remise (DA)": "مبلغ التخفيض (دج)", "Prix après remise": "السعر بعد التخفيض", "La remise dépasse le prix": "التخفيض أكبر من السعر", "Montant payé aujourd'hui (facultatif)": "المبلغ المدفوع اليوم (اختياري)", "Indiquez le montant de la remise": "أدخل مبلغ التخفيض", "Champ obligatoire : Nom du client": "خانة إجبارية: الاسم واللقب", "Champ obligatoire : Service": "خانة إجبارية: الخدمة", "Montant ou nombre invalide : remise": "مبلغ التخفيض غير صحيح", "Autre": "أخرى", "Comptabilité": "المحاسبة", "Nouveau dossier": "ملف جديد", "Clients": "الزبائن", "Par départ": "حسب الرحلة", "Paiements": "المدفوعات", "Ce jour": "اليوم", "Ce mois": "هذا الشهر", "Cette année": "هذه السنة", "Tout": "الكل", "Du": "من", "Au": "إلى", "Encaissé sur la période": "المقبوض في هذه الفترة", "Encaissé aujourd'hui": "المقبوض اليوم", "Reste à encaisser": "الباقي للتحصيل", "tous les dossiers": "كل الملفات", "Dossiers non soldés": "ملفات غير مدفوعة بالكامل", "Dossiers": "الملفات", "Client": "الزبون", "Départ ou service": "الرحلة أو الخدمة", "Prix total": "السعر الإجمالي", "Encaissé": "المقبوض", "Reste": "الباقي", "Personnes": "الأشخاص", "Montant": "المبلغ", "Mode": "طريقة الدفع", "Soldé": "مدفوع بالكامل", "Trop perçu": "مبلغ زائد", "Annulé": "ملغى", "Espèces": "نقدا", "CCP": "CCP", "BaridiMob": "بريدي موب", "Virement": "تحويل بنكي", "Chèque": "شيك", "Reste à payer seulement": "غير المدفوعة بالكامل فقط", "Rechercher un client…": "ابحث عن زبون…", "Aucun dossier. Ajoutez votre premier client.": "لا يوجد أي ملف. أضف أول زبون.", "Aucun paiement sur cette période.": "لا توجد مدفوعات في هذه الفترة.", "Nom du client": "اسم الزبون", "Nom du client *": "اسم الزبون *", "Autre service (visa, billet, hôtel…)": "خدمة أخرى (تأشيرة، تذكرة، فندق…)", "Nom du service": "اسم الخدمة", "Chambre (calcule le prix)": "الغرفة (تحسب السعر)", "Quintuple": "خماسية", "Quadruple": "رباعية", "Triple": "ثلاثية", "Double": "ثنائية", "Nombre de personnes": "عدد الأشخاص", "Prix total (DA) *": "السعر الإجمالي (دج) *", "Premier versement (facultatif)": "الدفعة الأولى (اختياري)", "Ajouter un paiement": "إضافة دفعة", "Montant (DA)": "المبلغ (دج)", "Type": "النوع", "Encaissement": "قبض", "Remboursement au client": "إرجاع للزبون", "Note": "ملاحظة", "Ajouter le paiement": "إضافة الدفعة", "Paiement ajouté": "تمت إضافة الدفعة", "Paiement annulé": "تم إلغاء الدفعة", "Paiement rétabli": "تمت استعادة الدفعة", "Annuler": "إلغاء", "Rétablir": "استعادة", "Annuler ce paiement ? Il restera visible, barré, et ne comptera plus.": "إلغاء هذه الدفعة؟ تبقى ظاهرة مشطوبة ولا تحسب.", "Supprimer ce dossier ?": "حذف هذا الملف؟", "Aucun paiement.": "لا توجد دفعات.", "Dossier client": "ملف الزبون", "Créer un dossier de paiement": "إنشاء ملف دفع", "Date invalide": "تاريخ غير صالح", "Dossier introuvable": "الملف غير موجود", "Ce dossier contient des paiements. Annulez-les d'abord.": "هذا الملف فيه دفعات. ألغها أولا.", "nombre de personnes": "عدد الأشخاص", "Indiquez un montant valide": "أدخل مبلغا صحيحا", "Les montants sont en dinars (DA), pas en centimes.": "المبالغ بالدينار (دج)، وليس بالسنتيم.", "Champ obligatoire : Départ ou service": "خانة إجبارية: الرحلة أو الخدمة", "Montant ou nombre invalide : prix total": "السعر الإجمالي غير صحيح", "Montant ou nombre invalide : montant": "المبلغ غير صحيح", "Montant ou nombre invalide : nombre de personnes": "عدد الأشخاص غير صحيح", "Total": "المجموع", "Caisse": "المحاسبة", "Traductions": "الترجمة", "Traductions (français, anglais)": "الترجمة (فرنسي، إنجليزي)", "À traduire": "للترجمة", "Tous les textes": "كل النصوص", "Anglais": "بالإنجليزية", "Rechercher un texte…": "ابحث عن نص…", "Tout est traduit.": "كل شيء مترجم.", "Traduction enregistrée": "تم حفظ الترجمة", "Écrivez vos textes en arabe comme d'habitude. Les nouveaux textes apparaissent ici : ajoutez leur traduction. Sans traduction, ils restent en arabe sur les versions française et anglaise.": "اكتب نصوصك بالعربية كالعادة. النصوص الجديدة تظهر هنا: أضف ترجمتها. بدون ترجمة تبقى بالعربية في النسختين الفرنسية والإنجليزية.", "Dates, prix et durées sont traduits automatiquement.": "التواريخ والأسعار والمدد تترجم تلقائيا.", "Aucun résultat.": "لا توجد نتيجة.", "Afficher plus": "عرض المزيد", "Trop de textes": "نصوص كثيرة", "Texte inconnu": "نص غير معروف", "Administration": "لوحة التحكم", "Chargement…": "جار التحميل…", "Tableau de bord": "الرئيسية", "Accueil": "الرئيسية", "Rubriques": "المحتوى", "Contenu des pages": "نصوص وصور الصفحات", "Compte": "الحساب", "Réglages": "الإعدادات", "Voir le site ↗": "عرض الموقع ↗", "Déconnexion": "تسجيل الخروج", "Plus": "المزيد", "Tarifs": "الأسعار", "Départs": "الرحلات", "Connectez-vous pour gérer votre site": "سجل الدخول لتسيير موقعك", "Identifiant": "اسم المستخدم", "Mot de passe": "كلمة السر", "Se connecter": "دخول", "Créer votre accès": "أنشئ حسابك", "Choisissez l'identifiant et le mot de passe de l'administration. Ce lien ne fonctionne qu'une seule fois.": "اختر اسم المستخدم وكلمة السر للوحة التحكم. هذا الرابط يعمل مرة واحدة فقط.", "Mot de passe (10 caractères min.)": "كلمة السر (10 أحرف على الأقل)", "Répéter le mot de passe": "أعد كتابة كلمة السر", "Créer mon accès": "إنشاء الحساب", "Les deux mots de passe sont différents": "كلمتا السر غير متطابقتين", "Demandes": "الطلبات", "Demandes — total": "مجموع الطلبات", "Nouvelle": "جديد", "En cours": "قيد المعالجة", "Confirmée": "مؤكد", "Annulée": "ملغى", "demandes": "طلبات", "Par objet": "حسب الموضوع", "Dernières demandes": "آخر الطلبات", "Rien pour le moment": "لا شيء حاليا", "Aucune donnée pour le moment": "لا توجد بيانات حاليا", "Contenu du site": "محتوى الموقع", "Exporter (Excel)": "تصدير (Excel)", "Toutes": "الكل", "N°": "الرقم", "Date": "التاريخ", "Nom": "الاسم", "Objet": "الموضوع", "Téléphone": "الهاتف", "Statut": "الحالة", "Aucune entrée pour le moment.": "لا توجد طلبات حاليا.", "Appeler": "اتصال", "Reçue le": "تاريخ الاستلام", "Suivi": "المتابعة", "Note interne": "ملاحظة داخلية", "Rechercher : nom, e-mail, téléphone, n°…": "ابحث: الاسم، الهاتف، الرقم…", "Supprimer": "حذف", "Enregistrer": "حفظ", "Enregistré": "تم الحفظ", "Supprimé": "تم الحذف", "Dupliquer": "نسخ", "Nouvelle copie": "نسخة جديدة", "Modifications enregistrées": "تم حفظ التعديلات", "Ordre enregistré": "تم حفظ الترتيب", "Photo envoyée": "تم إرسال الصورة", "Fermer": "إغلاق", "Ajouter": "إضافة", "Ajouter une ligne": "إضافة سطر", "Remplacer": "تغيير", "+ Ajouter": "+ إضافة", "une photo": "صورة", "des photos": "صور", "Visible sur le site": "ظاهر في الموقع", "Masqué": "مخفي", "Complet": "مكتمل", "Aucun prix : non affiché": "بدون سعر: غير ظاهر", "Aucun élément.": "لا يوجد شيء.", "Faites glisser ⠿ pour changer l'ordre d'affichage. Cliquez sur une ligne pour la modifier.": "اسحب ⠿ لتغيير الترتيب. اضغط على السطر لتعديله.", "(sans titre)": "(بدون عنوان)", "Mettre en premier": "اجعلها الأولى", "Supprimer définitivement cette entrée ?": "حذف هذا الطلب نهائيا؟", "Supprimer définitivement cet élément ?": "حذف هذا العنصر نهائيا؟", "Mon mot de passe": "كلمة السر", "Mot de passe actuel": "كلمة السر الحالية", "Nouveau (10 caractères min.)": "الجديدة (10 أحرف على الأقل)", "Changer le mot de passe": "تغيير كلمة السر", "Mot de passe changé": "تم تغيير كلمة السر", "Départs Omra": "رحلات العمرة", "Hôtels": "الفنادق", "Fiches visa": "التأشيرات", "Questions fréquentes": "الأسئلة المتكررة", "Tarifs enfants et repas": "أسعار الأطفال والإطعام", "Documents demandés pour l'Omra": "وثائق العمرة", "Coordonnées": "معلومات الاتصال", "Textes et photos de la page": "نصوص وصور الصفحة", "Page d'accueil":"صفحة الاستقبال","Page Hôtels":"صفحة الفنادق","Omra, tous les départs": "صفحة كل الرحلات", "Omra VIP": "عمرة VIP", "Visas": "صفحة التأشيرات", "Services": "الخدمات", "Billets d'avion": "تذاكر الطيران", "Réservation d'hôtel": "حجز الفنادق", "Train Haramain": "قطار الحرمين", "Carte SIM": "شريحة الهاتف", "Guide de l'Omra": "دليل العمرة", "L'agence": "الوكالة", "Contact": "اتصل بنا", "Titre": "العنوان", "Titre *": "العنوان *", "Grand titre": "العنوان الرئيسي", "Sous-titre": "عنوان فرعي", "Texte": "نص", "Question": "السؤال", "Question *": "السؤال *", "Réponse": "الجواب", "Réponse *": "الجواب *", "Tableau, en-tête": "عنوان في الجدول", "Tableau": "خانة في الجدول", "Intitulé": "العنوان", "Valeur": "القيمة", "Étape": "مرحلة", "Ligne de liste": "سطر في القائمة", "Photo": "الصورة", "Groupe": "المجموعة", "Les questions du même groupe sont affichées ensemble.": "الأسئلة من نفس المجموعة تظهر معا.", "Ouvert à la réservation": "مفتوح للحجز", "Saison": "الموسم", "Rajab": "رجب", "Chaabane": "شعبان", "Ramadan": "رمضان", "Chawwal": "شوال", "Vacances de printemps": "عطلة الربيع", "Été": "الصيف", "Mouloud": "المولد النبوي", "Vacances d'hiver": "عطلة الشتاء", "Période (texte court)": "الفترة (نص قصير)", "Date de départ *": "تاريخ الانطلاق *", "Durée": "المدة", "Vol": "الطيران", "Trajet": "المسار", "Médine puis retour de Djeddah": "الدخول من المدينة والعودة من جدة", "Djeddah puis retour de Médine": "الدخول من جدة والعودة من المدينة", "À préciser": "غير محدد", "Hôtel à La Mecque": "الفندق في مكة", "Écrivez n'importe quel hôtel. Pour lui ajouter une photo et une présentation, créez-le avec le même nom dans « Hôtels ».":"اكتب اسم أي فندق. لإضافة صورة وتقديم له، أضفه بنفس الاسم في خانة « الفنادق ».","Hôtel à Médine": "الفندق في المدينة", "Nuits à La Mecque": "عدد الليالي في مكة", "Nuits à Médine": "عدد الليالي في المدينة", "Prix chambre quintuple (DA)": "سعر الغرفة الخماسية (دج)", "Prix chambre quadruple (DA)": "سعر الغرفة الرباعية (دج)", "Prix chambre triple (DA)": "سعر الغرفة الثلاثية (دج)", "Prix chambre double (DA)": "سعر الغرفة الثنائية (دج)", "Laissez vide si cette chambre n'est pas proposée.": "اتركه فارغا إذا كانت هذه الغرفة غير متوفرة.", "Prix « à partir de »": "السعر ابتدائي", "Appliquer les tarifs enfants et repas": "تطبيق أسعار الأطفال والإطعام", "Phrase de présentation": "جملة التقديم", "Le prix comprend": "السعر يشمل", "Nom de l'hôtel *": "اسم الفندق *", "Distance du Haram": "المسافة عن الحرم", "Adresse ou emplacement": "العنوان أو الموقع", "Étiquette": "شارة", "Texte à côté des prix": "النص المرافق للأسعار", "Présentation": "التقديم", "Photo principale": "الصورة الرئيسية", "Autres photos": "صور أخرى", "Nom court (menu) *": "الاسم القصير (القائمة) *", "Titre de la page *": "عنوان الصفحة *", "Procédure": "الإجراء", "Durée de séjour": "مدة الإقامة", "Validité du passeport": "صلاحية الجواز", "Prix affiché": "السعر الظاهر", "Laissez vide pour afficher « اسأل الوكالة ».": "اتركه فارغا لإظهار « اسأل الوكالة ».", "Informations principales": "المعلومات الأساسية", "Documents demandés": "الوثائق المطلوبة", "Documents": "الوثائق", "Documents selon la situation": "الوثائق حسب الوضعية", "Situation": "الوضعية", "Un document par ligne": "وثيقة في كل سطر", "Pays au choix": "البلدان", "Étapes": "المراحل", "Points de vigilance": "تنبيهات", "Repas à La Mecque, par personne (DA)": "الإطعام في مكة للشخص (دج)", "Enfant avec lit : réduction sur le prix adulte (DA)": "طفل مع سرير: التخفيض من سعر البالغ (دج)", "Enfant sans lit, moins de 12 ans (DA)": "طفل بدون سرير، أقل من 12 سنة (دج)", "Bébé, moins de 2 ans (DA)": "رضيع، أقل من سنتين (دج)", "Téléphone et WhatsApp": "الهاتف وواتساب", "Tous les boutons WhatsApp du site utilisent ce numéro.": "كل أزرار واتساب في الموقع تستعمل هذا الرقم.", "Mobile en Arabie saoudite": "الهاتف في السعودية", "Adresse du siège": "عنوان المقر", "Téléphone du siège": "هاتف المقر", "E-mail du siège": "بريد المقر", "Position GPS du siège": "موقع المقر GPS", "Adresse de Boufarik": "عنوان فرع بوفاريك", "Téléphone de Boufarik": "هاتف فرع بوفاريك", "E-mail de Boufarik": "بريد فرع بوفاريك", "Adresse de Boufarik pour Google Maps": "عنوان بوفاريك في خرائط Google", "Astuce : {prix_min} affiche automatiquement le prix le plus bas, {nb} le nombre de départs.": "{prix_min} يظهر أقل سعر تلقائيا، و{nb} عدد الرحلات.", "Identifiant ou mot de passe incorrect": "اسم المستخدم أو كلمة السر غير صحيحة", "Trop de tentatives. Réessayez dans 15 minutes.": "محاولات كثيرة. أعد المحاولة بعد 15 دقيقة.", "Trop de tentatives. Réessayez plus tard.": "محاولات كثيرة. أعد المحاولة لاحقا.", "Session expirée, reconnectez-vous": "انتهت الجلسة، سجل الدخول من جديد", "Connexion impossible au serveur": "تعذر الاتصال بالخادم", "Réponse invalide du serveur": "رد غير صالح من الخادم", "Ce lien a déjà été utilisé": "تم استعمال هذا الرابط من قبل", "Lien invalide": "رابط غير صالح", "L'identifiant doit faire au moins 3 caractères": "اسم المستخدم: 3 أحرف على الأقل", "Le mot de passe doit faire au moins 10 caractères": "كلمة السر: 10 أحرف على الأقل", "Mot de passe actuel incorrect": "كلمة السر الحالية غير صحيحة", "Image trop lourde (10 Mo max)": "الصورة ثقيلة جدا (10 ميغا كحد أقصى)", "Format accepté : JPG, PNG ou WEBP": "الصيغ المقبولة: JPG أو PNG أو WEBP", "Échec de l'envoi de l'image": "تعذر إرسال الصورة"};
let LG = 'ar'; try { LG = localStorage.getItem('ftlg') || 'ar'; } catch (_) {}
document.documentElement.lang = LG; document.documentElement.dir = LG === 'ar' ? 'rtl' : 'ltr';
const tr = s => {
  if (LG !== 'ar') return s;
  const t = s.trim(); if (!t) return s;
  let m, o = AR[t];
  if (!o && (m = t.match(/^(\d+) résultat\(s\)$/))) o = m[1] + ' نتيجة';
  if (!o && (m = t.match(/^(\d+) ces 7 derniers jours$/))) o = m[1] + ' خلال آخر 7 أيام';
  if (!o && (m = t.match(/^Ajouter — (.*)$/))) o = 'إضافة: ' + (AR[m[1]] || m[1]);
  if (!o && (m = t.match(/^Ex\. (.*)$/))) o = 'مثال: ' + m[1];
  if (!o && (m = t.match(/^Demande (FT-\d+)$/))) o = 'الطلب ' + m[1];
  if (!o && (m = t.match(/^Champ obligatoire : (.*)$/))) o = 'خانة إجبارية: ' + (AR[m[1] + ' *'] || AR[m[1]] || m[1]);
  if (!o && (m = t.match(/^(.+?) · (\d+)$/)) && AR[m[1]]) o = AR[m[1]] + ' · ' + m[2];
  if (!o && (m = t.match(/^(.+?) :$/)) && AR[m[1]]) o = AR[m[1]] + ':';
  return o ? s.replace(t, o) : s;
};
const ask = m => confirm(tr(m));
const trNode = n => {
  if (LG !== 'ar') return;
  if (n.nodeType === 3) { const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
  if (n.nodeType !== 1 || n.tagName === 'TEXTAREA' || n.tagName === 'SCRIPT') return;
  for (const a of ['placeholder', 'title', 'aria-label', 'data-l']) if (n.hasAttribute(a)) { const v = n.getAttribute(a), w = tr(v); if (w !== v) n.setAttribute(a, w); }
  n.childNodes.forEach(trNode);
};
new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(trNode))).observe(document.body, { childList: true, subtree: true });
trNode(document.body);

const API = '../wm-api/admin.php';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = k => !k ? '' : /^(https?:|data:)/.test(k) ? k : '../' + k;
const dt = t => new Date(t * 1000).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const I = {
  play: '<rect x="2.5" y="5" width="15" height="14" rx="2"/><path d="M17.5 10l4-2.5v9l-4-2.5"/>',
  dash: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2 .8 3.2 2.6 3.5 5.4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>', page: '<path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  set: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.8-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.8 10H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', dl: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>', file: '<path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M14 2v6h6"/>'
};
I.plane = '<path d="M10.5 13.5 3 11l1.5-1.5 7 .5L16 5.5a1.8 1.8 0 0 1 2.5 2.5L14 12.5l.5 7L13 21z"/>'; I.bag = '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M4 13h16"/>';
I.cash = '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>';
I.blog = '<path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/>'; I.menu2 = '<path d="M4 6h16M4 12h10M4 18h7"/>'; I.layers = '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>';
const ic = n => `<svg class="i" viewBox="0 0 24 24">${I[n] || I.page}</svg>`;

async function api(a, data, q = '') {
  const o = { method: data ? 'POST' : 'GET', headers: { 'X-WM': '1' }, credentials: 'same-origin' };
  if (data instanceof FormData) o.body = data; else if (data) { o.body = JSON.stringify(data); o.headers['Content-Type'] = 'application/json'; }
  let r, j;
  try { r = await fetch(`${API}?a=${a}${q}`, o); } catch (e) { throw new Error('Connexion impossible au serveur'); }
  try { j = await r.json(); } catch (e) { throw new Error('Réponse invalide du serveur'); }
  if (r.status === 401 && a !== 'login' && a !== 'me' && a !== 'setup') { S.user = null; render(); throw new Error('Session expirée, reconnectez-vous'); }
  if (!j.ok) throw new Error(j.error || 'Erreur');
  return j;
}
let tt;
const toast = (m, err) => { const t = $('#toast'); t.textContent = m; t.className = 'on' + (err ? ' err' : ''); clearTimeout(tt); tt = setTimeout(() => t.className = '', 2800); };
const run = async (fn, ok) => { try { const r = await fn(); if (ok) toast(ok); return r; } catch (e) { toast(e.message, 1); e.shown = 1; throw e; } };
const upload = async f => { const fd = new FormData(); fd.append('f', f); return (await api('upload', fd)).path; };

const ytThumb = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/); return m ? `https://i.ytimg.com/vi/${m[1]}/mqdefault.jpg` : ''; };
const S = { user: null, schema: null, view: 'dash', maquette: true, refs: {} };

// ------------------------------------------------------------------ Structure
function render() {
  if (!S.user) return renderLogin();
  const sc = S.schema;
  const nav = [['dash', 'Tableau de bord', 'dash']];
  Object.entries(sc.forms).forEach(([k, f]) => nav.push(['form:' + k, f.label, f.icon || 'users']));
  const colls = Object.entries(sc.collections).map(([k, c]) => ['coll:' + k, c.label, c.icon || 'page']);
  const pages = sc.pages.map((p, i) => ['page:' + i, p.label, 'page']);
  const a = ([k, l, i]) => `<a href="#${k}" class="${S.view === k ? 'on' : ''}">${ic(i)}${esc(l)}</a>`;
  $('#app').innerHTML = `<div class="shell"><aside class="side" id="side"><div class="logo">${esc(sc.site)}<small>Administration</small></div>
   <nav>${nav.map(a).join('')}<div class="grp">Comptabilité</div>${[['compta', 'Vue générale', 'cash'], ...CATS.map(([k, l, i]) => ['compta:' + k, l, i])].map(a).join('')}<div class="grp">Rubriques</div>${colls.map(a).join('')}${a(['i18n', 'Traductions', 'page'])}<div class="grp">Contenu des pages</div>${pages.map(a).join('')}<div class="grp">Compte</div>${a(['settings', 'Réglages', 'set'])}</nav>
   <div class="bot">${langBtn()}<a href="${esc(sc.site_url || '../index.html')}" target="_blank">Voir le site ↗</a><a href="#" id="logout"><span>Déconnexion</span> (${esc(S.user)})</a></div></aside>
   <main class="main" id="main"><div class="empty">Chargement…</div></main>
   <nav class="tabbar">${tabs().map(([k, l, i]) => `<a href="#${k}" class="${S.view === k || (k === 'compta' && S.view.startsWith('compta')) ? 'on' : ''}">${ic(i)}<span>${esc(l)}</span></a>`).join('')}<a href="#" id="tbmore">${ic('menu')}<span>Plus</span></a></nav></div>`;
  $('#tbmore').onclick = e => { e.preventDefault(); e.stopPropagation(); $('#side').classList.add('on'); };
  $('#logout').onclick = async e => { e.preventDefault(); await api('logout', {}); S.user = null; render(); };
  const [v, arg] = S.view.split(':');
  (VIEWS[v] || VIEWS.dash)(arg).catch(e => { $('#main').innerHTML = `<div class="err-box">${esc(e.message)}</div>`; });
}
const head = (t, act = '') => `<div class="top"><button class="btn ghost sm burger" aria-label="Menu" data-burger>${ic('menu')}</button><h1>${t}</h1>${act ? `<div class="acts">${act}</div>` : ''}</div>`;
const short = l => String(l).split(/[\s&,]/)[0];
function tabs() {
  const sc = S.schema, t = [['dash', 'Accueil', 'dash']];
  const f = Object.entries(sc.forms)[0]; if (f) t.push(['form:' + f[0], short(f[1].label), f[1].icon || 'users']);
  const c = Object.entries(sc.collections)[0]; if (c) t.push(['coll:' + c[0], short(c[1].label), c[1].icon || 'page']);
  t.push(['compta', 'Caisse', 'cash']);
  return t.slice(0, 4);
}
addEventListener('hashchange', () => { if (/^#setup=/.test(location.hash)) return render(); $$('.drawer').forEach(d => d.close()); S.view = location.hash.slice(1) || 'dash'; render(); });
document.addEventListener('click', e => { if (e.target.closest('[data-burger]')) $('#side').classList.toggle('on'); const s = $('#side'); if (s && s.classList.contains('on') && !s.contains(e.target) && !e.target.closest('.burger')) s.classList.remove('on'); });

function renderSetup(code) {
  $('#app').innerHTML = `<div class="login"><form id="lf"><div class="logo">Créer votre accès</div><p>Choisissez l'identifiant et le mot de passe de l'administration. Ce lien ne fonctionne qu'une seule fois.</p><div id="lerr"></div>
  <label class="f"><span>Identifiant</span><input class="inp" name="user" autocomplete="username" required minlength="3"></label>
  <label class="f" style="margin-top:12px"><span>Mot de passe (10 caractères min.)</span><input class="inp" name="pass" type="password" autocomplete="new-password" required minlength="10"></label>
  <label class="f" style="margin-top:12px"><span>Répéter le mot de passe</span><input class="inp" name="p2" type="password" autocomplete="new-password" required></label>
  <button class="btn" style="width:100%;justify-content:center;margin-top:18px">Créer mon accès</button></form>${langBtn()}</div>`;
  $('#lf').onsubmit = async e => {
    e.preventDefault(); const f = e.target;
    try { if (f.pass.value !== f.p2.value) throw new Error('Les deux mots de passe sont différents'); await api('setup', { code, user: f.user.value, pass: f.pass.value }); history.replaceState(null, '', location.pathname); S.view = 'dash'; await boot(); }
    catch (err) { $('#lerr').innerHTML = `<div class="err-box">${esc(err.message)}</div>`; }
  };
}
const langBtn = () => `<button type="button" class="lang" data-lang>${LG === 'ar' ? 'Français' : 'العربية'}</button>`;
document.addEventListener('click', e => { if (!e.target.closest('[data-lang]')) return; try { localStorage.setItem('ftlg', LG === 'ar' ? 'fr' : 'ar'); } catch (_) {} location.reload(); });
function renderLogin() {
  const sm = location.hash.match(/^#setup=(.{20,})$/); if (sm) return renderSetup(sm[1]);
  $('#app').innerHTML = `<div class="login"><form id="lf"><div class="logo">Administration</div><p>Connectez-vous pour gérer votre site</p><div id="lerr"></div>
  <label class="f"><span>Identifiant</span><input class="inp" name="user" autocomplete="username" required></label>
  <label class="f" style="margin-top:12px"><span>Mot de passe</span><input class="inp" name="pass" type="password" autocomplete="current-password" required></label>
  <button class="btn" style="width:100%;justify-content:center;margin-top:18px">Se connecter</button></form>${langBtn()}</div>`;
  $('#lf').onsubmit = async e => {
    e.preventDefault();
    try { await api('login', { user: e.target.user.value, pass: e.target.pass.value }); await boot(); }
    catch (err) { $('#lerr').innerHTML = `<div class="err-box">${esc(err.message)}</div>`; }
  };
}
function drawer(title, body, actions = '') {
  const d = document.createElement('div');
  d.className = 'drawer';
  d.innerHTML = `<div class="bg"></div><div class="pn"><div class="ph"><h2>${title}</h2>${actions ? `<div class="dacts">${actions}</div>` : ''}<button class="x" data-close aria-label="Fermer">${ic('x')}</button></div><div class="pb${actions ? ' hasacts' : ''}">${body}</div></div>`;
  document.body.appendChild(d); document.body.style.overflow = 'hidden';
  d.close = () => { d.remove(); document.body.style.overflow = ''; };
  $('.bg', d).onclick = d.close; $('[data-close]', d).onclick = d.close;
  return d;
}

// ------------------------------------------------------------------ Champs générés depuis le schéma
async function loadRefs(fields) {
  for (const f of fields) if ((f.type === 'ref' || f.type === 'combo') && !S.refs[f.coll]) S.refs[f.coll] = (await api('items', null, `&c=${f.coll}`)).items;
}
const refLabel = (coll, id) => { const c = S.schema.collections[coll]; const it = (S.refs[coll] || []).find(x => x.id === id); return it ? it[c.title] : id; };
const comboName = (coll, v) => (S.refs[coll] || []).some(x => x.id === v) ? refLabel(coll, v) : /^(rawaat|manazil|makarem|fondok-\d{4})$/.test(v || '') ? '' : v || '';
const sameName = s => String(s || '').trim().replace(/\s+/g, ' ').replace(/^فندق /, '');
function fieldHTML(f, v) {
  const t = f.type || 'text', hint = f.hint ? `<div class="rich-hint">${esc(f.hint)}</div>` : '';
  const lab = `<span>${esc(f.label)}${f.required ? ' *' : ''}</span>`;
  const wide = ['textarea', 'rich', 'list', 'rows', 'images', 'image', 'pdf'].includes(t) ? ' full' : '';
  let inner;
  switch (t) {
    case 'textarea': inner = `<textarea data-in>${esc(v)}</textarea>`; break;
    case 'rich': inner = `<textarea data-in style="min-height:70px">${esc(v)}</textarea><div class="rich-hint">Astuce : *mot* s'affiche en italique de couleur. Un retour à la ligne = une nouvelle ligne.</div>`; break;
    case 'number': inner = `<input class="inp" type="number" step="any" data-in value="${esc(v ?? '')}">`; break;
    case 'date': inner = `<input class="inp" type="date" data-in value="${esc(v)}">`; break;
    case 'datetime': inner = `<input class="inp" type="datetime-local" data-in value="${esc(v)}">`; break;
    case 'bool': return `<label class="f${wide}" data-f="${f.k}"><span class="chk"><input type="checkbox" data-in ${v ? 'checked' : ''}> ${esc(f.label)}</span>${hint}</label>`;
    case 'html': v = String(v || '').replace(/src="(uploads\/)/g, 'src="../$1'); inner = `<div class="rte" data-rte><div class="rte-bar">${RTE.map(([c, l, t]) => `<button type="button" data-cmd="${c}" title="${t}">${l}</button>`).join('')}</div><div class="rte-ed" contenteditable="true">${v || ''}</div></div>`; break;
    case 'link': inner = linkHTML(v); break;
    case 'pdf': inner = `<div class="pdfw" data-pdf="${esc(v || '')}"></div>`; break;
    case 'select': inner = `<select data-in>${f.options.map(o => { const [k, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(k)}" ${String(v) === String(k) ? 'selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`; break;
    case 'ref': inner = `<select data-in><option value="">—</option>${(S.refs[f.coll] || []).map(it => `<option value="${esc(it.id)}" ${v === it.id ? 'selected' : ''}>${esc(it[S.schema.collections[f.coll].title])}</option>`).join('')}</select>`; break;
    case 'combo': inner = `<input class="inp" data-in list="dl-${f.k}" autocomplete="off" value="${esc(comboName(f.coll, v))}"><datalist id="dl-${f.k}">${(S.refs[f.coll] || []).map(it => `<option value="${esc(it[S.schema.collections[f.coll].title])}"></option>`).join('')}</datalist>`; break;
    case 'image': inner = `<div class="imgs" data-img="${esc(v || '')}">${v ? `<div class="im"><img src="${img(v)}" alt=""><button type="button" data-rm>×</button></div>` : ''}<label class="add">${v ? 'Remplacer' : '+ Ajouter<br>une photo'}<input type="file" accept="image/*" hidden></label></div>`; break;
    case 'images': inner = `<div class="imgs" data-imgs='${esc(JSON.stringify(v || []))}'>${(v || []).map((p, i) => `<div class="im"><img src="${img(p)}" alt=""><button type="button" data-rmi="${i}">×</button></div>`).join('')}<label class="add">+ Ajouter<br>des photos<input type="file" accept="image/*" multiple hidden></label></div>`; break;
    case 'list': inner = `<div class="rows" data-list>${(v || []).map(x => `<div class="row" style="grid-template-columns:1fr 30px"><input class="inp" value="${esc(x)}"><button type="button" class="del">×</button></div>`).join('')}</div><button type="button" class="btn ghost sm" data-addl style="margin-top:8px">${ic('plus')}Ajouter</button>`; break;
    case 'rows': {
      const cols = f.fields.map(() => '1fr').join(' ') + ' 30px';
      const cell = (sf, val) => `<label class="ml"><small>${esc(sf.label)}</small>${sf.type === 'textarea' ? `<textarea class="inp" data-sk="${sf.k}" placeholder="${esc(sf.label)}" style="min-height:42px">${esc(val)}</textarea>` : sf.type === 'select' ? `<select class="inp" data-sk="${sf.k}">${sf.options.map(([ok, ol]) => `<option value="${esc(ok)}" ${String(val ?? '') === ok ? 'selected' : ''}>${esc(ol)}</option>`).join('')}</select>` : `<input class="inp" data-sk="${sf.k}" ${sf.type === 'number' ? 'type="number" step="any" inputmode="decimal"' : ''} placeholder="${esc(sf.label)}" value="${esc(val ?? '')}">`}</label>`;
      const row = r => `<div class="row srow" style="--cols:${cols}">${f.fields.map(sf => cell(sf, sf.k === 't' && !r.t && String(r.choix || '').trim() ? 'choix' : r[sf.k])).join('')}<button type="button" class="del">×</button></div>`;
      inner = `<div class="rows" data-rowsf>${(v || []).map(row).join('')}</div><button type="button" class="btn ghost sm" data-addr style="margin-top:8px">${ic('plus')}Ajouter une ligne</button><template>${row({})}</template>`;
      break;
    }
    default: inner = `<input class="inp" type="${t === 'email' ? 'email' : t === 'url' ? 'url' : 'text'}" data-in value="${esc(v)}">`;
  }
  return `<div class="f${wide}" data-f="${f.k}">${lab}${inner}${t !== 'rich' ? hint : ''}</div>`;
}
const RTE = [['h2', 'T1', 'Titre'], ['h3', 'T2', 'Sous-titre'], ['bold', '<b>G</b>', 'Gras'], ['italic', '<i>I</i>', 'Italique'], ['ul', '• Liste', 'Liste à puces'], ['ol', '1. Liste', 'Liste numérotée'], ['quote', '❝', 'Citation'], ['link', '🔗 Lien', 'Lien'], ['img', '🖼 Image', 'Insérer une image'], ['clear', '⌫', 'Effacer la mise en forme']];
function linkOptions() {
  const sc = S.schema, o = (sc.site_pages || []).map(([u, l]) => [u, l]);
  (S.cmsPages || []).forEach(p => o.push(['page.html?p=' + p.slug, 'Page : ' + p.titre]));
  return o;
}
function linkHTML(v) {
  const opts = linkOptions(), known = opts.some(o => o[0] === v);
  return `<div class="lnk" data-link><select>${opts.map(([u, l]) => `<option value="${esc(u)}" ${u === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}<option value="__" ${v && !known ? 'selected' : ''}>Autre lien (adresse web, téléphone…)</option><option value="" ${!v ? 'selected' : ''}>— Aucun lien —</option></select><input class="inp" placeholder="https://… ou tel:0550…" value="${esc(known ? '' : v || '')}" ${v && !known ? '' : 'hidden'} style="margin-top:6px"></div>`;
}
function formHTML(fields, data) { return `<div class="fg">${fields.map(f => fieldHTML(f, (data || {})[f.k] ?? (f.type === 'bool' ? false : ''))).join('')}</div>`; }
function bindForm(box) {
  $$('[data-pdf]', box).forEach(w => {
    const set = p => {
      w.dataset.pdf = p;
      w.innerHTML = (p ? `<a class="btn ghost sm" href="${img(p)}" target="_blank" rel="noopener">${ic('file')}${esc(p.split('/').pop())}</a><button type="button" class="btn ghost sm" data-rmpdf>Retirer</button>` : '<span class="muted small">Aucun PDF</span>')
        + `<label class="btn sm">${p ? 'Remplacer' : '+ Ajouter un PDF'}<input type="file" accept="application/pdf,.pdf" hidden></label>`;
      const rm = $('[data-rmpdf]', w); if (rm) rm.onclick = () => set('');
      $('input[type=file]', w).onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        const fd = new FormData(); fd.append('f', f);
        try { toast('Envoi du PDF…'); set((await api('upload_doc', fd)).path); toast('PDF envoyé'); } catch (err) { toast(err.message, 1); }
      };
    };
    set(w.dataset.pdf);
  });
  $$('[data-img]', box).forEach(w => {
    const set = p => { w.dataset.img = p; w.innerHTML = p ? `<div class="im"><img src="${img(p)}" alt=""><button type="button" data-rm>×</button></div><label class="add">Remplacer<input type="file" accept="image/*" hidden></label>` : `<label class="add">+ Ajouter<br>une photo<input type="file" accept="image/*" hidden></label>`; hook(); };
    const hook = () => {
      const rm = $('[data-rm]', w); if (rm) rm.onclick = () => set('');
      $('input[type=file]', w).onchange = async e => { if (!e.target.files[0]) return; try { set(await upload(e.target.files[0])); toast('Photo envoyée'); } catch (err) { toast(err.message, 1); } };
    };
    hook();
  });
  $$('[data-imgs]', box).forEach(w => {
    const draw = arr => { w.dataset.imgs = JSON.stringify(arr); w.innerHTML = arr.map((p, i) => `<div class="im"><img src="${img(p)}" alt="">${i ? `<button type="button" class="mv" data-first="${i}" title="Mettre en premier">★</button>` : ''}<button type="button" data-rmi="${i}">×</button></div>`).join('') + '<label class="add">+ Ajouter<br>des photos<input type="file" accept="image/*" multiple hidden></label>'; hook(); };
    const hook = () => {
      const arr = JSON.parse(w.dataset.imgs);
      $$('[data-rmi]', w).forEach(b => b.onclick = () => { arr.splice(+b.dataset.rmi, 1); draw(arr); });
      $$('[data-first]', w).forEach(b => b.onclick = () => { const [x] = arr.splice(+b.dataset.first, 1); arr.unshift(x); draw(arr); });
      $('input[type=file]', w).onchange = async e => { for (const f of e.target.files) { try { arr.push(await upload(f)); } catch (err) { toast(err.message, 1); } } draw(arr); };
    };
    hook();
  });
  $$('[data-rte]', box).forEach(w => {
    const ed = $('.rte-ed', w);
    ed.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain')); });
    $$('[data-cmd]', w).forEach(b => b.onmousedown = e => {
      e.preventDefault(); ed.focus();
      const c = b.dataset.cmd;
      if (c === 'h2' || c === 'h3') document.execCommand('formatBlock', false, document.queryCommandValue('formatBlock').toLowerCase() === c ? 'p' : c);
      else if (c === 'quote') document.execCommand('formatBlock', false, 'blockquote');
      else if (c === 'ul') document.execCommand('insertUnorderedList');
      else if (c === 'ol') document.execCommand('insertOrderedList');
      else if (c === 'link') { const u = prompt('Adresse du lien (https://…)'); if (u) document.execCommand('createLink', false, u); }
      else if (c === 'clear') { document.execCommand('removeFormat'); document.execCommand('formatBlock', false, 'p'); }
      else if (c === 'img') {
        const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*';
        const sel = window.getSelection(), rng = sel.rangeCount ? sel.getRangeAt(0) : null;
        fi.onchange = async () => { try { const p = await upload(fi.files[0]); ed.focus(); if (rng) { sel.removeAllRanges(); sel.addRange(rng); } document.execCommand('insertHTML', false, `<img src="../${p}" alt="">`); } catch (err) { toast(err.message, 1); } };
        fi.click();
      } else document.execCommand(c);
    });
  });
  $$('[data-link]', box).forEach(w => { const sel = $('select', w), inp = $('input', w); sel.onchange = () => { inp.hidden = sel.value !== '__'; if (!inp.hidden) inp.focus(); }; });
  const delB = () => $$('.rows .del', box).forEach(b => b.onclick = () => b.parentNode.remove());
  $$('[data-addl]', box).forEach(b => b.onclick = () => { b.previousElementSibling.insertAdjacentHTML('beforeend', '<div class="row" style="grid-template-columns:1fr 30px"><input class="inp"><button type="button" class="del">×</button></div>'); delB(); });
  $$('[data-addr]', box).forEach(b => b.onclick = () => { b.previousElementSibling.appendChild(b.nextElementSibling.content.cloneNode(true)); delB(); });
  delB();
}
function readForm(fields, box) {
  const out = {};
  fields.forEach(f => {
    const w = $(`[data-f="${f.k}"]`, box); if (!w) return;
    const t = f.type || 'text';
    if (t === 'bool') out[f.k] = $('[data-in]', w).checked;
    else if (t === 'combo') { const x = $('[data-in]', w).value.trim(), it = (S.refs[f.coll] || []).find(h => sameName(h[S.schema.collections[f.coll].title]) === sameName(x)); out[f.k] = x && it ? it.id : x; }
    else if (t === 'image') out[f.k] = $('[data-img]', w).dataset.img;
    else if (t === 'pdf') out[f.k] = $('[data-pdf]', w).dataset.pdf;
    else if (t === 'images') out[f.k] = JSON.parse($('[data-imgs]', w).dataset.imgs);
    else if (t === 'list') out[f.k] = $$('[data-list] input', w).map(i => i.value).filter(x => x.trim());
    else if (t === 'rows') out[f.k] = $$('[data-rowsf] .row', w).map(r => Object.fromEntries($$('[data-sk]', r).map(i => [i.dataset.sk, i.value])));
    else if (t === 'html') out[f.k] = $('.rte-ed', w).innerHTML.replace(/src="\.\.\/(uploads\/)/g, 'src="$1');
    else if (t === 'link') { const sel = $('select', w); out[f.k] = sel.value === '__' ? $('input', w).value.trim() : sel.value; }
    else out[f.k] = $('[data-in]', w).value;
  });
  return out;
}

// ------------------------------------------------------------------ Tableau de bord
async function vDash() {
  const s = await api('stats');
  const sc = S.schema;
  for (const F of Object.values(sc.forms)) await loadRefs(F.fields);
  let html = head('Tableau de bord', `<a class="btn ghost" href="${esc(sc.site_url || '../index.html')}" target="_blank">Voir le site ↗</a>`);
  for (const [k, F] of Object.entries(sc.forms)) {
    const st = s.forms[k], lab = Object.fromEntries(F.statuses);
    html += `<div class="grid g4" style="margin-bottom:16px">
      <div class="card kpi o"><small>${esc(F.label)} — total</small><b>${st.total}</b><span>${st.week} ces 7 derniers jours</span></div>
      ${F.statuses.slice(0, 3).map(([sk, sl]) => `<div class="card kpi"><small>${esc(sl)}</small><b>${st.by[sk] || 0}</b><span>${esc(F.label.toLowerCase())}</span></div>`).join('')}</div>
     <div class="grid g3" style="margin-bottom:16px">${(F.stats || []).map(g => {
       const f = F.fields.find(x => x.k === g) || { label: g }, entries = Object.entries(st.groups[g] || {}).slice(0, 6), mx = Math.max(1, ...entries.map(e => e[1]));
       return `<div class="card"><h2>Par ${esc(f.label.toLowerCase())}</h2>${entries.length ? entries.map(([n, c]) => `<div class="hbar"><span title="${esc(n)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(n)}</span><span class="tr"><i style="width:${c / mx * 100}%"></i></span><span class="r small">${c}</span></div>`).join('') : '<p class="muted small">Aucune donnée pour le moment</p>'}</div>`;
     }).join('')}
      <div class="card"><h2>Dernières ${esc(F.label.toLowerCase())}</h2>${st.recent.length ? st.recent.map(r => `<a href="#form:${k}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--line);text-decoration:none;color:inherit"><span><b>${esc((F.title || []).map(t => r.data[t]).join(' '))}</b><div class="muted small">${esc(r.data.objet || '')}<br>${dt(r.created)}</div></span><span class="pill ${r.status}">${esc(lab[r.status] || r.status)}</span></a>`).join('') : '<p class="muted small">Rien pour le moment</p>'}</div>
     </div>`;
  }
  html += `<div class="card"><h2>Contenu du site</h2><div class="chips">${Object.entries(sc.collections).map(([k, c]) => `<a class="btn ghost sm" href="#coll:${k}">${ic(c.icon)}${esc(c.label)} · ${s.colls[k]}</a>`).join('')}${sc.pages.map((p, i) => `<a class="btn ghost sm" href="#page:${i}">${ic('page')}${esc(p.label)}</a>`).join('')}</div></div>`;
  $('#main').innerHTML = html;
}

// ------------------------------------------------------------------ Formulaires reçus (inscriptions, contact…)
const FS = { status: '', q: '' };
async function vForm(k) {
  const F = S.schema.forms[k];
  await loadRefs(F.fields);
  const r = await api('subs', null, `&f=${k}&status=${FS.status}&q=${encodeURIComponent(FS.q)}`);
  const lab = Object.fromEntries(F.statuses), fl = Object.fromEntries(F.fields.map(f => [f.k, f]));
  const val = (d, kk) => d[kk + '_label'] || d[kk] || '';
  const ph = v => /^[+\d][\d\s().-]{5,}$/.test(v) ? `<bdi dir="ltr">${esc(v)}</bdi>` : esc(v);
  $('#main').innerHTML = head(esc(F.label), `<button class="btn ghost" id="csv">${ic('dl')}Exporter (Excel)</button>`) + `
  <div class="tabs scrollx">${[['', 'Toutes'], ...F.statuses].map(([s, l]) => `<button data-st="${s}" class="${FS.status === s ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>
  <div class="bar"><input class="inp" id="fq" placeholder="Rechercher : nom, e-mail, téléphone, n°…" value="${esc(FS.q)}"><span class="muted small">${r.subs.length} résultat(s)</span></div>
  ${r.subs.length ? `<div class="tw"><table class="t m-subs"><thead><tr><th>N°</th><th>Date</th><th>Nom</th>${F.list.map(c => `<th>${esc(fl[c] ? fl[c].label : c)}</th>`).join('')}<th>Statut</th></tr></thead><tbody>
  ${r.subs.map(s => `<tr class="cl" data-id="${s.id}"><td class="c-num"><b>${esc(s.ref)}</b>${s.file_name ? ` <span title="Fichier joint">📎</span>` : ''}</td><td class="small c-x">${dt(s.created)}</td><td class="c-cli">${esc((F.title || []).map(t => s.data[t]).join(' '))}<div class="muted small">${esc(s.data.email || '')}</div><div class="muted small mo">${dt(s.created)}</div></td>${F.list.map(c => `<td class="small c-f" data-l="${esc(fl[c] ? fl[c].label : c)} : ">${ph(val(s.data, c))}</td>`).join('')}<td class="c-st"><span class="pill ${s.status}">${esc(lab[s.status] || s.status)}</span></td></tr>`).join('')}
  </tbody></table></div>` : '<div class="card empty">Aucune entrée pour le moment.</div>'}`;
  $('#csv').onclick = async () => { const res = await fetch(`${API}?a=csv&f=${k}`, { headers: { 'X-WM': '1' }, credentials: 'same-origin' }); const a = document.createElement('a'); a.href = URL.createObjectURL(await res.blob()); a.download = `${k}.csv`; a.click(); };
  $$('[data-st]').forEach(b => b.onclick = () => { FS.status = b.dataset.st; vForm(k); });
  let deb; $('#fq').oninput = e => { clearTimeout(deb); deb = setTimeout(() => { FS.q = e.target.value; vForm(k).then(() => { const q = $('#fq'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }); }, 350); };
  $$('tr.cl').forEach(tr => tr.onclick = () => openSub(k, tr.dataset.id));
}
async function openSub(k, id) {
  const F = S.schema.forms[k];
  const { sub: s } = await run(() => api('sub', null, `&id=${id}`));
  const d = s.data, tel = d.tel || '';
  const wa = tel ? (n => n[0] === '0' ? '213' + n.slice(1) : n)(tel.replace(/\D/g, '').replace(/^00/, '')) : '';
  const dr = drawer(`${esc(F.label.replace(/s$/, ''))} ${esc(s.ref)}`, `
   <div class="card"><h2>${esc((F.title || []).map(t => d[t]).join(' '))}</h2>
    <div class="bar" style="margin:0 0 12px">${tel ? `<a class="btn sm navy" href="tel:${esc(tel)}">${ic('phone')}Appeler</a><a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/${wa}">WhatsApp</a>` : ''}${d.email ? `<a class="btn sm ghost" href="mailto:${esc(d.email)}">E-mail</a>` : ''}${s.file_name ? `<a class="btn sm ghost" href="${API}?a=file&id=${s.id}">${ic('file')}${esc(s.file_name)}</a>` : ''}</div>
    <table class="t"><tbody>${F.fields.filter(f => d[f.k] && !(f.when && Object.keys(f.when).some(w => d[w] !== f.when[w]))).map(f => `<tr><td class="muted" style="width:38%">${esc(f.label)}</td><td><b><bdi${f.k === 'tel' ? ' dir="ltr"' : ''}>${esc(d[f.k + '_label'] || d[f.k])}</bdi></b></td></tr>`).join('')}${(d._extra || []).map(([q, v]) => `<tr><td class="muted" style="width:38%">${esc(q)}</td><td><b>${esc(v)}</b></td></tr>`).join('')}<tr><td class="muted">Reçue le</td><td>${dt(s.created)}</td></tr></tbody></table></div>
   <div class="card"><h2>Suivi</h2><div class="fg"><label class="f"><span>Statut</span><select id="sst">${F.statuses.map(([v, l]) => `<option value="${v}" ${s.status === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
    <label class="f full"><span>Note interne</span><textarea id="snote">${esc(s.note || '')}</textarea></label></div></div>`,
   `<button class="btn red sm" id="sdel">Supprimer</button><button class="btn ghost sm" id="sdos">Enregistrer ce client</button><button class="btn" id="ssave">Enregistrer</button>`);
  $('#ssave', dr).onclick = async () => { await run(() => api('sub_update', { id: s.id, status: $('#sst', dr).value, note: $('#snote', dr).value }), 'Enregistré'); dr.close(); render(); };
  $('#sdos', dr).onclick = async () => { await cxLoad(); const ex = CX.dos.find(z => +z.sub_id === +s.id); dr.close(); openDos(ex || null, subPre(s)); }; // reprend le nom, le téléphone et le service de la demande
  $('#sdel', dr).onclick = async () => { if (!ask('Supprimer définitivement cette entrée ?')) return; await run(() => api('sub_delete', { id: s.id }), 'Supprimé'); dr.close(); render(); };
}

// ------------------------------------------------------------------ Rubriques
async function vColl(k) {
  const C = S.schema.collections[k];
  await loadRefs(C.fields);
  const { items } = await api('items', null, `&c=${k}`);
  $('#main').innerHTML = head(esc(C.label), `<button class="btn" id="add" aria-label="Ajouter">${ic('plus')}<span class="tl">Ajouter</span></button>`) + `
   <p class="hint" style="margin-bottom:12px">Faites glisser ⠿ pour changer l'ordre d'affichage. Cliquez sur une ligne pour la modifier.</p>
   <div class="items" id="its">${items.map(it => `<div class="it ${+it._active ? '' : 'off'}" draggable="true" data-id="${it._id}"><span class="h">⠿</span>${C.image && it[C.image] ? `<img class="thumb" src="${img(it[C.image])}" alt="">` : `<span class="thumb" style="display:grid;place-items:center;background:#f2f4f7;border-radius:6px">${ic(C.icon)}</span>`}
    <span><b>${esc(it[C.title] || '(sans titre)')}</b>${C.subtitle && it[C.subtitle] ? `<div class="muted small">${esc(it[C.subtitle])}${k === 'rihlat' ? ' · ' + minPrice(it) : ''}</div>` : ''}</span>${it.statut === 'complet' ? '<span class="pill cancelled">Complet</span>' : ''}${+it._active ? '' : '<span class="pill">Masqué</span>'}</div>`).join('') || '<div class="card empty">Aucun élément.</div>'}</div>`;
  $('#add').onclick = () => editItem(k, null);
  let drag;
  $$('.it').forEach(el => {
    el.onclick = () => editItem(k, items.find(i => i._id == el.dataset.id));
    el.ondragstart = () => { drag = el; el.classList.add('drag'); };
    el.ondragend = async () => { el.classList.remove('drag'); await run(() => api('items_order', { c: k, ids: $$('.it').map(x => +x.dataset.id) }), 'Ordre enregistré'); };
    el.ondragover = e => { e.preventDefault(); if (!drag || drag === el) return; const r = el.getBoundingClientRect(); el.parentNode.insertBefore(drag, e.clientY > r.top + r.height / 2 ? el.nextSibling : el); };
  });
}
const minPrice = it => { const p = ['p5', 'p4', 'p3', 'p2'].map(x => +it[x]).filter(Boolean); return p.length ? '<bdi>' + Math.min(...p).toLocaleString('fr-FR') + ' DA</bdi>' : '<b class="warn">Aucun prix : non affiché</b>'; };
function editItem(k, it, copy) {
  const C = S.schema.collections[k];
  const d = drawer(copy ? 'Nouvelle copie' : it ? esc(it[C.title] || 'Modifier') : 'Ajouter — ' + esc(C.label), `<div class="card">${formHTML(C.fields, it)}<label class="chk" style="margin-top:14px"><input type="checkbox" id="iact" ${!it || +it._active ? 'checked' : ''}> Visible sur le site</label></div>`,
    `${it && !copy ? '<button class="btn red sm" id="idel">Supprimer</button>' + (C.dup ? '<button class="btn ghost sm" id="idup">Dupliquer</button>' : '') : ''}<button class="btn" id="isave">Enregistrer</button>`);
  bindForm(d);
  $('#isave', d).onclick = async () => { await run(() => api('item_save', { c: k, _id: it && !copy ? it._id : 0, active: $('#iact', d).checked, data: readForm(C.fields, d) }), 'Enregistré'); S.refs[k] = null; d.close(); vColl(k); };
  const du = $('#idup', d); if (du) du.onclick = () => { const v = { ...it, ...readForm(C.fields, d) }; d.close(); editItem(k, v, true); };
  const del = $('#idel', d);
  if (del) del.onclick = async () => { if (!ask('Supprimer définitivement cet élément ?')) return; await run(() => api('item_delete', { c: k, _id: it._id }), 'Supprimé'); S.refs[k] = null; d.close(); vColl(k); };
}

// ------------------------------------------------------------------ Contenu des pages
async function vPage(i) {
  const P = S.schema.pages[+i];
  for (const sec of P.sections) await loadRefs(sec.fields);
  const datas = await Promise.all(P.sections.map(sec => api('section', null, `&k=${sec.k}`)));
  $('#main').innerHTML = head(esc(P.label)) + `<div class="secs">${P.sections.map((sec, n) => `<div class="card" data-sec="${sec.k}"><h2>${esc(sec.label)}</h2>${formHTML(sec.fields, datas[n].data)}<div class="bar" style="margin:14px 0 0;justify-content:flex-end"><button class="btn" data-save>Enregistrer</button></div></div>`).join('')}</div>`;
  bindForm($('#main'));
  $$('[data-sec]').forEach(card => {
    const sec = P.sections.find(s => s.k === card.dataset.sec);
    $('[data-save]', card).onclick = () => run(() => api('section_save', { k: sec.k, data: readForm(sec.fields, card) }), 'Modifications enregistrées');
  });
}

// ------------------------------------------------------------------ Réglages
async function vSettings() {
  $('#main').innerHTML = head('Réglages') + `<div class="grid g2" style="align-items:start">
   <div class="card"><h2>Mon mot de passe</h2><div class="fg"><label class="f"><span>Mot de passe actuel</span><input class="inp" type="password" id="pw0" autocomplete="current-password"></label><label class="f"><span>Nouveau (10 caractères min.)</span><input class="inp" type="password" id="pw1" autocomplete="new-password"></label></div><button class="btn navy sm" id="pwb" style="margin-top:10px">Changer le mot de passe</button></div></div>`;
  $('#pwb').onclick = () => run(() => api('password', { old: $('#pw0').value, new: $('#pw1').value }), 'Mot de passe changé').then(() => { $('#pw0').value = $('#pw1').value = ''; });
}

// ------------------------------------------------------------------ Traductions
const TS = { all: false, q: '', n: 40, rows: [] };
async function vI18n() {
  TS.rows = (await api('i18n')).rows; TS.n = 40; if (!TS.rows.some(r => r.miss)) TS.all = true; drawI18n();
}
function drawI18n() {
  const miss = TS.rows.filter(r => r.miss).length, q = TS.q.trim().toLowerCase();
  const L = TS.rows.filter(r => (TS.all || r.miss) && (!q || (r.ar + ' ' + r.fr + ' ' + r.en).toLowerCase().includes(q))).sort((a, b) => TS.all ? 0 : a.ar.length - b.ar.length);
  $('#main').innerHTML = head('Traductions (français, anglais)') + `<div class="card small" style="margin-bottom:14px"><p>Écrivez vos textes en arabe comme d'habitude. Les nouveaux textes apparaissent ici : ajoutez leur traduction. Sans traduction, ils restent en arabe sur les versions française et anglaise.</p><p class="muted">Dates, prix et durées sont traduits automatiquement.</p></div>
  <div class="tabs"><button data-m="0" class="${TS.all ? '' : 'on'}"><span>À traduire</span> (${miss})</button><button data-m="1" class="${TS.all ? 'on' : ''}"><span>Tous les textes</span> (${TS.rows.length})</button></div>
  <div class="bar"><input class="inp" id="tq" placeholder="Rechercher un texte…" value="${esc(TS.q)}"></div>
  <div class="secs">${L.slice(0, TS.n).map(r => `<div class="card tr1" data-i="${TS.rows.indexOf(r)}"><p class="tar" dir="rtl" lang="ar"></p><div class="fg"><label class="f"><span lang="fr">Français (FR)</span><textarea dir="ltr" data-fr rows="2"></textarea></label><label class="f"><span lang="en">English (EN)</span><textarea dir="ltr" data-en rows="2"></textarea></label></div><div class="bar" style="margin:10px 0 0;justify-content:flex-end"><button class="btn sm" data-ts>Enregistrer</button></div></div>`).join('') || `<div class="card empty">${q ? 'Aucun résultat.' : 'Tout est traduit.'}</div>`}</div>${L.length > TS.n ? '<div class="bar" style="justify-content:center;margin-top:14px"><button class="btn ghost" id="tm">Afficher plus</button></div>' : ''}`;
  $$('.tr1').forEach(c => {
    const r = TS.rows[c.dataset.i]; $('.tar', c).textContent = r.ar; $('[data-fr]', c).value = r.fr; $('[data-en]', c).value = r.en;
    $('[data-ts]', c).onclick = async () => { const fr = $('[data-fr]', c).value.trim(), en = $('[data-en]', c).value.trim(); await run(() => api('i18n_save', { ar: r.ar, fr, en }), 'Traduction enregistrée'); r.fr = fr; r.en = en; r.miss = !fr || !en; if (!TS.all && !r.miss) { TS.rows = (await api('i18n')).rows; drawI18n(); } };
  });
  $$('[data-m]').forEach(b => b.onclick = () => { TS.all = b.dataset.m === '1'; TS.n = 40; drawI18n(); });
  const m = $('#tm'); if (m) m.onclick = () => { TS.n += 40; drawI18n(); };
  let d; $('#tq').oninput = e => { clearTimeout(d); d = setTimeout(() => { TS.q = e.target.value; TS.n = 40; drawI18n(); const x = $('#tq'); x.focus(); x.setSelectionRange(x.value.length, x.value.length); }, 300); };
}

// ------------------------------------------------------------------ Comptabilité
const CX = { tab: 'dos', p: 'mois', de: '', au: '', q: '', due: false, cat: '', dos: [], pay: [], subs: [] };
const MODES = [['especes', 'Espèces'], ['ccp', 'CCP'], ['baridimob', 'BaridiMob'], ['virement', 'Virement'], ['cheque', 'Chèque'], ['autre', 'Autre']];
const ROOMS = [['p5', 'Quintuple'], ['p4', 'Quadruple'], ['p3', 'Triple'], ['p2', 'Double']];
const da = n => `<bdi dir="ltr" class="da">${Number(n).toLocaleString('fr-FR').replace(/\s/g, '\u202f')} DA</bdi>`;
const num = s => { const t = String(s).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[\s\u202f.,]/g, ''); return /^\d+$/.test(t) ? +t : NaN; };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const jr = s => `<bdi dir="ltr">${esc(s.split('-').reverse().join('/'))}</bdi>`;
const CATS = [['omra', 'Omra', 'cal'], ['billet', 'Billetterie', 'plane'], ['voyage', 'Voyages organisés', 'bag'], ['visa', 'Visa', 'file'], ['autre', 'Autres services', 'layers']];
const catName = k => (CATS.find(c => c[0] === k) || CATS[4])[1];
const dayOf = t => iso(new Date(t * 1000));
const k3 = n => n >= 1e6 ? (n / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' M' : n >= 1e3 ? Math.round(n / 1e3) + ' k' : String(n);
/** Catégorie et service d'une demande envoyée depuis le site. */
function subInfo(s) {
  const d = s.data || {}, o = String(d.objet || ''), x = d._extra || [], g = k => (x.find(e => e[0] === k) || [])[1] || '';
  const r = (S.refs.rihlat || []).find(z => z.titre && o.includes(z.titre)), v = (S.refs.visas || []).find(z => z.titre && o.includes(z.titre)), w = o + ' ' + g('الموضوع');
  const cat = r ? 'omra' : v || /تأشير|visa/i.test(w) ? 'visa' : /تذكر|billet|flight/i.test(w) ? 'billet' : /عمرة|omra|umrah/i.test(w) ? 'omra' : /منظم|جولة|سياح|organis/i.test(w) ? 'voyage' : 'autre';
  let label = r ? r.titre : v ? v.nom : o.replace(/^(حجز|أرغب في|أحتاج إلى)\s+/, '');
  if (cat === 'billet' && (g('من') || g('إلى'))) label = [g('من'), g('إلى')].filter(Boolean).join(' - ');
  const tot = String(g('المجموع التقديري')).replace(/\D/g, '');
  return { cat, label, depart: r ? r.id : v ? v.id : '', nb: parseInt(g('البالغون') || g('عدد البالغين') || g('عدد المسافرين') || g('عدد الأشخاص')) || 1, total: tot ? +tot : '' };
}
const subPre = s => ({ ...subInfo(s), nom: s.data.nom === '—' ? '' : s.data.nom, tel: s.data.tel || '', note: s.ref, sub_id: +s.id });
async function cxLoad() {
  for (const c of ['rihlat', 'visas']) if (!S.refs[c]) S.refs[c] = (await api('items', null, '&c=' + c)).items;
  const r = await api('cx_list'); CX.pay = r.pay.map(p => ({ ...p, id: +p.id, dos: +p.dos, montant: +p.montant, annule: +p.annule }));
  CX.dos = r.dos.map(d => { const L = CX.pay.filter(p => p.dos === +d.id), recu = L.reduce((s, p) => s + (p.annule ? 0 : p.montant), 0), total = +d.total, remise = +d.remise || 0; return { ...d, id: +d.id, nb: +d.nb, total, remise, net: total - remise, L, recu, reste: total - remise - recu }; });
  const M = Object.fromEntries(CX.dos.map(d => [d.id, d])); CX.pay.forEach(p => { p.d = M[p.dos] || {}; });
  const done = new Set(CX.dos.map(d => +d.sub_id).filter(Boolean));
  CX.subs = r.subs.map(s => ({ ...s, id: +s.id, i: subInfo(s), jour: dayOf(+s.created), ok: done.has(+s.id) }));
}
function cxRange() {
  const t = new Date(), y = t.getFullYear(), m = t.getMonth();
  return CX.p === 'jour' ? [iso(t), iso(t)] : CX.p === 'mois' ? [iso(new Date(y, m, 1)), iso(new Date(y, m + 1, 0))] : CX.p === 'an' ? [`${y}-01-01`, `${y}-12-31`] : CX.p === 'x' ? [CX.de, CX.au] : ['', ''];
}
const busy = (b, fn) => async () => { if (b.disabled) return; b.disabled = true; try { await fn(); } catch (e) { if (!e.shown) toast(e.message, 1); } finally { b.disabled = false; } }; // pas de double paiement en cas de double clic
async function vCompta(cat) { const c = CATS.some(x => x[0] === cat) ? cat : ''; if (c !== CX.cat) { CX.cat = c; CX.tab = 'dos'; CX.q = ''; CX.due = false; } await cxLoad(); drawCx(); }
const paid = L => L.reduce((s, p) => s + (p.annule ? 0 : p.montant), 0);
function cxChart(P) { // 12 derniers mois
  const n = new Date(), M = [...Array(12)].map((_, i) => { const d = new Date(n.getFullYear(), n.getMonth() - 11 + i, 1), k = iso(d).slice(0, 7); return { l: d.toLocaleDateString(LG === 'ar' ? 'ar-DZ' : 'fr-FR', { month: 'short' }), k, v: Math.max(0, paid(P.filter(p => p.jour.startsWith(k)))) }; }), mx = Math.max(1, ...M.map(m => m.v));
  return `<div class="card"><h2>Encaissements des 12 derniers mois</h2><div class="cbars">${M.map(m => `<div title="${m.k}"><b><bdi dir="ltr">${m.v ? k3(m.v) : ''}</bdi></b><i style="height:${m.v ? Math.max(3, m.v / mx * 110) : 1}px"></i><small>${esc(m.l)}</small></div>`).join('')}</div></div>`;
}
const cxBars = (t, L, f) => { const mx = Math.max(1, ...L.map(x => x[1])); return `<div class="card"><h2>${t}</h2>${L.length ? L.map(([l, v, sub]) => `<div class="sbar"><div><span>${esc(l)}</span><b>${f ? f(v) : v}</b></div><span class="tr"><i style="width:${Math.max(0, v) / mx * 100}%"></i></span>${sub ? `<small class="muted">${sub}</small>` : ''}</div>`).join('') : '<p class="muted small">Aucune donnée pour le moment</p>'}</div>`; };
function drawCx() {
  const cat = CX.cat || '', [de, au] = cxRange(), q = CX.q.trim().toLowerCase(), inP = j => (!de || j >= de) && (!au || j <= au), is = c => !cat || c === cat;
  const DD = CX.dos.filter(d => is(d.cat)), PP = CX.pay.filter(p => is(p.d.cat)), P = PP.filter(p => inP(p.jour)), N = DD.filter(d => inP(d.jour)), D = Object.fromEntries(CX.dos.map(d => [d.id, d]));
  const SS = CX.subs.filter(s => is(s.i.cat) && s.status !== 'cancelled'), todo = SS.filter(s => !s.ok), sp = SS.filter(s => inP(s.jour)), due = DD.filter(d => d.reste > 0), rem = N.filter(d => d.remise > 0);
  const etat = d => d.reste > 0 ? `<b class="warn">${da(d.reste)}</b>` : d.reste < 0 ? `<span class="pill preparing"><span>Trop perçu</span> ${da(-d.reste)}</span>` : '<span class="pill delivered">Soldé</span>';
  const kpi = (l, v, s, o) => `<div class="card kpi${o ? ' o' : ''}"><small>${l}</small><b>${v}</b>${s ? `<span>${s}</span>` : ''}</div>`;
  const add = '<div class="card empty">Aucun dossier. Ajoutez votre premier client.</div>';
  let body = '';
  if (CX.tab === 'dos') {
    const L = DD.filter(d => (!CX.due || d.reste > 0) && (!q || `${d.nom} ${d.tel} ${d.label}`.toLowerCase().includes(q)));
    body = `<div class="bar"><input class="inp" id="cq" placeholder="Rechercher un client…" value="${esc(CX.q)}"><label class="chk small"><input type="checkbox" id="cdue" ${CX.due ? 'checked' : ''}> <span>Reste à payer seulement</span></label></div>`
      + (L.length ? `<div class="tw"><table class="t cx"><thead><tr><th>Date</th><th>Client</th><th>Service</th><th class="num">Prix</th><th class="num">Remise</th><th class="num">Encaissé</th><th class="num">Reste</th></tr></thead><tbody>${L.map(d => `<tr class="cl" data-d="${d.id}"><td class="small">${jr(d.jour)}</td><td><b>${esc(d.nom)}</b><div class="muted small"><bdi dir="ltr">${esc(d.tel)}</bdi></div></td><td class="small">${esc(d.label)} · ${d.nb}${cat ? '' : `<div class="muted"><span>${catName(d.cat)}</span></div>`}</td><td class="num" data-l="Prix">${da(d.total)}</td><td class="num" data-l="Remise">${d.remise ? da(d.remise) : '—'}</td><td class="num" data-l="Encaissé">${da(d.recu)}</td><td class="num" data-l="Reste">${etat(d)}</td></tr>`).join('')}</tbody></table></div>` : DD.length ? '<div class="card empty">Aucun résultat.</div>' : add);
  } else if (CX.tab === 'sub') {
    body = `<p class="hint" style="margin-bottom:12px">Personnes qui ont envoyé une demande depuis le site. Quand le client confirme ou paie, appuyez sur « Enregistrer ce client ».</p>` + (todo.length ? `<div class="tw"><table class="t cx"><thead><tr><th>Date</th><th>Client</th><th>Service</th><th></th></tr></thead><tbody>${todo.map(s => `<tr><td class="small">${jr(s.jour)}</td><td><b>${esc(s.data.nom)}</b><div class="muted small"><bdi dir="ltr">${esc(s.data.tel)}</bdi></div></td><td class="small">${esc(s.i.label)}<div class="muted"><span>${catName(s.i.cat)}</span>${s.i.total ? ' · ' + da(s.i.total) : ''}</div></td><td class="num"><button class="btn ghost sm" data-see="${s.id}">Voir</button> <button class="btn sm" data-sub="${s.id}">Enregistrer ce client</button></td></tr>`).join('')}</tbody></table></div>` : '<div class="card empty">Aucune demande en attente.</div>');
  } else if (CX.tab === 'pay') {
    body = P.length ? `<div class="tw"><table class="t cx"><thead><tr><th>Date</th><th>Client</th><th>Mode</th><th class="num">Montant</th></tr></thead><tbody>${P.map(p => `<tr class="cl${p.annule ? ' ko' : ''}" data-d="${p.dos}"><td class="small">${jr(p.jour)}</td><td><b>${esc(p.d.nom)}</b><div class="muted small">${esc(p.d.label)}</div></td><td class="small" data-l="Mode"><span>${esc((MODES.find(m => m[0] === p.mode) || ['', ''])[1])}</span></td><td class="num" data-l="Montant"><b class="mt${p.montant < 0 ? ' neg' : ''}">${da(p.montant)}</b></td></tr>`).join('')}</tbody></table></div>` : '<div class="card empty">Aucun paiement sur cette période.</div>';
  }
  const G = {}; N.forEach(d => { const k = d.depart || d.label.trim(), g = G[k] ||= [d.label, 0, 0, 0]; g[2] += d.nb; g[3]++; }); P.forEach(p => { if (!p.d.id) return; const k = p.d.depart || p.d.label.trim(), g = G[k] ||= [p.d.label, 0, 0, 0]; if (!p.annule) g[1] += p.montant; });
  const serv = Object.values(G).sort((a, b) => b[1] - a[1] || b[3] - a[3]).slice(0, 8).map(g => [g[0], g[1], `<span>Clients</span>: ${g[3]} · <span>Personnes</span>: ${g[2]}`]);
  const mod = MODES.map(([k, l]) => [l, paid(P.filter(p => p.mode === k))]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const conv = sp.length ? Math.round(sp.filter(s => s.ok).length / sp.length * 100) : 0;
  $('#main').innerHTML = head(cat ? `<span>Comptabilité</span> · <span>${catName(cat)}</span>` : 'Comptabilité', `<button class="btn ghost" id="cxcsv">${ic('dl')}<span class="tl">Exporter (Excel)</span></button><button class="btn" id="cxnew">${ic('plus')}<span class="tl">Nouveau client</span></button>`) + `
  <div class="ccat">${[['', 'Vue générale', 'cash'], ...CATS].map(([k, l, i]) => `<a href="#compta${k ? ':' + k : ''}" class="${cat === k ? 'on' : ''}">${ic(i)}<span>${l}</span></a>`).join('')}</div>
  <div class="tabs">${[['jour', 'Ce jour'], ['mois', 'Ce mois'], ['an', 'Cette année'], ['tout', 'Tout']].map(([k, l]) => `<button data-p="${k}" class="${CX.p === k ? 'on' : ''}">${l}</button>`).join('')}<span class="per"><span>Du</span> <input class="inp" type="date" id="cde" value="${esc(de)}"> <span>Au</span> <input class="inp" type="date" id="cau" value="${esc(au)}"></span></div>
  <div class="grid g3 cxk">${kpi('Encaissé sur la période', da(paid(P)), '', 1)}${kpi('Reste à encaisser', da(due.reduce((s, d) => s + d.reste, 0)), `<span>Dossiers non soldés</span>: ${due.length}`)}${kpi('Remises accordées', da(rem.reduce((s, d) => s + d.remise, 0)), `<span>Clients</span>: ${rem.length}`)}${kpi('Nouveaux clients', N.length, `<span>Personnes</span>: ${N.reduce((s, d) => s + d.nb, 0)}`)}${kpi('Ventes', da(N.reduce((s, d) => s + d.net, 0)), 'prix après remise')}${kpi('Demandes du site', sp.length, `<span>Devenues clients</span>: <bdi dir="ltr">${conv} %</bdi>`)}</div>
  ${cat ? '' : `<div class="grid g3 ccs">${CATS.map(([k, l, i]) => { const v = paid(P.filter(p => p.d.cat === k)), T = paid(P), nn = N.filter(d => d.cat === k).length; return `<a class="card" href="#compta:${k}"><h2>${ic(i)}<span>${l}</span></h2><b>${da(v)}</b><span class="tr"><i style="width:${T > 0 ? Math.max(0, v) / T * 100 : 0}%"></i></span><small class="muted"><span>Nouveaux clients</span>: ${nn} · <span>Reste</span>: ${da(CX.dos.filter(d => d.cat === k && d.reste > 0).reduce((s, d) => s + d.reste, 0))}</small></a>`; }).join('')}</div>`}
  <div class="cst${CX.tab === 'st' ? ' show' : ''}">${cxChart(PP)}${cxBars('Par service', serv, da)}${cxBars('Par mode de paiement', mod, da)}</div>
  <div class="tabs ctabs">${[['dos', 'Clients', DD.length], ['sub', 'Demandes du site', todo.length], ['pay', 'Paiements', P.length]].map(([k, l, n]) => `<button data-t="${k}" class="${CX.tab === k ? 'on' : ''}"><span>${l}</span> (${n})</button>`).join('')}<button data-t="st" class="tst${CX.tab === 'st' ? ' on' : ''}">Statistiques</button></div>${body}`;
  $$('[data-p]').forEach(b => b.onclick = () => { CX.p = b.dataset.p; drawCx(); });
  $$('.tabs [data-t]').forEach(b => b.onclick = () => { CX.tab = b.dataset.t; drawCx(); });
  ['#cde', '#cau'].forEach(i => $(i).onchange = () => { CX.de = $('#cde').value; CX.au = $('#cau').value; CX.p = 'x'; drawCx(); });
  $$('[data-d]').forEach(x => x.onclick = () => D[x.dataset.d] && openDos(D[x.dataset.d]));
  $$('[data-sub]').forEach(x => x.onclick = () => openDos(null, subPre(CX.subs.find(s => s.id === +x.dataset.sub))));
  $$('[data-see]').forEach(x => x.onclick = () => openSub('demandes', x.dataset.see));
  $('#cxnew').onclick = () => openDos(null);
  $('#cxcsv').onclick = async () => { const n = (CX.tab === 'pay' ? 'paiements' : 'clients') + (cat ? '-' + cat : ''), res = await fetch(`${API}?a=cx_csv&t=${CX.tab === 'pay' ? 'pay' : 'dos'}&cat=${cat}&de=${de}&au=${au}`, { headers: { 'X-WM': '1' }, credentials: 'same-origin' }); const a = document.createElement('a'); a.href = URL.createObjectURL(await res.blob()); a.download = n + '.csv'; a.click(); };
  if ($('#cdue')) $('#cdue').onchange = e => { CX.due = e.target.checked; drawCx(); };
  let t; if ($('#cq')) $('#cq').oninput = e => { clearTimeout(t); t = setTimeout(() => { CX.q = e.target.value; drawCx(); const x = $('#cq'); x.focus(); x.setSelectionRange(x.value.length, x.value.length); }, 250); };
}
const payHTML = () => `<div class="fg"><label class="f"><span>Montant (DA)</span><input class="inp" id="pm" inputmode="numeric" autocomplete="off"><small class="eq"></small></label><label class="f"><span>Date</span><input class="inp" id="pj" type="date" value="${iso(new Date())}"></label><label class="f"><span>Mode</span><select id="pmo">${MODES.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></label><label class="f" id="prw"><span>Type</span><select id="pr"><option value="">Encaissement</option><option value="1">Remboursement au client</option></select></label><label class="f full"><span>Note</span><input class="inp" id="pn" maxlength="300"></label></div>`;
const readPay = d => { const m = num($('#pm', d).value); if (!(m > 0)) throw new Error('Indiquez un montant valide'); return { montant: m, jour: $('#pj', d).value, mode: $('#pmo', d).value, remb: !!($('#pr', d) || {}).value, note: $('#pn', d).value }; };
async function openDos(x, pre) {
  if (!CX.dos.length || !S.refs.visas || !S.refs.rihlat) await cxLoad();
  const v = x || pre || { nb: 1, total: '', cat: CX.cat || 'omra', depart: null }, list = c => c === 'omra' ? S.refs.rihlat.map(r => [r.id, r.titre]) : c === 'visa' ? S.refs.visas.map(r => [r.id, r.nom]) : [];
  const d = drawer(x ? esc(x.nom) : 'Nouveau client', `${x ? `<div class="grid g3 cxk"><div class="card kpi"><small>${x.remise ? 'Prix après remise' : 'Prix total'}</small><b>${da(x.net)}</b>${x.remise ? `<span><span>Remise</span>: ${da(x.remise)}</span>` : ''}</div><div class="card kpi o"><small>Encaissé</small><b>${da(x.recu)}</b></div><div class="card kpi"><small>${x.reste < 0 ? 'Trop perçu' : 'Reste'}</small><b${x.reste > 0 ? ' class="warn"' : ''}>${da(Math.abs(x.reste))}</b></div></div>
   <div class="card"><h2>Paiements</h2>${x.L.length ? x.L.map(p => `<div class="py${p.annule ? ' ko' : ''}"><span><b class="mt${p.montant < 0 ? ' neg' : ''}">${da(p.montant)}</b><div class="muted small">${jr(p.jour)} · <span>${esc((MODES.find(m => m[0] === p.mode) || ['', ''])[1])}</span>${p.montant < 0 ? ' · <span>Remboursement au client</span>' : ''}${p.note ? ' · ' + esc(p.note) : ''}</div></span><button class="btn ghost sm" data-an="${p.id}">${p.annule ? 'Rétablir' : 'Annuler'}</button></div>`).join('') : '<p class="muted small">Aucun paiement.</p>'}</div>
   <div class="card"><h2>Ajouter un paiement</h2>${payHTML()}<div class="bar" style="margin:14px 0 0;justify-content:flex-end"><button class="btn" id="padd">Ajouter le paiement</button></div></div>` : ''}
   <div class="card"><h2>Client et service</h2><div class="fg">
    <label class="f"><span>Nom et prénom *</span><input class="inp" id="dn" maxlength="120" value="${esc(v.nom)}"></label><label class="f"><span>Téléphone</span><input class="inp" id="dt" type="tel" maxlength="40" value="${esc(v.tel)}"></label>
    <label class="f"><span>Catégorie</span><select id="dcat">${CATS.map(([k, l]) => `<option value="${k}" ${v.cat === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="f"><span>Date</span><input class="inp" id="dj" type="date" value="${esc(v.jour || iso(new Date()))}"></label>
    <label class="f full" id="ddw"><span>Service choisi</span><select id="dd"></select></label>
    <label class="f full" id="dsw"><span>Nom du service ou destination</span><input class="inp" id="ds" list="dsl" autocomplete="off" maxlength="200" value="${esc(v.depart ? '' : v.label)}"><datalist id="dsl"></datalist></label>
    <label class="f"><span>Nombre de personnes</span><input class="inp" id="db" type="number" min="1" max="500" inputmode="numeric" value="${esc(v.nb || 1)}"></label><label class="f" id="dcw"><span>Chambre (calcule le prix)</span><select id="dc"></select></label></div></div>
   <div class="card"><h2>Prix et remise</h2><div class="fg">
    <label class="f full"><span>Prix total (DA) *</span><input class="inp" id="dp" inputmode="numeric" autocomplete="off" value="${esc(v.total)}"><small class="eq"></small></label>
    <label class="chk full"><input type="checkbox" id="drc" ${v.remise ? 'checked' : ''}> <span>Remise accordée</span></label>
    <label class="f full" id="drw"><span>Montant de la remise (DA)</span><input class="inp" id="dr" inputmode="numeric" autocomplete="off" value="${esc(v.remise || '')}"><small class="eq" id="drq"></small></label>
    <label class="f full"><span>Note interne</span><textarea id="do">${esc(v.note)}</textarea></label></div></div>
   ${x ? '' : `<div class="card"><h2>Montant payé aujourd'hui (facultatif)</h2>${payHTML()}</div>`}<p class="hint">Les montants sont en dinars (DA), pas en centimes.</p>`,
   `${x ? '<button class="btn red sm" id="ddel">Supprimer</button>' : ''}<button class="btn" id="dsave">Enregistrer</button>`);
  if (!x) $('#prw', d).remove(); // un premier versement est toujours un encaissement
  const eq = i => { const n = num(i.value); i.nextElementSibling.innerHTML = n > 0 ? '= ' + da(n) : ''; };
  const net = () => { const t = num($('#dp', d).value), r = num($('#dr', d).value), on = $('#drc', d).checked; $('#drw', d).hidden = !on; $('#drq', d).innerHTML = on && t > 0 && r > 0 ? (r > t ? '<span class="neg">La remise dépasse le prix</span>' : `<bdi dir="ltr">− ${(r / t * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %</bdi> · <span>Prix après remise</span>: ${da(t - r)}`) : ''; };
  $$('#pm,#dp', d).forEach(i => { i.addEventListener('input', () => { eq(i); net(); }); eq(i); }); $('#dr', d).oninput = net; $('#drc', d).onchange = () => { net(); if ($('#drc', d).checked) $('#dr', d).focus(); }; net();
  const cat = () => $('#dcat', d).value, dep = () => cat() === 'omra' ? S.refs.rihlat.find(r => r.id === $('#dd', d).value) : null;
  const rooms = keep => { const r = dep(); $('#dsw', d).hidden = !$('#ddw', d).hidden && !!$('#dd', d).value; $('#dcw', d).hidden = !r; $('#dc', d).innerHTML = '<option value="">—</option>' + ROOMS.filter(([k]) => r && +r[k]).map(([k, l]) => `<option value="${k}" ${keep === k ? 'selected' : ''}>${l}</option>`).join(''); };
  const servs = cur => { // liste des départs ou des visas du site, sinon saisie libre
    const c = cat(), L = list(c), lost = cur && !L.some(o => o[0] === cur); if (cur === null) cur = L[0] ? L[0][0] : '';
    $('#ddw', d).hidden = !L.length && !lost;
    $('#dd', d).innerHTML = (lost ? `<option value="${esc(cur)}" selected>${esc(v.label)}</option>` : '') + L.map(([k, l]) => `<option value="${esc(k)}" ${k === cur ? 'selected' : ''}>${esc(l)}</option>`).join('') + `<option value="" ${cur ? '' : 'selected'}>Autre, à écrire</option>`;
    $('#dsl', d).innerHTML = [...new Set([...(c === 'autre' ? ['حجز فندق', 'قطار الحرمين', 'شريحة هاتف'] : c === 'omra' ? ['عمرة VIP'] : []), ...CX.dos.filter(z => z.cat === c && !z.depart).map(z => z.label)])].map(l => `<option value="${esc(l)}"></option>`).join('');
  };
  const calc = () => { const r = dep(), k = $('#dc', d).value; if (r && k) { $('#dp', d).value = +r[k] * (+$('#db', d).value || 1); eq($('#dp', d)); net(); } };
  servs(v.depart); rooms(v.chambre); $('#dcat', d).onchange = () => { servs(null); rooms(''); }; $('#dd', d).onchange = () => { rooms($('#dc', d).value); calc(); }; $('#dc', d).onchange = calc; $('#db', d).oninput = calc;
  const again = async id => { await cxLoad(); if (S.view.startsWith('compta')) drawCx(); d.close(); if (id) { const n = CX.dos.find(z => z.id === +id); if (n) openDos(n); } };
  const sv = $('#dsave', d); sv.onclick = busy(sv, async () => {
    const sel = $('#ddw', d).hidden ? '' : $('#dd', d).value, opt = list(cat()).find(o => o[0] === sel), t = num($('#dp', d).value), on = $('#drc', d).checked, r = num($('#dr', d).value);
    if (on && !(r > 0)) throw new Error('Indiquez le montant de la remise');
    const o = { id: x ? x.id : 0, cat: cat(), jour: $('#dj', d).value, nom: $('#dn', d).value, tel: $('#dt', d).value, depart: sel, label: opt ? opt[1] : sel ? v.label : $('#ds', d).value, chambre: $('#dc', d).value, nb: $('#db', d).value, total: isNaN(t) ? '' : t, remise: on ? r : 0, note: $('#do', d).value, sub_id: v.sub_id || 0 };
    if ($('#pm', d).value.trim()) o.pay = readPay(d);
    const z = await run(() => api('cx_save', o), 'Enregistré'); await again(x && !o.pay ? 0 : z.id);
  });
  const pa = $('#padd', d); if (pa) pa.onclick = busy(pa, async () => { const p = readPay(d); await run(() => api('cx_pay', { dos: x.id, ...p }), 'Paiement ajouté'); await again(x.id); });
  $$('[data-an]', d).forEach(b => b.onclick = busy(b, async () => { const p = x.L.find(z => z.id === +b.dataset.an); if (!p.annule && !ask('Annuler ce paiement ? Il restera visible, barré, et ne comptera plus.')) return; await run(() => api('cx_annule', { id: p.id, annule: !p.annule }), p.annule ? 'Paiement rétabli' : 'Paiement annulé'); await again(x.id); }));
  const dl = $('#ddel', d); if (dl) dl.onclick = busy(dl, async () => { if (!ask('Supprimer ce dossier ?')) return; await run(() => api('cx_del', { id: x.id }), 'Supprimé'); await again(); });
}

const VIEWS = { compta: vCompta,  i18n: vI18n,  dash: vDash, form: vForm, coll: vColl, page: vPage, settings: vSettings };
async function boot() {
  try { const r = await api('me'); S.user = r.user; S.schema = r.schema; document.title = 'Administration · ' + r.schema.site; }
  catch (e) { S.user = null; }
  render();
}
// Réordonner au doigt (téléphone) : appui sur la poignée ⠿ puis glisser
(() => {
  let row = null;
  document.addEventListener('touchstart', e => {
    const h = e.target.closest('.h'); if (!h) return;
    row = h.closest('.it, .mrow'); if (!row) return;
    e.preventDefault(); row.classList.add('drag');
  }, { passive: false });
  document.addEventListener('touchmove', e => {
    if (!row) return; e.preventDefault();
    const t = e.touches[0], el = document.elementFromPoint(t.clientX, t.clientY);
    const over = el && el.closest('.it, .mrow');
    if (over && over !== row && over.parentNode === row.parentNode) {
      const r = over.getBoundingClientRect();
      over.parentNode.insertBefore(row, t.clientY > r.top + r.height / 2 ? over.nextSibling : over);
    }
  }, { passive: false });
  const end = () => { if (!row) return; const r = row; row = null; r.classList.remove('drag'); if (r.ondragend) r.ondragend(); };
  document.addEventListener('touchend', end); document.addEventListener('touchcancel', end);
})();

S.view = location.hash.slice(1) || 'dash';
boot();
})();

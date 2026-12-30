# Site Fadia Tours + admin : gabarits (wm-api/tpl), textes modifiables, schéma et contenu de départ. Sortie : p5/
import os,re,json,hashlib,shutil,subprocess,glob
from bs4 import BeautifulSoup,NavigableString
S=open('build4.py').read()
S=S[:S.index("# ---------- 404")]
def r(a,b,cnt=None):
    global S
    assert a in S,a[:90]
    S=S.replace(a,b)
r("exec(open('data.py').read())","exec(open('data.py').read())\nrows='%%rows%%'")
r("('omra#ramadan','عمرة رمضان'),('chaaban-31-janvier','عمرة شعبان'),('chawwal-14-mars','عمرة شوال'),","('%%nav_omra%%',''),")
r("('visas','كل التأشيرات'),('visa-omra','تأشيرة العمرة'),('visa-saoudite','السعودية، سياحية'),('visa-armenie','أرمينيا'),('visa-qatar','قطر'),('visa-oman','عمان'),('visa-europe','فرنسا، إسبانيا، إيطاليا')","('visas','كل التأشيرات'),('%%nav_visas%%','')")
r("filt=f'''","filt='%%filter%%'\n_f=f'''")
r("DOC=['جواز","_DOC=['جواز")
S=S.replace("ck(DOC)","'%%docs%%'").replace("{'%%docs%%'}","%%docs%%")
# prix écrits dans les textes
for a,b in [("9 برامج من مطار الجزائر بين 31 جانفي و14 مارس 2027، ابتداء من {n(235000)} للشخص الواحد.","{{nb}} برامج من مطار الجزائر بين 31 جانفي و14 مارس 2027، ابتداء من {{prix_min}} للشخص الواحد."),("إلى 14 مارس 2027، ابتداء من {n(235000)} للشخص الواحد.","إلى 14 مارس 2027، ابتداء من {{prix_min}} للشخص الواحد.")]: r(a,b)
i=S.index("+sec('أسعار فندق روعة الشموخ'");j=S.index("+sec('المدينة أولا أم مكة أولا؟'");S=S[:i]+"+'%%hotel_prices%%'\n"+S[j:]
i=S.index("+sec('مقارنة سريعة'");j=S.index("+sec('أي غرفة تناسبك؟',rooms,'g')",i);S=S[:i]+"+'%%hotels%%'\n"+S[j:]
r("ثلاثة فنادق في برامجنا الحالية. قارن المسافة والسعر، ثم اختر رحلتك.","فنادق برامجنا الحالية. قارن المسافة والسعر، ثم اختر رحلتك.")
r("ثلاثة فنادق في مكة، حسب المسافة والميزانية.","فنادق مكة في برامجنا، حسب المسافة والميزانية.")
r("+sec('متى تريد السفر؟',seas)","+sec('متى تريد السفر؟','%%seasons%%')")
i=S.index("+sec('الفنادق',f'''<div class=\"hg\">");j=S.index(",'g','','فنادق مكة في برامجنا",i);S=S[:i]+"+sec('الفنادق','%%hotel_cards%%'"+S[j:]
r("''.join(sec(a,fq(l),'g' if i%2==0 else '') for i,(a,l) in enumerate(FA))","'%%faq%%'")
i=S.index("vtab='<div");j=S.index("\n",i);S=S[:i]+"vtab='%%visas%%'"+S[j:]
# fiches visa : récupérées comme données
r("def visa(slug,name,lead,img,facts,docs,steps,warn,faq,frmt,extra=''):","VD=[]\ndef visa(slug,name,lead,img,facts,docs,steps,warn,faq,frmt,extra=''):\n    VD.append((slug,name,lead,img,facts,docs,steps,warn,faq));return\n    ")
r("PG['visa-europe']=PG['visa-europe'].replace(","_z='<label>تاريخ السفر<'.replace(")
r("PG={o[0]:det(o) for o in O}","PG={}")
r("<b>المدير العام: عمار مصرانة</b>","المدير العام: عمار مصرانة")
r("form=lambda t,fs,btn='أرسل الطلب عبر واتساب':","form=lambda t,fs,btn='أرسل الطلب عبر واتساب':_form(t,(fs if any(x[0]=='الهاتف' for x in fs) else ([] if any(x[0]=='الاسم واللقب' for x in fs) else [('الاسم واللقب','text')])+fs[:1]*0+fs+[('الهاتف','tel')]) if 0 else ([x for x in fs if x[0]=='الاسم واللقب'] or [('الاسم واللقب','text')])+([x for x in fs if x[0]=='الهاتف'] or [('الهاتف','tel')])+[x for x in fs if x[0] not in('الاسم واللقب','الهاتف')],btn)\n_form=lambda t,fs,btn:")
exec(S)
VT_={a:(b,c,d,e) for a,b,c,d,e in VT}
def page_(b,c):return page(b,c)
PG['_rihla']=page('<main>%%main%%</main>','omra');PG['_visa']=page('<main>%%main%%</main>','visas')
PG['404']=page(f'<main><div class="w"><div class="ph1"><h1>الصفحة غير موجودة</h1><p>ربما تغير الرابط أو انتهى البرنامج.</p><div class="ac"><a class="b" href="omra.html">رحلات العمرة</a><a class="b o" href="./">الرئيسية</a></div></div></div></main>')
CRED='<div class="w"><a class="wmd" dir="ltr" href="https://www.webminds.dz" target="_blank" rel="noopener"><span>Dev by <strong>Webminds</strong></span><i></i><span class="wu">www.webminds.dz</span></a></div></footer>'
co=open('s2/co.js').read()
VV=hashlib.md5((open('s2/co.css').read()+co).encode()).hexdigest()[:8]
CT=[('213671141515','{{c:tel_int}}'),('0671 14 15 15','{{c:tel}}'),('21320071006','{{c:fixe_int}}'),('020 07 10 06','{{c:fixe}}'),('21328406440','{{c:fixe2_int}}'),('028 40 64 40','{{c:fixe2}}'),('966596316288','{{c:saoudie_int}}'),('+966 59 631 6288','{{c:saoudie}}'),('expertomra@gmail.com','{{c:email}}'),('fadia_agence@yahoo.fr','{{c:email2}}'),('36.736012,3.033477','{{c:gps}}'),('15 سعيد حمدين، بئر مراد رايس، الجزائر','{{c:adresse}}، الجزائر'),('15 سعيد حمدين، بئر مراد رايس','{{c:adresse}}'),('34 شارع الأمير عبد القادر','{{c:adresse2}}'),('34+Rue+El+Amir+Abdelkader+Boufarik','{{c:maps2}}')]
KIND={'h1':'Grand titre','h2':'Titre','h3':'Sous-titre','p':'Texte','summary':'Question','th':'Tableau, en-tête','td':'Tableau','dt':'Intitulé','dd':'Valeur','b':'Étape','span':'Ligne de liste'}
NOM={'index':"Page d'accueil",'omra':'Omra, tous les départs','omra-vip':'Omra VIP','hotels':'Page Hôtels','visas':'Visas','services':'Services','billets':"Billets d'avion",'reservation-hotel':"Réservation d'hôtel",'train-haramain':'Train Haramain','sim':'Carte SIM','guide-omra':"Guide de l'Omra",'agence':"L'agence",'contact':'Contact'}
TX={};shutil.rmtree('adm/wm-api/tpl',ignore_errors=True);os.makedirs('raw/t',exist_ok=True)
for f in glob.glob('raw/t/*'):os.remove(f)
for k,v in PG.items():
    v=v.replace('a/co.css"',f'a/co.css?v={VV}"').replace('a/co.js"',f'a/co.js?v={VV}"').replace(WM,'')
    v=re.sub(r'<a href="%%(nav_\w+)%%\.html"[^>]*></a>',r'%%\1%%',v)
    v=v.replace('<meta name="robots" content="noindex,nofollow,noarchive,noimageindex">','<meta name="robots" content="noindex">' if k=='404' else '')
    v=v.replace('<title>Fadia Tours</title>','<title>[[title]]</title><meta name="description" content="[[desc]]">'+('<base href="/">' if k=='404' else '<link rel="canonical" href="[[url]]"><meta property="og:type" content="website"><meta property="og:title" content="[[title]]"><meta property="og:description" content="[[desc]]"><meta property="og:url" content="[[url]]"><meta property="og:image" content="https://fadiatours.com/a/haram.webp">'))
    v=v.replace('</footer>',CRED).replace('<body>','<body data-n="{{c:tel_int}}">')
    v=v.replace('</button></form>','</button><small class="pv fu">نستعمل معلوماتك للرد على طلبك فقط.</small></form>') if k in NOM and 'gf' in v else v
    v=re.sub(r'<(?:input|select)[^>]*data-l="(?:الاسم واللقب|الهاتف)"[^>]*>',lambda m:m[0] if 'required' in m[0] else m[0][:-1]+' required>',v)
    for a,b in CT:v=v.replace(a,b)
    i_=v.index('</header>');j_=v.rindex('</div></div>',0,i_);v=v[:j_]+'%%langs%%'+v[j_:]
    v=v.replace('<span>الجزائر العاصمة وبوفاريك</span>','<span>الجزائر العاصمة وبوفاريك</span>%%langs%%').replace('<div class="w"><a class="wmd"','<div class="w fl">%%langs%%</div><div class="w"><a class="wmd"')
    s=BeautifulSoup(v,'html.parser');L=[];seen={}
    if k in NOM:
        for n_,el in enumerate(s.main.find_all(['img'])):
            if el.get('src','').startswith('a/'):
                h='i'+hashlib.md5(f'{el["src"]}{n_}'.encode()).hexdigest()[:8];L.append((el,{'k':h,'l':'Photo','t':'image','v':el['src']}));el['src']='{{i:'+h+'}}'
        for el in s.main.find_all(list(KIND)):
            if el.find_parent('form') or el.find_parent('label') or el.name=='span' and el.parent.name!='li':continue
            if not el.contents or not all(isinstance(c,NavigableString) for c in el.contents):continue
            t=el.get_text().strip()
            if not t or '%%' in t or '{{' in t or re.fullmatch(r'[\d\s]+',t):continue
            h='t'+hashlib.md5((el.name+t).encode()).hexdigest()[:8]
            if h not in seen:seen[h]=1;L.append((el,{'k':h,'l':KIND[el.name],'t':'textarea' if len(t)>60 else 'text','v':t}))
            el.string='{{t:'+h+'}}'
        order={id(e):i for i,e in enumerate(s.main.find_all(True))}
        TX[k]=[d for e,d in sorted(L,key=lambda x:order[id(x[0])])]
    open(f'raw/t/{k}.html','w').write(str(s))
subprocess.run('npx html-minifier-terser --collapse-whitespace --conservative-collapse --remove-comments --input-dir raw/t --output-dir adm/wm-api/tpl --file-ext html'.split(),check=True)
json.dump(TX,open('adm/wm-api/texts.json','w'),ensure_ascii=False,indent=0)
# ---------- contenu de départ
HI={'روعة الشموخ':'rawaat','منازل أجياد':'manazil','مكارم منى':'makarem'}
PER=dict(zip([o[0] for o in O],['شعبان','أوائل رمضان','أواسط رمضان','أواخر رمضان','أواخر رمضان','شوال','أوائل رمضان','أواخر رمضان','أواخر رمضان']))
INCS={'sh':['تذكرة الخطوط الجوية الجزائرية من مطار الجزائر','الإقامة في مكة بفندق روعة الشموخ'],'mz':['رحلة مباشرة ذهابا وإيابا','الإقامة في المدينة المنورة ومكة المكرمة','إشراف ديني وطبي','مزارات دينية في مكة والمدينة','هدية لكل معتمر'],'mk':['رحلة مباشرة','الإقامة في المدينة المنورة ومكة المكرمة','متابعة دائمة ومرافقة']}
RK={R5:'p5',R4:'p4',R3:'p3',R2:'p2'}
rih=[]
for o in O:
    h,_,pr=o[10][0];x=o[11];d=dict(_slug=o[0],titre=o[1],statut='ouvert',saison=o[2],periode=PER[o[0]],date=o[4],duree=o[5],compagnie=o[6],route={'المدينة / جدة':'mj','جدة / المدينة':'jm','':''}[o[7]],hotel=HI[h],hotel_medine='',nuits_medine=None if x=='sh' else 3,nuits_makka=None if x=='sh' else 11,p5=None,p4=None,p3=None,p2=None,prix_initial=x=='mk',enfants=x=='sh',resume=o[9],image=f'a/{o[8]}.webp',inclus=INCS[x])
    d.update({RK[a]:b for a,b in pr});rih.append(d)
hot=[dict(_slug='rawaat',nom='روعة الشموخ',distance='700 متر من الحرم',adresse='شارع أجياد السد، 700 متر من الحرم',badge='',note_prix='مع الخطوط الجوية الجزائرية من مطار الجزائر. الفندق في شارع أجياد السد، على بعد 700 متر من الحرم. السعر للشخص الواحد حسب الغرفة.',description='شارع أجياد السد، على بعد 700 متر من الحرم. رحلات من شعبان إلى شوال مع الخطوط الجوية الجزائرية، وأربعة أنواع من الغرف. الإطعام اختياري.',image='',photos=[]),
dict(_slug='manazil',nom='منازل أجياد',distance='300 متر من الحرم',adresse='300 متر من الحرم',badge='300 متر من الحرم',note_prix='15 يوما، رحلة مباشرة، 3 ليالٍ في المدينة و11 ليلة في مكة. السعر النهائي للشخص الواحد.',description='الأقرب إلى الحرم في برامجنا: 300 متر. برنامج من 15 يوما مع رحلة مباشرة، 3 ليالٍ في المدينة و11 ليلة في مكة. السعر النهائي يشمل الإشراف الديني والطبي والمزارات.',image='a/h-manazil.webp',photos=[]),
dict(_slug='makarem',nom='مكارم منى',distance='',adresse='مكة المكرمة',badge='سعر اقتصادي',note_prix='أواخر رمضان، 15 يوما، رحلة مباشرة، 3 ليالٍ في المدينة و11 ليلة في مكة.',description='خيار اقتصادي لأواخر رمضان: 15 يوما مع رحلة مباشرة، 3 ليالٍ في المدينة و11 ليلة في مكة، في غرفة خماسية.',image='a/makarem-out.webp',photos=['a/lobby.webp','a/makarem-room.webp'])]
hot[0]['image']='a/mecque.webp'
li=lambda h:[x.strip() for x in re.findall(r'<li><span>(.*?)</span></li>',h)]
stp=lambda h:[dict(titre=a,texte=b) for a,b in re.findall(r'<h3>(.*?)</h3><p>(.*?)</p>',h)]
vis=[]
for slug,name,lead,img,facts,docs,steps,warn,faq in VD:
    a,b,c,d=VT_[slug]
    vis.append(dict(_slug=slug,nom=a,titre=name,intro=lead,image=f'a/{img}.webp',procedure=b,duree=c,passeport=d,prix='',infos=[dict(l=x,v=y) for x,y in facts if x!='السعر'],documents=li(docs) or list(_DOC),etapes=stp(steps),profils=[dict(profil=x,documents='\n'.join(y)) for x,y in prof] if slug=='visa-europe' else [],pays=['فرنسا','إسبانيا','إيطاليا'] if slug=='visa-europe' else [],attention=list(warn),faq=[dict(q=x,r=y) for x,y in faq]))
def md(t):
    for a,b in [('175\u202f000 دج','{enfant_sans_lit}'),('15\u202f000 دج','{enfant_lit}'),('75\u202f000 دج','{bebe}'),('25\u202f000 دج','{repas}')]:t=t.replace(a,b)
    return re.sub(r'<a href="([^"]+)">(.*?)</a>',r'[\2](\1)',t)
fa=[dict(groupe=g,question=q,reponse=md(a)) for g,l in FA for q,a in l]
seed={'content':{'contact':dict(tel='0671 14 15 15',fixe='020 07 10 06',email='expertomra@gmail.com',adresse='15 سعيد حمدين، بئر مراد رايس',gps='36.736012,3.033477',fixe2='028 40 64 40',email2='fadia_agence@yahoo.fr',adresse2='34 شارع الأمير عبد القادر',maps2='34 Rue El Amir Abdelkader Boufarik',saoudie='+966 59 631 6288'),'tarifs':dict(repas=25000,enfant_lit=15000,enfant_sans_lit=175000,bebe=75000),'documents':dict(liste=list(_DOC))},'items':{'rihlat':rih,'hotels':hot,'visas':vis,'faq':fa}}
json.dump(seed,open('adm/wm-api/seed.json','w'),ensure_ascii=False,indent=0)
F=lambda k,l,t='text',**x:dict(k=k,label=l,**({} if t=='text' else {'type':t}),**x)
SE=[['rajab','Rajab'],['chaaban','Chaabane'],['ramadan','Ramadan'],['chawwal','Chawwal'],['printemps','Vacances de printemps'],['ete','Été'],['mouloud','Mouloud'],['hiver',"Vacances d'hiver"]]
JET='Astuce : {prix_min} affiche automatiquement le prix le plus bas, {nb} le nombre de départs.'
schema={'site':'فاديا تورز','site_url':'../','forms':{'demandes':{'label':'Demandes','icon':'users','title':['nom'],'list':['objet','tel'],'stats':['objet'],'statuses':[['new','Nouvelle'],['preparing','En cours'],['confirmed','Confirmée'],['cancelled','Annulée']],'fields':[F('nom','Nom'),F('tel','Téléphone','tel'),F('objet','Objet')]}},
'collections':{'rihlat':{'label':'Départs Omra','icon':'cal','title':'titre','subtitle':'date','image':'image','slug':'omra','dup':True,'fields':[F('titre','Titre',required=True,hint='Ex. عمرة شعبان، 31 جانفي'),F('statut','Statut','select',options=[['ouvert','Ouvert à la réservation'],['complet','Complet']]),F('saison','Saison','select',options=SE),F('periode','Période (texte court)',hint='Ex. أوائل رمضان'),F('date','Date de départ',required=True,hint='Ex. 31 جانفي 2027'),F('duree','Durée',hint='Ex. 16 يوما / 15 ليلة'),F('compagnie','Vol',hint='Ex. الخطوط الجوية الجزائرية'),F('route','Trajet','select',options=[['mj','Médine puis retour de Djeddah'],['jm','Djeddah puis retour de Médine'],['','À préciser']]),F('hotel','Hôtel à La Mecque','combo',coll='hotels',hint="Écrivez n'importe quel hôtel. Pour lui ajouter une photo et une présentation, créez-le avec le même nom dans « Hôtels »."),F('hotel_medine','Hôtel à Médine'),F('nuits_makka','Nuits à La Mecque','number'),F('nuits_medine','Nuits à Médine','number'),F('p5','Prix chambre quintuple (DA)','number',hint="Laissez vide si cette chambre n'est pas proposée."),F('p4','Prix chambre quadruple (DA)','number'),F('p3','Prix chambre triple (DA)','number'),F('p2','Prix chambre double (DA)','number'),F('prix_initial','Prix « à partir de »','bool'),F('enfants','Appliquer les tarifs enfants et repas','bool'),F('resume','Phrase de présentation','textarea'),F('image','Photo','image'),F('inclus','Le prix comprend','list')]},
'hotels':{'label':'Hôtels','icon':'book','title':'nom','subtitle':'distance','image':'image','slug':'fondok','fields':[F('nom',"Nom de l'hôtel",required=True),F('distance','Distance du Haram',hint='Ex. 300 متر من الحرم'),F('adresse','Adresse ou emplacement'),F('badge','Étiquette',hint='Ex. سعر اقتصادي'),F('note_prix','Texte à côté des prix','textarea'),F('description','Présentation','textarea'),F('image','Photo principale','image'),F('photos','Autres photos','images')]},
'visas':{'label':'Fiches visa','icon':'file','title':'nom','subtitle':'duree','image':'image','slug':'visa','url':True,'fields':[F('nom','Nom court (menu)',required=True),F('titre','Titre de la page',required=True),F('intro','Présentation','textarea'),F('procedure','Procédure'),F('duree','Durée de séjour'),F('passeport','Validité du passeport'),F('prix','Prix affiché',hint='Laissez vide pour afficher « اسأل الوكالة ».'),F('image','Photo','image'),F('infos','Informations principales','rows',fields=[F('l','Intitulé'),F('v','Valeur')]),F('documents','Documents demandés','list'),F('profils','Documents selon la situation','rows',fields=[F('profil','Situation'),F('documents','Un document par ligne','textarea')]),F('pays','Pays au choix','list'),F('etapes','Étapes','rows',fields=[F('titre','Titre'),F('texte','Texte','textarea')]),F('attention','Points de vigilance','list'),F('faq','Questions fréquentes','rows',fields=[F('q','Question'),F('r','Réponse','textarea')])]},
'faq':{'label':'Questions fréquentes','icon':'page','title':'question','subtitle':'groupe','fields':[F('question','Question',required=True),F('reponse','Réponse','textarea',required=True),F('groupe','Groupe',hint='Les questions du même groupe sont affichées ensemble.')]}},
'pages':[{'label':'Tarifs enfants et repas','sections':[{'k':'tarifs','label':'Tarifs enfants et repas','fields':[F('repas','Repas à La Mecque, par personne (DA)','number'),F('enfant_lit','Enfant avec lit : réduction sur le prix adulte (DA)','number'),F('enfant_sans_lit','Enfant sans lit, moins de 12 ans (DA)','number'),F('bebe','Bébé, moins de 2 ans (DA)','number')]},{'k':'documents','label':"Documents demandés pour l'Omra",'fields':[F('liste','Documents','list')]}]},
{'label':'Coordonnées','sections':[{'k':'contact','label':'Coordonnées','fields':[F('tel','Téléphone et WhatsApp',hint='Tous les boutons WhatsApp du site utilisent ce numéro.'),F('saoudie','Mobile en Arabie saoudite'),F('adresse','Adresse du siège'),F('fixe','Téléphone du siège'),F('email','E-mail du siège'),F('gps','Position GPS du siège',hint='Ex. 36.736012,3.033477'),F('adresse2','Adresse de Boufarik'),F('fixe2','Téléphone de Boufarik'),F('email2','E-mail de Boufarik'),F('maps2','Adresse de Boufarik pour Google Maps')]}]}]
+[{'label':NOM[k],'page':True,'sections':[{'k':'txt_'+k,'label':'Textes et photos de la page','fields':[F(d['k'],d['l'],d['t'],**({'hint':JET} if '{' in d['v'] else {})) for d in TX[k]]}]} for k in NOM]}
json.dump(schema,open('adm/wm-api/schema.json','w'),ensure_ascii=False,indent=0)
print({k:len(v) for k,v in TX.items()},len(rih),len(hot),len(vis),len(fa))

# ---------- assemblage final : p5/ (maquette finale)
DST='p5';shutil.rmtree(DST,ignore_errors=True);shutil.copytree('adm',DST,ignore=shutil.ignore_patterns('*.sqlite*','sauvegardes'))
os.makedirs('p5/a')
open('t.css','w').write(open('s/base.css').read().replace('#c8964f','#00704a')+open('s2/co.css').read());subprocess.run('npx cleancss -O1 -o p5/a/co.css t.css'.split(),check=True)
g=open('s/g.js').read();open('cj.js','w').write(g[:g.index('// protection')]+co)
subprocess.run('npx javascript-obfuscator cj.js --output p5/a/co.js --string-array true --string-array-encoding base64 --string-array-threshold .8 --identifier-names-generator hexadecimal --self-defending true --compact true'.split(),check=True,stdout=subprocess.DEVNULL)
for f in glob.glob('p/a/*'):
    if not f.endswith(('co.css','co.js')):shutil.copy(f,'p5/a/')
for f in glob.glob('flags/*.svg'):shutil.copy(f,'p5/a/')
open('p5/robots.txt','w').write('User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /wm-api/\nSitemap: https://fadiatours.com/sitemap.xml\n')
h=open('p/.htaccess').read().replace('AddType image/webp .webp','AddType image/webp .webp\nAddType image/svg+xml .svg').replace('webp|png|woff2','webp|png|svg|woff2')
h=h.replace('DirectoryIndex index.html','DirectoryIndex index.html').replace('ErrorDocument 404 /404.html','ErrorDocument 404 /wm-api/page.php?p=404')
a_=h.index('RewriteCond %{REQUEST_FILENAME} !-d');b_=h.index('<IfModule mod_headers.c>')
h=h[:a_]+"""RewriteRule ^(fr|en)$ /$1/ [L,R=301]
RewriteRule ^(fr|en)/(index\\.html)?$ wm-api/page.php?l=$1&p=index [L]
RewriteRule ^(fr|en)/([a-z0-9-]+)(\\.html)?$ wm-api/page.php?l=$1&p=$2 [L]
RewriteRule ^sitemap\\.xml$ wm-api/page.php?p=_sitemap [L]
RewriteRule ^(index\\.html)?$ wm-api/page.php?p=index [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([a-z0-9-]+)\\.html$ wm-api/page.php?p=$1 [L]
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([a-z0-9-]+)/?$ wm-api/page.php?p=$1 [L]
"""+h[b_:]
open('p5/.htaccess','w').write(h)

import subprocess
n=lambda x:f'<bdi>{x:,}'.replace(',','\u202f')+' دج</bdi>'
AH='الخطوط الجوية الجزائرية';R4,R3,R2,RG='غرفة رباعية','غرفة ثلاثية','غرفة ثنائية','غرفة جماعية'
R5='غرفة خماسية';AL='من مطار الجزائر'
def P(a,b,c,d):return [(R5,a),(R4,b),(R3,c),(R2,d)]
SH=('روعة الشموخ','شارع أجياد السد، 700 متر من الحرم')
def sh(i,t,s,d,du,ro,im,re,pr):return (i,t,s,1,d,du,AH,ro,im,re,[(*SH,pr)],'sh')
O=[
sh('chaaban-31-janvier','عمرة شعبان، 31 جانفي','chaaban','31 جانفي 2027','16 يوما / 15 ليلة','المدينة / جدة','haram','عمرة هادئة قبل رمضان، بأقل سعر في البرنامج.',P(235000,245000,265000,299000)),
sh('ramadan-7-fevrier','عمرة أوائل رمضان، 7 فيفري','ramadan','7 فيفري 2027','15 يوما / 14 ليلة','المدينة / جدة','kaaba','استقبل رمضان بين المدينة المنورة ومكة المكرمة.',P(299000,325000,355000,425000)),
sh('ramadan-14-fevrier','عمرة أواسط رمضان، 14 فيفري','ramadan','14 فيفري 2027','16 يوما / 15 ليلة','جدة / المدينة','tawaf','أواسط رمضان، مع الوصول إلى جدة والعودة من المدينة المنورة.',P(299000,325000,355000,425000)),
sh('ramadan-22-fevrier','عمرة أواخر رمضان، 22 فيفري','ramadan','22 فيفري 2027','16 يوما / 15 ليلة','جدة / المدينة','sky','أواخر رمضان، مع الوصول إلى جدة والعودة من المدينة المنورة.',P(399000,435000,495000,625000)),
sh('ramadan-28-fevrier','عمرة أواخر رمضان، 28 فيفري','ramadan','28 فيفري 2027','16 يوما / 15 ليلة','المدينة / جدة','tawaf','أواخر رمضان، مع الوصول إلى المدينة المنورة والعودة من جدة.',P(399000,435000,495000,625000)),
sh('chawwal-14-mars','عمرة شوال، 14 مارس','chawwal','14 مارس 2027','16 يوما / 15 ليلة','المدينة / جدة','haram','عمرة بعد رمضان، بنفس سعر شعبان.',P(235000,245000,265000,299000)),
('manazil-awail','أوائل رمضان، فندق منازل أجياد','ramadan',1,'أوائل رمضان 2027','15 يوما','رحلة مباشرة','المدينة / جدة','h-manazil','إقامة على بعد 300 متر من الحرم: 3 ليالٍ في المدينة و11 ليلة في مكة.',[('منازل أجياد','300 متر من الحرم',[(R4,392000),(R3,439000),(R2,534000)])],'mz'),
('manazil-awakhir','أواخر رمضان، فندق منازل أجياد','ramadan',1,'أواخر رمضان 2027','15 يوما','رحلة مباشرة','المدينة / جدة','h-manazil','أواخر رمضان على بعد 300 متر من الحرم: 3 ليالٍ في المدينة و11 ليلة في مكة.',[('منازل أجياد','300 متر من الحرم',[(R4,529000),(R3,649000),(R2,844000)])],'mz'),
('makarem-awakhir','أواخر رمضان، فندق مكارم منى','ramadan',1,'أواخر رمضان 2027','15 يوما','رحلة مباشرة','','h-makarem','أواخر رمضان بسعر اقتصادي: 3 ليالٍ في المدينة و11 ليلة في مكة.',[('مكارم منى','مكة المكرمة',[(R5,275000)])],'mk'),
]
SN={'chaaban':'شعبان','ramadan':'رمضان','chawwal':'شوال'}
frm=lambda o:min([p for h in o[10] for _,p in h[2]],default=0)
WM='<div class="wmk"></div><div class="veil">Maquette protégée — Webminds</div>'
tel='<bdi dir="ltr">0671 14 15 15</bdi>'
def page(body,home=''):
    return f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive,noimageindex"><title>Fadia Tours</title><link rel="icon" href="a/i.png"><link rel="stylesheet" href="a/co.css"></head><body><div class="top"><div class="w"><a href="tel:+213671141515">{tel}</a><a href="tel:+21320071006"><bdi dir="ltr">020 07 10 06</bdi></a><a href="mailto:expertomra@gmail.com">expertomra@gmail.com</a><span>الجزائر العاصمة وبوفاريك</span></div></div>
<header class="hd"><div class="w"><a class="lg" href="./" aria-label="Fadia Tours"><img src="a/l.webp" alt="">فاديا تورز</a><nav><a href="{home}#asaar">التواريخ والأسعار</a><a href="{home}#rihlat">كل الرحلات</a><a href="{home}#vip">عمرة VIP</a><a href="{home}#taachirat">التأشيرات</a><a href="{home}#khadamat">الخدمات</a><a href="{home}#ittissal">اتصل بنا</a></nav><a class="b" data-wa href="#" target="_blank" rel="noopener">واتساب</a></div></header>{body}
<footer class="ft"><div class="w">فاديا تورز، وكالة السياحة والأسفار. الجزائر العاصمة وبوفاريك.</div></footer><div class="wa"><a class="b" data-wa href="#" target="_blank" rel="noopener">واتساب</a><a class="b" href="tel:+213671141515">اتصل بنا</a></div>{WM}<script src="a/co.js"></script></body></html>'''
bed=lambda k:f'<svg viewBox="0 0 {k*16-3} 20" aria-hidden="true">'+''.join(f'<path d="M{i*16} 0h13v5H{i*16}zM{i*16} 7h13v13H{i*16}z"/>' for i in range(k))+'</svg>'
st=lambda o:'<span class="st">مفتوح للحجز</span>' if o[3] else '<span class="st x">رحلة سابقة</span>'
_I=['رحلة مباشرة ذهابا وإيابا','تأشيرة العمرة','الإقامة في المدينة المنورة ومكة المكرمة','إشراف ديني وطبي','مزارات دينية في مكة والمدينة','هدية لكل معتمر']
INC2=['تأشيرة العمرة','تذكرة الطائرة','الإقامة الفندقية','تنقلات مريحة وآمنة','خدمات إرشادية ومرافقة']
# accueil
def names(o):return [h[0] for h in o[10]]
rows=''.join(f'''<tr data-s="{o[2]}" data-h="{'|'.join(names(o))}" data-a="{o[7]}" data-p="{frm(o)}"><td><a href="{o[0]}.html">{o[1]}</a></td><td data-l="المدة">{o[5]}</td><td data-l="المسار">{o[7] or 'اسأل الوكالة'}</td><td data-l="الفندق في مكة">{names(o)[0]}</td><td data-l="ابتداء من"><b>{n(frm(o))}</b></td><td><a class="m" href="{o[0]}.html">التفاصيل</a></td></tr>''' for o in O)
S6=[o for o in O if o[11]=='sh']
LB=['شعبان','أوائل رمضان','أواسط رمضان','أواخر رمضان','أواخر رمضان','شوال']
mx=''.join(f'''<tr><th scope="row"><a href="{o[0]}.html"><b>{o[4].replace(' 2027','')}</b><span>{l}</span></a></th><td class="in">{o[5]}<br>{o[7]}</td>{''.join(f'<td data-l="{r}"><a href="{o[0]}.html?r={i}">{n(p)}</a></td>' for i,(r,p) in enumerate(o[10][0][2]))}</tr>''' for o,l in zip(S6,LB))
mz=[o for o in O if o[11]=='mz'];mk=[o for o in O if o[11]=='mk'][0]
WQ=lambda t:f'data-wa="السلام عليكم فاديا تورز، {t}" href="#" target="_blank" rel="noopener"'
cards=f'''<article class="of"><img src="a/h-manazil.webp" alt="فندق منازل أجياد" loading="lazy"><div class="c"><span class="st">300 متر من الحرم</span><h3>فندق منازل أجياد</h3><p class="su">15 يوما، رحلة مباشرة، 3 ليالٍ في المدينة و11 ليلة في مكة. السعر النهائي للشخص الواحد.</p><div class="tw"><table class="mt"><thead><tr><th></th><th>رباعية</th><th>ثلاثية</th><th>ثنائية</th></tr></thead><tbody>{''.join(f'<tr><th scope="row">{o[4].replace(" 2027","")}</th>'+''.join(f'<td>{n(p)}</td>' for _,p in o[10][0][2])+'</tr>' for o in mz)}</tbody></table></div><div class="ac"><a class="b" href="{mz[0][0]}.html">أوائل رمضان</a><a class="b" href="{mz[1][0]}.html">أواخر رمضان</a></div></div></article>
<article class="of"><img src="a/h-makarem.webp" alt="فندق مكارم منى" loading="lazy"><div class="c"><span class="st">سعر اقتصادي</span><h3>فندق مكارم منى</h3><p class="su">أواخر رمضان، 15 يوما، رحلة مباشرة، 3 ليالٍ في المدينة و11 ليلة في مكة.</p><p class="bg">ابتداء من <b>{n(275000)}</b> للشخص في غرفة خماسية</p><div class="ac"><a class="b" href="{mk[0]}.html">التفاصيل والحجز</a></div></div></article>'''

(()=>{const d=document,H=d.documentElement,$=(s,c=d)=>c.querySelector(s),A=(s,c=d)=>[...c.querySelectorAll(s)];
// protection
const no=e=>{e.preventDefault();return false};
['contextmenu','dragstart','copy','cut'].forEach(v=>d.addEventListener(v,e=>/INPUT|TEXTAREA/.test(e.target.tagName)?1:no(e)));
d.addEventListener('selectstart',e=>/INPUT|TEXTAREA/.test(e.target.tagName||'')?1:no(e));
const cover=t=>{H.classList.add('hid');clearTimeout(cover.t);if(t)cover.t=setTimeout(()=>H.classList.remove('hid'),t)};
addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;if(k==='f12'||(c&&'supa'.includes(k)&&k.length===1&&!/INPUT|TEXTAREA/.test(d.activeElement.tagName))||(c&&(e.shiftKey||e.altKey)&&'ijcku'.includes(k)&&k.length===1)){no(e)}if(k==='printscreen'||(e.metaKey&&e.shiftKey)){cover(1800);try{navigator.clipboard.writeText('')}catch(_){}}},true);
addEventListener('keyup',e=>{if(e.key==='PrintScreen')cover(1800)});
const fine=matchMedia('(pointer:fine)').matches;
if(fine){addEventListener('blur',()=>setTimeout(()=>{if(!(d.activeElement&&d.activeElement.tagName==='IFRAME'))cover()},0));addEventListener('focus',()=>H.classList.remove('hid'));
setInterval(()=>{const w=outerWidth/innerWidth,h=(outerHeight-95)/innerHeight;H.classList.toggle('lock',outerWidth>0&&(w/h>1.3||h/w>1.42))},900)}
// langue
const store={g(){try{return null}catch(_){return null}},s(v){try{}catch(_){}}};
const subs=[];let L;const setL=l=>{L=l;H.lang=l;H.dir=l==='ar'?'rtl':'ltr';store.s(l);A('option[data-fr],[data-t]').forEach(o=>o.textContent=o.dataset[l]);A('[data-ph-fr]').forEach(o=>o.placeholder=l==='ar'?o.dataset.phAr:o.dataset.phFr);subs.forEach(f=>f())};
A('.lang').forEach(b=>b.addEventListener('click',()=>setL(L==='ar'?'fr':'ar')));
const T=(f,a)=>a;
const PR={d:{f:0,a:'عمرة أوائل رمضان 2027',p:[392e3,439e3,534e3]},n:{f:0,a:'عمرة أواخر رمضان 2027',p:[529e3,649e3,844e3]},m:{f:0,a:'عمرة خارج رمضان',p:null}};
const RM=[[0,'غرفة رباعية'],[0,'غرفة ثلاثية'],[0,'غرفة ثنائية']];
const fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f'),da=n=>fmt(n)+' '+T(0,'دج');
const wa=t=>'https://wa.me/213774641501?text='+encodeURIComponent(t);
const msg=(k,r,n,ex)=>{const p=PR[k];return T(0,'السلام عليكم فاديا تورز، أرغب في حجز: ')+T(p.f,p.a)+' - '+T(RM[r][0],RM[r][1])+' - '+n+' '+T(0,n==1?'شخص':n==2?'شخصان':n<11?'أشخاص':'شخصا')+(p.p?' - '+T(0,'المجموع ')+da(p.p[r]*n):'')+(ex||'')};
const go=u=>open(u,'_blank','noopener');
A('[data-wa]').forEach(a=>{const f=()=>a.href=wa(T(0,'السلام عليكم فاديا تورز، أرغب في الحصول على معلومات.'));subs.push(f)});
// V1 devis
const q=$('#q');if(q){const up=()=>{const p=PR[q.p.value],n=Math.max(1,Math.min(50,+q.n.value||1));$('#tot').textContent=p.p?da(p.p[+q.r.value]*n):T(0,'حسب الطلب')};q.addEventListener('input',up);subs.push(up);q.addEventListener('submit',e=>{e.preventDefault();go(wa(msg(q.p.value,+q.r.value,Math.max(1,Math.min(50,+q.n.value||1)))))});
A('[data-pick]').forEach(b=>b.addEventListener('click',()=>{q.p.value=b.dataset.pick;up();q.scrollIntoView({block:'center'});q.r.focus({preventScroll:true})}))}
const cf=$('#cf');cf&&cf.addEventListener('submit',e=>{e.preventDefault();go(wa(T(0,'السلام عليكم، أنا ')+cf.nom.value+' ('+cf.tel.value+'). '+cf.m.value))});
// V2
const px=$('#px');if(px){let k='d',r=0,n=2,cur=PR.d.p[0],raf;const paint=()=>{const p=PR[k];A('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));A('[data-r]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===r));$('#nn').textContent=n;$('#pt').textContent=T(p.f,p.a);const to=p.p[r],from=cur;cancelAnimationFrame(raf);clearTimeout(paint.t);paint.t=setTimeout(()=>{cancelAnimationFrame(raf);cur=to;$('#pv').textContent=fmt(to)},620);const s=performance.now(),st=t=>{const x=Math.min(1,(t-s)/480),v=Math.round((from+(to-from)*(1-Math.pow(1-x,3)))/1e3)*1e3;cur=v;$('#pv').textContent=fmt(v);if(x<1)raf=requestAnimationFrame(st)};matchMedia('(prefers-reduced-motion:reduce)').matches?($('#pv').textContent=fmt(to),cur=to):raf=requestAnimationFrame(st);$('#tt').textContent=da(to*n);A('.px .im img').forEach(i=>i.hidden=i.dataset.i!==k)};
A('[data-k]').forEach(b=>b.addEventListener('click',()=>{k=b.dataset.k;paint()}));A('[data-r]').forEach(b=>b.addEventListener('click',()=>{r=+b.dataset.r;paint()}));$('#mi').onclick=()=>{n=Math.max(1,n-1);paint()};$('#pl').onclick=()=>{n=Math.min(50,n+1);paint()};$('#bk').onclick=()=>go(wa(msg(k,r,n)));subs.push(paint);
const day=Math.ceil((new Date(2027,1,8)-new Date())/864e5);if(day>0)$('#dn').textContent=day;else $('.cd').remove();
const jr=$('.jr'),sc=A('.sc'),li=A('.rl li'),bar=$('.rl i'),hd=$('.hd');const onS=()=>{hd.classList.toggle('on',scrollY>60);const b=jr.getBoundingClientRect(),t=Math.max(0,Math.min(1,-b.top/(b.height-innerHeight))),i=Math.min(4,Math.floor(t*5));sc.forEach((e,j)=>e.classList.toggle('on',j===i));li.forEach((e,j)=>e.classList.toggle('on',j<=i));bar.style.width=Math.min(80,t*5/4*80)+'%'};addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS()}
setL('ar')})();
/* ============ 1. Faz sabit metinleri ============ */
const F={
 anki:["Anki'yi aç, kartları <b>altın kurala</b> göre gir — sadece tek kelime yazma, <b>bağlam ekle</b>",
   "<b>Ön yüz:</b> Kelime + örnek cümle (o günün gramer yapısıyla birleştir) → <i>architect — She is a successful architect.</i>",
   "<b>Arka yüz:</b> Türkçe anlamı + telaffuz ipucu → <i>mimar (okunuşu: aakitekt)</i>",
   "Günlük yeni kart limitini <b>20</b>'de tut; tekrarları asla biriktirme"],
 tur:["Yeni oluşturduğun destedeki <b>20 kartı</b> bir tur baştan sona çöz",
   "Karşına çıkan her cümlenin <b>tamamını sesli oku</b>"],
 tel:["<b>Bu aşamada sessiz kalmak yasak.</b>",
   "<b>Sözlükten dinle:</b> Cambridge Dictionary veya Google'da kelimeyi yazıp ses butonuna bas",
   "<b>Gölgeleme:</b> sesi duyduğun an durdurmadan, hemen arkasından yüksek sesle <b>en az 3 kez</b> tekrar et"],
 oku:["<b>1. Hızlı tarama (5 dk):</b> sadece göz gezdir, <b>sözlüğe bakma</b>. Amaç ana fikir: kim, nerede, ne hakkında?",
   "<b>2. Dedektif okuması (15 dk):</b> baştan sona dikkatlice oku; bugün öğrendiğin yapıların altını çiz",
   "<b>3. Sorular / özet (10 dk):</b> metnin altındaki soruları çöz ve kontrol et. Soru yoksa 3 cümlelik özet yaz"],
 din:["<b>🎧 1. Tur — Sadece kulaklar (10 dk):</b> altyazı ve transkript <b>kesinlikle kapalı</b>. Konuşanlar kim, neredeler, ne hakkında? %100 anlamazsan panik yapma, normal",
   "<b>📝 2. Tur — Göz + kulak senkronu (8 dk):</b> transkripti açarak aynı anda dinle. Kaçıp giden seslerin hangi kelimeler olduğunu gör (<i>He's an…</i> → \"hiizın\")",
   "<b>⛏️ 3. Tur — Madencilik (12 dk):</b> transkriptten en fazla <b>3–5 kalıp</b> seç ve deftere yaz. Son kez dinlerken <b>gölgeleme</b> yap"],
 kon:["<b>Hazırlık (5 dk):</b> yazdığın metni <b>ezberleme</b>. Sadece ana başlıkları kafanda tut, metni kenara bırak",
   "<b>Kayıt (10 dk):</b> telefonun kamerasını aç, masaya koy, kendine bakarak kaydet. <b>Hata yapsan da durdurma.</b> En az <b>2 çekim</b> yap",
   "<b>Analiz (10 dk):</b> videoyu bir dedektif gibi izle. Duraksadın mı, hangi kelimede takıldın, hangi yapıyı yuttun?"]};

function normM1(d){
 if(d.B) return d;
 return {n:d.n,w:d.w,m:1,d:d.d,t:d.t,ie:d.ie,c:d.c,B:[
  {t:"Gramer ve Cümle Yapısı",m:60,c:0,S:[
   {t:"Konu Mantığını Kavrama",m:15,i:d.b1.l},
   {t:"Kitap & Pratik",m:35,src:"Essential Grammar in Use — Raymond Murphy",i:d.b1.k},
   {t:"Üretim & Çıktı Alma",m:10,hd:"Sadece test çözmek yetmez — bunları deftere kendin yaz:",i:d.b1.u}]},
  {t:"Temel & Akademik Kelime",m:45,c:1,S:[
   {t:"Kelime Seçimi & Anlamlandırma",m:10,tag:"vocab",wc:20,hd:"Bugünün teması: "+d.b2.th,W:d.b2.w},
   {t:"Anki Kartlarını Oluşturma",m:15,i:F.anki},
   {t:"Telaffuz & Sesli Pratik",m:15,i:F.tel.concat(["<b>Özellikle dikkat et:</b>"]).concat(d.b2.p)},
   {t:"Hızlı Gözden Geçirme",m:5,i:F.tur}]},
  {t:"Girdi — Okuma & Dinleme",m:60,c:2,S:[
   {t:"Okuma (Reading) — 3 aşama",m:30,src:d.b3.r.s,i:F.oku.concat(d.b3.r.q)},
   {t:"Dinleme (Listening) — 3 turlu protokol",m:30,src:d.b3.li.s,i:F.din.concat(d.b3.li.q)}]},
  {t:"Çıktı — Yazma & Konuşma",m:45,c:3,S:[
   {t:"Yazma (Writing)",m:20,tag:"write",hd:"📝 "+d.b4.w.h,i:d.b4.w.q},
   {t:"Konuşma & Kayıt (Speaking)",m:25,tag:"speak",hd:"🎥 "+d.b4.s.h,i:F.kon.concat(d.b4.s.q)}]}]};
}
const ALL=DAYS.map(normM1).concat(DAYS2).sort((a,b)=>a.n-b.n);
const DMAP={};ALL.forEach(d=>DMAP[d.n]=d);
const PMAP={};PHASES.forEach(p=>PMAP[p.n]=p);
const WMAP={};WEEKPLAN.forEach(w=>WMAP[w.n]=w);
const flat=d=>d.B.flatMap(b=>b.S);
const spd=d=>flat(d).length;
const BC=["var(--s1)","var(--s2)","var(--s3)","var(--s4)"];
const HEX=["#3987E5","#D95926","#199E70","#C98500"];

/* ============ durum ============ */
const KEY='ielts30v1', CKEY='ielts30cloud', BKEY='ielts30backup';
let state={done:{},ts:{}};
try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);state.done=o.done||{};state.ts=o.ts||{}}}catch(e){}
let cloud={url:'',key:'',code:'',on:false,last:0};
try{const r=localStorage.getItem(CKEY);if(r)cloud=Object.assign(cloud,JSON.parse(r))}catch(e){}
function saveCloud(){try{localStorage.setItem(CKEY,JSON.stringify(cloud))}catch(e){}}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
  if(cloud.on&&cloud.url&&cloud.code)schedulePush()}
function lastBackup(){try{return +(localStorage.getItem(BKEY)||0)}catch(e){return 0}}
function markBackup(){try{localStorage.setItem(BKEY,Date.now())}catch(e){}}
const dArr=n=>state.done[n]||[];
const dCnt=n=>dArr(n).filter(Boolean).length;
const wDays=w=>ALL.filter(d=>d.w===w);
const pWeeks=p=>WEEKPLAN.filter(x=>x.p===p);

const START=new Date(2026,7,19);
function todayIdx(){const t=new Date();t.setHours(0,0,0,0);
  const i=Math.floor((t-START)/864e5)+1;return i<1?0:(i>210?211:i)}
const TD=todayIdx();
const CW=TD===0?1:Math.min(30,Math.ceil(Math.max(TD,1)/7));
const CP=(WMAP[CW]||{p:1}).p;

/* ============ istatistik ============ */
function stats(days){
  let st=0,tot=0,mins=0,totMins=0,full=0,words=0,totWords=0,writ=0,vid=0;
  const pb=[0,0,0,0],pbt=[0,0,0,0];
  days.forEach(d=>{
    const a=dArr(d.n);let idx=0,c=0,tt=0;
    d.B.forEach(b=>b.S.forEach(s=>{
      tot++;tt++;pbt[b.c]++;
      const mm=typeof s.m==='number'?s.m:0;totMins+=mm;
      if(s.tag==='vocab')totWords+=(s.wc!==undefined?s.wc:0);
      if(a[idx]){st++;c++;mins+=mm;pb[b.c]++;
        if(s.tag==='vocab')words+=(s.wc!==undefined?s.wc:0);
        if(s.tag==='write')writ++;if(s.tag==='speak')vid++}
      idx++}));
    if(tt&&c===tt)full++});
  let streak=0;
  for(let i=Math.min(TD,210);i>=1;i--){const d=DMAP[i];if(!d)continue;
    if(dCnt(i)===spd(d))streak++;else if(i<TD)break}
  return {st,tot,mins,totMins,full,words,totWords,writ,vid,pb,pbt,streak,days:days.length}}
function weekPct(w){const ds=wDays(w);if(!ds.length)return 0;
  const t=ds.reduce((a,d)=>a+spd(d),0);
  return t?Math.round(ds.reduce((a,d)=>a+dCnt(d.n),0)/t*100):0}
function phasePct(p){const ws=pWeeks(p).map(x=>weekPct(x.n));
  return ws.length?Math.round(ws.reduce((a,b)=>a+b,0)/ws.length):0}
function ring(){const s=stats(ALL),p=s.tot?Math.round(s.st/s.tot*100):0;
  $('rt').textContent=p+'%';$('rc').setAttribute('stroke-dashoffset',94.2-94.2*p/100)}
const TKEY='ielts30theme';
function applyTheme(t){document.documentElement.setAttribute('data-theme',t);
  const m=document.getElementById('tcolor');if(m)m.setAttribute('content',t==='dark'?'#141824':'#f5f7fa');
  const b=document.getElementById('thm');if(b)b.textContent=t==='dark'?'☀':'☾';
  try{localStorage.setItem(TKEY,t)}catch(e){}}
function toggleTheme(){const c=document.documentElement.getAttribute('data-theme');
  applyTheme(c==='dark'?'light':'dark')}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/<[^>]+>/g,'');
function fmtMin(d){const m=d.B.reduce((a,b)=>a+(typeof b.m==='number'?b.m:0),0);
  if(!m)return '';const h=Math.floor(m/60),r=m%60;return (h?h+' sa ':'')+(r?r+' dk':'')}
function shortStart(d){let m=d.match(/^(\d+)\s*[–-]\s*\d+\s+(\S+)/);if(m)return m[1]+' '+m[2];
  m=d.match(/^(\d+\s+\S+)/);return m?m[1]:d}

/* ============ router (stack) ============ */
let tab='rapor', stack=[], repPhase=Math.min(CP,5);
function nav(v,push){if(push!==false)stack.push(v);render()}
function back(){if(stack.length>1){stack.pop();render()}}
function setTab(t){tab=t;stack=[{v:t}];render();
  document.querySelectorAll('nav div').forEach(d=>d.classList.toggle('on',d.dataset.t===t))}
document.getElementById('nav').addEventListener('click',e=>{
  const d=e.target.closest('[data-t]');if(d)setTab(d.dataset.t)});

const TITLES={bugun:'Bugün',program:'Program',rapor:'Gelişim Raporu',bilgi:'Bilgi'};
function render(){
  const cur=stack[stack.length-1]||{v:tab};
  let out='',ti=TITLES[tab]||'',sb='';
  if(cur.v==='bugun'){const d=DMAP[TD];
    if(d){out=viewDay(TD,true);ti='Gün '+TD;sb=d.d}
    else if(TD===0){out=viewDay(1,true);ti='Gün 1 — yakında';sb=DMAP[1].d+' · program henüz başlamadı'}
    else{out=viewNoDay();ti='Bugün';sb='Program tamamlandı'}}
  else if(cur.v==='program'){out=viewPhases();ti='Program';sb='5 faz · 30 hafta · 210 gün'}
  else if(cur.v==='rapor'){out=viewReport();ti='Gelişim Raporu';sb=stats(ALL).st+' / '+stats(ALL).tot+' aşama'}
  else if(cur.v==='bilgi'){out=viewInfo();ti='Bilgi';sb='Taktik, kurallar, yedekleme'}
  else if(cur.v==='faz'){const p=PMAP[cur.n];out=viewPhase(cur.n);ti=p.n+'. Faz';sb=p.t}
  else if(cur.v==='hafta'){const w=WMAP[cur.n];out=viewWeek(cur.n);ti=cur.n+'. Hafta';sb=w.d}
  else if(cur.v==='gun'){const d=DMAP[cur.n];out=viewDay(cur.n);ti='Gün '+cur.n;sb=d.d}
  else if(cur.v==='taktik'){out=viewTactics();ti='Taktik & Kriz';sb='Sınav anı protokolleri'}
  $('hT').textContent=ti;$('hS').textContent=sb;
  $('bk').classList.toggle('on',stack.length>1);
  $('view').innerHTML=out;window.scrollTo(0,0);ring();
}

/* ============ bugün yoksa ============ */
function viewNoDay(){
  if(TD===0){const d=DMAP[1];
    return `<div class="hero"><div class="lab">Başlangıç</div>
      <h3>Program 19 Ağustos 2026'da başlıyor</h3>
      <div class="dt">İlk gün: ${d.t}</div></div>
      <h2>Hazırlık</h2>
      <div class="lc" onclick="nav({v:'gun',n:1})"><div class="n">Gün 1 · ${d.d}</div>
      <div class="t">${d.t}</div><div class="g">${d.ie}</div></div>`}
  return `<div class="hero"><div class="lab">Tamamlandı</div>
    <h3>30 haftalık program bitti</h3>
    <div class="dt">Sınav günü geçti. Programı gözden geçirmek için Program sekmesini kullan.</div></div>`}

/* ============ fazlar ============ */
function viewPhases(){
  return PHASES.map(p=>{const pp=phasePct(p.n);
    return `<div class="lc ${p.n===CP?'cur':''}" style="--c:${p.c}" onclick="nav({v:'faz',n:${p.n}})">
      <div class="n">${p.n}. Faz · ${p.w[0]}–${p.w[1]}. haftalar</div>
      <div class="t">${p.t}</div><div class="d">${p.d}</div>
      <div class="g">${p.g}</div>
      <div class="f"><span class="tag lv">${p.lv}</span>
        ${p.n===CP?'<span class="tag cur">ŞU AN</span>':''}
        <div class="mini"><i style="width:${pp}%"></i></div><span class="p">${pp}%</span></div></div>`}).join('');
}
function viewPhase(n){
  const p=PMAP[n],ws=pWeeks(n),pp=phasePct(n);
  const secs=[...new Set(ws.map(w=>w.sec).filter(Boolean))];
  let h=`<div class="hero" style="--hc:${p.c}">
    <div class="lab">${p.n}. Faz · ${p.w[0]}–${p.w[1]}. haftalar</div>
    <h3>${p.t}</h3><div class="dt">${p.d}</div>
    <div class="sub" style="margin-top:10px">${p.g}</div>
    <div class="hbar"><i style="width:${pp}%"></i></div>
    <div class="sub"><span class="tag lv">${p.lv}</span> &nbsp;${pp}% tamamlandı</div></div>
   <h2>Günlük blok şablonu</h2><div class="card">`+
   (p.tpl||[]).map((x,i)=>{const [nm,mn]=x.split('·');
     return `<div class="hbr" style="--c:${BC[i]};grid-template-columns:22px 1fr auto">
       <div class="nm"><i></i></div><div style="font-size:13px;font-weight:640">${nm.trim()}</div>
       <div class="pv" style="color:var(--tx3);font-weight:650">${(mn||'').trim()}</div></div>`}).join('')+`</div>`;
  const cards=w=>{const pw=weekPct(w.n);
    return `<div class="lc ${w.n===CW?'cur':''}" style="--c:${p.c}" onclick="nav({v:'hafta',n:${w.n}})">
      <div class="n">${w.n}. Hafta</div><div class="t">${w.t}</div><div class="d">${w.d}</div>
      <div class="g">${w.i}</div>
      <div class="f">${w.n===CW?'<span class="tag cur">ŞU AN</span>':''}
        <div class="mini"><i style="width:${pw}%"></i></div><span class="p">${pw}%</span></div></div>`};
  if(secs.length) secs.forEach(sc=>{h+=`<h2>${sc}</h2>`+ws.filter(w=>w.sec===sc).map(cards).join('')});
  else h+=`<h2>Haftalar</h2>`+ws.map(cards).join('');
  if(p.ms) h+=`<h2>${p.ms.t} — ${p.ms.w}. haftanın sonunda</h2>
    <div class="crit"><b>🎯 Kontrol noktası</b><ul>${p.ms.i.map(x=>'<li>'+x+'</li>').join('')}</ul></div>`;
  return h;
}
function viewWeek(n){
  const w=WMAP[n],p=PMAP[w.p],ds=wDays(n),pw=weekPct(n);
  let h=`<div class="hero" style="--hc:${p.c}">
    <div class="lab">${n}. Hafta · ${w.d}${w.sec?' · '+w.sec:''}</div>
    <h3>${w.t}</h3>
    <div class="hbar"><i style="width:${pw}%"></i></div>
    <div class="sub">${pw}% · ${ds.reduce((a,d)=>a+dCnt(d.n),0)}/${ds.reduce((a,d)=>a+spd(d),0)} aşama</div></div>
   <h2>Bu haftanın kapsamı</h2>
   <div class="lc" style="--c:var(--s1)"><div class="n">Gramer / Strateji</div><div class="g">${w.g}</div></div>
   <div class="lc" style="--c:var(--s2)"><div class="n">Kelime</div><div class="g">${w.k}</div></div>
   <div class="lc" style="--c:var(--s4)"><div class="n">IELTS hedefi</div><div class="g">${w.i}</div></div>
   <h2>7 gün</h2>`;
  h+=ds.map(d=>{const c=dCnt(d.n),t=spd(d);
    return `<div class="lc ${d.n===TD?'cur':''}" style="--c:${d.off?'#66738A':p.c}" onclick="nav({v:'gun',n:${d.n}})">
      <div class="n">Gün ${d.n}</div><div class="t">${d.t}</div><div class="d">${d.d}</div>
      <div class="f">${d.n===TD?'<span class="tag cur">BUGÜN</span>':''}${d.off?'<span class="tag off">OFF</span>':''}
        <div class="mini"><i style="width:${Math.round(c/t*100)}%"></i></div>
        <span class="p">${c}/${t}</span></div></div>`}).join('');
  return h;
}

/* ============ gün ============ */
function li(a){return '<ul class="si">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>'}
function wordTable(ws){return '<div class="wt"><table>'+ws.map((w,i)=>
  `<tr><td class="i">${i+1}</td><td class="e">${w[0]}</td><td class="t">${w[1]}</td>
   <td class="p">${w[2]||''}</td></tr>`).join('')+'</table></div>'}
let openBlk={};
function viewDay(n,isToday){
  const d=DMAP[n],t=spd(d),c=dCnt(n);
  const p=PMAP[(WMAP[d.w]||{p:1}).p];
  if(openBlk[n]===undefined){
    let idx=0,first=-1;
    d.B.forEach((b,bi)=>{b.S.forEach(()=>{if(first<0&&!dArr(n)[idx])first=bi;idx++})});
    openBlk[n]=first<0?0:first;
  }
  let h=`<div class="hero" style="--hc:${p.c}">
    <div class="lab">Gün ${n} · ${d.d} · ${d.w}. hafta</div>
    <h3>${d.t}</h3>
    <div style="margin-top:9px"><span class="ie">🎯 ${d.ie}</span></div>
    <div class="hbar"><i id="dbar" style="width:${Math.round(c/t*100)}%"></i></div>
    <div class="sub" id="dsum">${c}/${t} aşama${d.off?'':' · '+fmtMin(d)}</div></div>`;
  let idx=0;
  d.B.forEach((b,bi)=>{
    const bs=[];let bd=0;
    b.S.forEach(()=>{if(dArr(n)[idx+bs.length])bd++;bs.push(1)});
    const op=openBlk[n]===bi?'open':'';
    h+=`<div class="blk ${op}" id="b${n}_${bi}">
      <div class="bh" style="--c:${BC[b.c]}" onclick="tblk(${n},${bi})">
        <div class="bn">${bi+1}</div>
        <div class="bt">${b.t}</div>
        <div class="bm">${bd}/${b.S.length}${typeof b.m==='number'&&b.m?' · '+b.m+' dk':''}</div>
        <div class="cv">›</div></div>
      <div class="bb">`;
    b.S.forEach(s=>{
      const on=dArr(n)[idx];
      h+=`<div class="st ${on?'dn':''}" id="s${n}_${idx}">
        <div class="sh" onclick="tog(${n},${idx})"><div class="bx">✓</div>
        <div class="lb">${s.t}<em>${typeof s.m==='number'?s.m+' dk':(s.m||'')}</em></div></div>`;
      if(s.src)h+=`<div class="src"><b>Kaynak</b>${s.src}</div>`;
      if(s.hd)h+=`<div class="hd">${s.hd}</div>`;
      if(s.W)h+=wordTable(s.W);
      if(s.i)h+=li(s.i);
      h+=`</div>`;idx++});
    h+=`</div></div>`});
  h+=`<div class="crit"><b>🎯 Günün Başarı Kriteri</b><ul>${d.c.map(x=>'<li>'+x+'</li>').join('')}</ul></div>`;
  h+=`<div class="nav2">
    <button ${DMAP[n-1]?'':'disabled'} onclick="nav({v:'gun',n:${n-1}})">← Gün ${n-1}</button>
    <button ${DMAP[n+1]?'':'disabled'} onclick="nav({v:'gun',n:${n+1}})">Gün ${n+1} →</button></div>`;
  if(isToday) h+=`<div class="nav2"><button class="pri" onclick="nav({v:'hafta',n:${d.w}})">${d.w}. Haftayı gör</button></div>`;
  return h;
}
function tblk(n,bi){openBlk[n]=(openBlk[n]===bi?-1:bi);
  document.querySelectorAll('.blk').forEach((e,i)=>e.classList.toggle('open',i===openBlk[n]))}
function tog(n,i){
  if(!state.done[n])state.done[n]=[];
  state.done[n][i]=!state.done[n][i];
  state.ts[n]=Date.now();persist();
  const el=$('s'+n+'_'+i);if(el)el.classList.toggle('dn',!!state.done[n][i]);
  const d=DMAP[n],t=spd(d),c=dCnt(n);
  const bar=$('dbar');if(bar)bar.style.width=Math.round(c/t*100)+'%';
  const sm=$('dsum');if(sm)sm.innerHTML=`${c}/${t} aşama${d.off?'':' · '+fmtMin(d)}`;
  // blok sayacı
  let idx=0;d.B.forEach((b,bi)=>{let bd=0;
    b.S.forEach(()=>{if(dArr(n)[idx])bd++;idx++});
    const bh=document.querySelector('#b'+n+'_'+bi+' .bm');
    if(bh)bh.textContent=bd+'/'+b.S.length+(typeof b.m==='number'&&b.m?' · '+b.m+' dk':'')});
  ring();
}

/* ============ bulut senkron ============ */
let pushT=null, syncMsg='';
const hdr=()=>({'apikey':cloud.key,'Authorization':'Bearer '+cloud.key,'Content-Type':'application/json'});
const TBL='ielts_progress';
function schedulePush(){clearTimeout(pushT);pushT=setTimeout(()=>pushCloud(true),2500)}
function newCode(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';
  const r=crypto.getRandomValues(new Uint8Array(16));
  for(let i=0;i<16;i++)s+=a[r[i]%a.length];
  return s.match(/.{1,4}/g).join('-')}
function setSync(m,ok){syncMsg=m;const e=$('syncMsg');
  if(e){e.textContent=m;e.style.color=ok===false?'var(--red)':(ok?'var(--green)':'var(--tx3)')}}
async function apiErr(r){
  let t='';try{t=await r.text()}catch(e){}
  let m='';try{const j=JSON.parse(t);m=j.message||j.msg||j.error_description||j.error||t}catch(e){m=t}
  m=(m||'').slice(0,160);
  if(r.status===404&&/relation|does not exist|Not Found/i.test(m||''))
    return 'Tablo bulunamadı — SQL adımını çalıştırmadın (404)';
  if(r.status===401||r.status===403)
    return 'Anahtar reddedildi veya RLS izni yok ('+r.status+') · '+m;
  if(r.status===404) return 'Adres bulunamadı (404) — Project URL yanlış olabilir · '+m;
  if(r.status===400) return 'İstek hatalı (400) · '+m;
  return 'HTTP '+r.status+(m?' · '+m:'');
}
function netErr(e){
  const m=String(e&&e.message||e);
  if(/Failed to fetch|NetworkError|Load failed/i.test(m))
    return 'Sunucuya ulaşılamadı — URL yanlış veya internet yok';
  return m;
}
async function pushCloud(silent){
  if(!cloud.url||!cloud.key||!cloud.code)return;
  try{
    const r=await fetch(cloud.url.replace(/\/$/,'')+'/rest/v1/'+TBL+'?on_conflict=id',
      {method:'POST',headers:Object.assign(hdr(),{'Prefer':'resolution=merge-duplicates,return=minimal'}),
       body:JSON.stringify({id:cloud.code,data:{done:state.done,ts:state.ts},updated_at:new Date().toISOString()})});
    if(!r.ok)throw new Error(await apiErr(r));
    cloud.last=Date.now();saveCloud();
    const t=new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
    setSync((silent?'Senkron: ':'Gönderildi · ')+t,true);
  }catch(e){setSync('Gönderilemedi: '+netErr(e),false)}
}
function mergeRemote(rd){
  let ch=0;const rts=rd.ts||{},rdone=rd.done||{};
  Object.keys(rdone).forEach(k=>{
    const lt=state.ts[k]||0, rt=rts[k]||0;
    if(rt>lt){state.done[k]=rdone[k];state.ts[k]=rt;ch++}
  });
  return ch;
}
async function pullCloud(silent){
  if(!cloud.url||!cloud.key||!cloud.code)return 0;
  try{
    const r=await fetch(cloud.url.replace(/\/$/,'')+'/rest/v1/'+TBL+'?id=eq.'+encodeURIComponent(cloud.code)+'&select=data',
      {headers:hdr()});
    if(!r.ok)throw new Error(await apiErr(r));
    const j=await r.json();
    if(!j.length){if(!silent)setSync('Bulutta bu koda ait kayıt yok — ilk gönderim yapılacak',null);return 0}
    const ch=mergeRemote(j[0].data||{});
    if(ch){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
      setSync(ch+' gün buluttan güncellendi',true);render()}
    else if(!silent)setSync('Zaten güncel',true);
    cloud.last=Date.now();saveCloud();
    return ch;
  }catch(e){setSync('Okunamadı: '+netErr(e),false);return 0}
}
async function syncNow(){setSync('Senkronlanıyor…',null);await pullCloud(true);await pushCloud(false)}
async function testConn(){
  const url=($('cu')?$('cu').value:cloud.url).trim().replace(/\/$/,'');
  const key=($('ck')?$('ck').value:cloud.key).trim();
  const out=$('diag'); const line=(t,ok)=>{out.innerHTML+=
    `<div class="dg ${ok===true?'ok':ok===false?'no':''}">${ok===true?'✓':ok===false?'✕':'…'} ${t}</div>`};
  out.innerHTML='';
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)){
    line('Project URL biçimi: <b>https://xxxx.supabase.co</b> olmalı',false);return}
  line('URL biçimi doğru',true);
  if(key.length<20){line('anon key çok kısa — yanlış alanı kopyalamış olabilirsin',false);return}
  line('Anahtar girildi ('+key.length+' karakter)',true);
  try{
    const r=await fetch(url+'/rest/v1/'+TBL+'?select=id&limit=1',
      {headers:{'apikey':key,'Authorization':'Bearer '+key}});
    if(r.ok){line('Tablo okunabiliyor',true)}
    else{line(await apiErr(r),false);return}
  }catch(e){line(netErr(e),false);return}
  try{
    const r=await fetch(url+'/rest/v1/'+TBL+'?on_conflict=id',
      {method:'POST',headers:{'apikey':key,'Authorization':'Bearer '+key,
        'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'},
       body:JSON.stringify({id:'__test__',data:{},updated_at:new Date().toISOString()})});
    if(r.ok)line('Yazma izni var — her şey hazır',true);
    else line(await apiErr(r),false);
  }catch(e){line(netErr(e),false)}
}
function cloudSave(){
  cloud.url=$('cu').value.trim();cloud.key=$('ck').value.trim();
  cloud.code=($('cc').value.trim()||newCode()).toUpperCase();
  cloud.on=true;saveCloud();render();setTimeout(syncNow,200);
}
function cloudOff(){cloud.on=false;saveCloud();render()}
function copyCode(){navigator.clipboard&&navigator.clipboard.writeText(cloud.code);setSync('Kod kopyalandı',true)}

/* ============ rapor ============ */
function viewReport(){
  const s=stats(ALL),pct=Math.round(s.st/s.tot*100);
  const ph=PMAP[repPhase],pws=pWeeks(repPhase);
  const cd=DMAP[TD];
  const nx=(cd&&dCnt(TD)<spd(cd))?cd:(ALL.find(d=>dCnt(d.n)<spd(d))||null);
  const kpi=[['Tam gün',s.full,'210 günün'],['Çalışma',(s.mins/60).toFixed(0)+' s','hedef '+Math.round(s.totMins/60)],
    ['Kelime',s.words,'hedef '+s.totWords],['Metin',s.writ,'yazı'],['Kayıt',s.vid,'ses/video'],
    ['Seri',s.streak,'gün']]
    .map(k=>`<div class="kpi"><div class="k">${k[0]}</div><div class="v">${k[1]}</div><div class="s">${k[2]}</div></div>`).join('');
  let h='';
  const days=(Date.now()-lastBackup())/864e5;
  if(!cloud.on&&s.st>0&&(lastBackup()===0?s.st>40:days>30))
    h+=`<div class="warn" onclick="setTab('bilgi')">⚠ ${lastBackup()===0?'Hiç yedek almadın':Math.round(days)+' gündür yedek almadın'} —
      <b>Bilgi</b> sekmesinden bulut senkronu aç veya yedek al.</div>`;
  h+=`<div class="hero"><div class="lab">Genel ilerleme</div>
    <div class="fig">${pct}<small>%</small></div>
    <div class="dt">${s.st} / ${s.tot} aşama · ${CW}. hafta · ${CP}. faz</div>
    <div class="hbar"><i style="width:${pct}%"></i></div></div>
    <div class="kpis">${kpi}</div>`;
  if(nx) h+=`<h2>${nx.n===TD?'Bugün yapılacak':'Sıradaki adım'}</h2>
    <div class="lc cur" style="--c:var(--s1)" onclick="nav({v:'gun',n:${nx.n}})">
      <div class="n">Gün ${nx.n} · ${nx.d}</div><div class="t">${nx.t}</div>
      <div class="f"><div class="mini"><i style="width:${Math.round(dCnt(nx.n)/spd(nx)*100)}%"></i></div>
      <span class="p">${dCnt(nx.n)}/${spd(nx)}</span></div></div>`;
  h+=`<h2>Faz grafikleri</h2><div class="chips">`+
    PHASES.map(p=>`<div class="chip ${p.n===repPhase?'on':''}" onclick="repPhase=${p.n};render()">${p.n}. Faz</div>`).join('')+`</div>`;
  // haftalık yatay bar
  h+=`<div class="chart"><div class="ch">Haftalık tamamlanma</div>
    <div class="csub">${ph.n}. Faz · ${ph.t}</div>`+
    pws.map(x=>{const v=weekPct(x.n);
      return `<div class="hbr" style="--c:${ph.c}" onclick="nav({v:'hafta',n:${x.n}})">
        <div class="nm"><i></i>H${x.n}</div><div class="tr"><i style="width:${v}%"></i></div>
        <div class="pv">${v}%</div></div>`}).join('')+`</div>`;
  // blok
  const pd=ALL.filter(d=>(WMAP[d.w]||{}).p===repPhase),ps=stats(pd);
  const bn=ph.bn||[];
  h+=`<div class="chart"><div class="ch">Blok bazlı tamamlanma</div>
    <div class="csub">Hangi bloğu aksatıyorsun?</div>`+
    [0,1,2,3].map(i=>{const v=ps.pbt[i]?Math.round(ps.pb[i]/ps.pbt[i]*100):0;
      return `<div class="hbr" style="--c:${BC[i]}"><div class="nm"><i></i>${bn[i]||('B'+(i+1))}</div>
        <div class="tr"><i style="width:${v}%"></i></div><div class="pv">${v}%</div></div>`}).join('')+`</div>`;
  // ısı haritası
  const q=(c,t)=>{if(!c)return 'var(--q0)';const r=c/t;
    return r<.35?'var(--q1)':r<.7?'var(--q2)':r<1?'var(--q3)':'var(--q4)'};
  h+=`<div class="chart"><div class="ch">${pd.length} günlük aktivite</div>
    <div class="csub">Koyu = az, açık = tam gün. Sarı çerçeve bugün.</div>
    <div class="hm"><div></div>`+
    ['Çar','Per','Cum','Cmt','Paz','Pzt','Sal'].map(x=>`<div class="cl">${x}</div>`).join('');
  pws.forEach(x=>{h+=`<div class="rl">${x.n}</div>`;
    wDays(x.n).forEach(d=>{const c=dCnt(d.n),t=spd(d);
      h+=`<div class="cell ${c?'':'e'} ${d.n===TD?'today':''}" style="background:${q(c,t)}"
        onclick="nav({v:'gun',n:${d.n}})">${c||''}</div>`})});
  h+=`</div><div class="hmleg">Az <i style="background:var(--q0)"></i><i style="background:var(--q1)"></i>
    <i style="background:var(--q2)"></i><i style="background:var(--q3)"></i><i style="background:var(--q4)"></i> Çok</div></div>`;
  return h;
}

/* ============ bilgi ============ */
function viewInfo(){
  return `  <h2>Bulut senkron</h2>
  <div class="card">
   ${cloud.on?`
     <div class="synced"><b>Açık</b><span id="syncMsg">${syncMsg||(cloud.last?'Son senkron: '+new Date(cloud.last).toLocaleString('tr-TR'):'Henüz senkronlanmadı')}</span></div>
     <div class="codebox"><div><div class="cl2">Senkron kodu</div><b>${cloud.code}</b></div>
       <button class="mini-btn" onclick="copyCode()">Kopyala</button></div>
     <div class="csub" style="margin:10px 0 0">Başka bir cihazda aynı kodu girersen ilerlemen oraya da gelir.</div>
     <button class="btn pri" onclick="syncNow()">Şimdi senkronla</button>
     <button class="btn" onclick="testConn()">Bağlantıyı test et</button>
     <div id="diag" class="diag"></div>
     <button class="btn" onclick="cloudOff()">Senkronu kapat</button>
   `:`
     <div class="csub" style="margin:0 0 12px">İlerlemen ücretsiz bir Supabase projesinde saklanır.
     Telefon değişse, Safari verileri silinse bile kaybolmaz. Kurulum adımları KURULUM.md'de.</div>
     <div class="fld"><label>Supabase Project URL</label>
       <input id="cu" placeholder="https://xxxx.supabase.co" value="${cloud.url}"></div>
     <div class="fld"><label>anon public key</label>
       <input id="ck" placeholder="eyJhbGciOi..." value="${cloud.key}"></div>
     <div class="fld"><label>Senkron kodu <span>(boş bırakırsan üretilir)</span></label>
       <input id="cc" placeholder="Yeni kod üret" value="${cloud.code}"></div>
     <button class="btn pri" onclick="cloudSave()">Bağlan ve senkronla</button>
     <button class="btn" onclick="testConn()">Bağlantıyı test et</button>
     <div id="diag" class="diag"></div>
     <div id="syncMsg" class="csub" style="margin:9px 0 0;text-align:center">${syncMsg}</div>
   `}
  </div>

  <h2>Günlük hatırlatma</h2>
  <div class="card">
   <div class="csub" style="margin:0 0 10px">iPhone'da web uygulamaları kendi başına bildirim
   zamanlayamaz. En sağlam yol <b>Kısayollar</b> uygulamasının otomasyonu — 5 adım, sunucu gerekmez:</div>
   <ol class="rules">
    <li><b>Kısayollar</b> → alt menüden <b>Otomasyon</b> → <b>+</b></li>
    <li><b>Günün Saati</b> → çalışma saatini seç → <b>Her Gün</b> → İleri</li>
    <li><b>Hemen Çalıştır</b> seçeneğini aç, <b>Çalıştırırken Sor</b>'u kapat</li>
    <li>Eylem ara: <b>URL'yi Aç</b> → uygulamanın adresini yapıştır</li>
    <li>Bitti. Her gün o saatte uygulama kendiliğinden açılır.</li>
   </ol>
   <div class="note" style="margin-top:11px">Sadece bildirim isteyip uygulamanın açılmasını istemiyorsan
   4. adımda <b>Bildirim Göster</b> eylemini seç ve metni kendin yaz.</div>
  </div>

  <h2>Yedekleme</h2>
  <div class="card">
   <div class="csub" style="margin:0">İlerlemen telefonda otomatik saklanıyor. Safari verilerini
   temizlersen kaybolur — ayda bir yedek al.</div>
   <button class="btn pri" onclick="save()">Yedek al (.json)</button>
   <button class="btn" onclick="fi.click()">Yedekten yükle</button>
   <button class="btn dg" onclick="reset()">Tüm ilerlemeyi sıfırla</button>
   <input type="file" id="fi" accept=".json" hidden onchange="load(this)">
  </div>
  <h2>Referans</h2>
  <div class="lc" style="--c:var(--warn)" onclick="nav({v:'taktik'})">
    <div class="n">Referans</div><div class="t">Taktik & Kriz Yönetimi</div>
    <div class="g">Bilgisayarlı mı kâğıt mı · Listening/Reading/Writing/Speaking kriz protokolleri ·
    STEEP formülü · EOR itirazı · 30 haftayı bırakmama sistemi</div></div>

  <h2>Değişmeyen kurallar</h2>
  <div class="card"><ol class="rules">
   <li><b>Her gün, istisnasız.</b> 2 gün kuralı: asla üst üste 2 gün aksatma. Çok yoğunsan bile 10 dakika podcast dinle, zinciri kırma.</li>
   <li><b>Asla kelimeyi tek başına ezberleme.</b> <i>increase = artmak</i> yerine <i>prices increase rapidly</i> şeklinde kalıp olarak öğren.</li>
   <li><b>Yasaklı kelimeler.</b> good → beneficial · bad → detrimental · a lot of → a substantial number of · things → aspects/factors · show → indicate · happen → occur · way → method</li>
   <li><b>Tek bağımsız cümle yazma.</b> Her cümle iki fikri bir bağlaçla birleştirsin.</li>
   <li><b>Sözlüğe bakmadan tahmin et.</b> IELTS Reading'de sözlük yok — bu refleksi şimdi kur.</li>
   <li><b>Yazdığın her metni puanlat.</b> Yapay zekâya: <i>"Rate this against IELTS criteria and explain the weakest one."</i></li>
   <li><b>Şablon ezberleme.</b> 2026 kurallarında ezber şablon tespit edilirse Task Response 4.0'a kapanır. Yapı öğren, cümle ezberleme.</li>
   <li><b>Plato dönemi normaldir.</b> 12–16. haftalarda \"ilerlemiyorum\" hissi gelir; 18. haftadan sonra sıçrama gelir.</li>
  </ol></div>

  <h2>Kaynaklar</h2>
  <div class="card"><div class="res">
   <div class="rr"><b>Gramer</b><div>Essential Grammar in Use (kırmızı) · English Grammar in Use (mavi)</div></div>
   <div class="rr"><b>Test</b><div>Cambridge IELTS 13–18 ·
     <a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test" target="_blank">ielts.org resmî örnekler</a></div></div>
   <div class="rr"><b>Dinleme</b><div><a href="https://www.bbc.co.uk/learningenglish" target="_blank">BBC Learning English</a> ·
     <a href="https://ed.ted.com" target="_blank">TED-Ed</a> · ABC Australia · BBC Radio 4</div></div>
   <div class="rr"><b>Okuma</b><div><a href="https://theconversation.com" target="_blank">The Conversation</a> ·
     BBC Future · <a href="https://www.newsinlevels.com" target="_blank">News in Levels</a></div></div>
   <div class="rr"><b>Araçlar</b><div><a href="https://apps.ankiweb.net" target="_blank">Anki</a> ·
     <a href="https://dictionary.cambridge.org" target="_blank">Cambridge Dictionary</a> ·
     <a href="https://youglish.com" target="_blank">YouGlish</a> ·
     <a href="https://www.deepl.com/write" target="_blank">DeepL Write</a></div></div>
  </div></div>

  <div style="text-align:center;color:var(--tx3);font-size:11px;margin-top:20px">
   19 Ağustos 2026 – 16 Mart 2027 · 210 gün · sınav 13 Mart 2027</div>`;
}

/* ============ taktik ============ */
function viewTactics(){
  let h=`<div class="hero" style="--hc:var(--orange)">
    <div class="lab">Referans</div><h3>Taktik Protokol & Kriz Yönetimi</h3>
    <div class="sub">Sınav salonunda düşünecek vaktin yok. Bunu 5. Faza girmeden ezberle.</div></div>`;
  TACTICS.forEach(x=>{
    h+=`<h2>${x.ic} ${x.t}</h2><div class="card">`;
    if(x.sub)h+=`<div class="csub" style="margin:0 0 10px">${x.sub}</div>`;
    if(x.rule)h+=`<div class="rule">${x.rule}</div>`;
    if(x.tbl){h+=`<div class="ttab"><table><tr>`+x.tbl.h.map(c=>`<th>${c}</th>`).join('')+`</tr>`+
      x.tbl.r.map(r=>`<tr>`+r.map(c=>`<td>${c}</td>`).join('')+`</tr>`).join('')+`</table></div>`}
    if(x.i)h+=li(x.i);
    if(x.note)h+=`<div class="note" style="margin-top:11px">${x.note}</div>`;
    h+=`</div>`});
  return h;
}

/* ============ yedekleme ============ */
function save(){markBackup();const b=new Blob([JSON.stringify(state)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);
  a.download='ielts-ilerleme.json';document.body.appendChild(a);a.click();a.remove()}
function load(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();
  r.onload=e=>{try{const o=JSON.parse(e.target.result);state.done=o.done||{};state.ts=o.ts||{};persist();render()}
    catch(err){console.error(err)}};r.readAsText(f);inp.value=''}
function reset(){if(confirm('Tüm işaretler silinecek. Emin misin?')){
  state={done:{},ts:{}};persist();openBlk={};render()}}

/* ============ başlat ============ */
(function(){let t='light';try{t=localStorage.getItem(TKEY)||
  (window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}
  applyTheme(t)})();
setTab('rapor');
document.getElementById('splash').remove();
if(cloud.on&&cloud.url&&cloud.code){pullCloud(true);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)pullCloud(true)});}
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});

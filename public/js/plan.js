// Growth plan, connection status, theme, and language overlay.
let notice='';
const API=['localhost','127.0.0.1'].includes(location.hostname)&&location.port!=='3000'?'http://localhost:3000':'';
const NOTICE={offline:'AI not connected: the backend is not running. Run “npm run dev”, then send again.|المساعد غير متصل: الخادم لا يعمل. شغّل “npm run dev” ثم أرسل مجددًا.|IA non connectée : lancez « npm run dev ».|IA sin conexión: ejecuta «npm run dev».|KI nicht verbunden: Starte „npm run dev“.',
nokey:'AI not connected: no API key. Add AI_API_KEY to the .env file and restart the server.|المساعد غير متصل: لا يوجد مفتاح API. أضف AI_API_KEY إلى ملف ‎.env وأعد تشغيل الخادم.|Clé API manquante : ajoutez AI_API_KEY au fichier .env et redémarrez.|Falta la clave: añade AI_API_KEY al archivo .env y reinicia.|API-Schlüssel fehlt: AI_API_KEY in .env eintragen und neu starten.',
error:'The AI service returned an error. See the server terminal for the code.|أعادت خدمة الذكاء الاصطناعي خطأ. راجع نافذة الخادم.|Le service d’IA a renvoyé une erreur. Voir le terminal.|El servicio de IA devolvió un error. Revisa la terminal.|Der KI-Dienst meldet einen Fehler. Siehe Terminal.'};
const chat0=views.chat;
views.chat=()=>chat0()+(notice?`<p class="card narrow" role="status">${L(NOTICE[notice])}</p>`:'');
const res0=views.result;
views.result=n=>{const r=load('results')[n];return res0(n)+(r&&find(r.id)?`<div class="narrow noprint"><button class="btn" data-plan="${n}">${L('Start my 14-day plan|ابدأ خطتي لمدة 14 يومًا|Commencer mon plan de 14 jours|Empezar mi plan de 14 días|Meinen 14-Tage-Plan starten')}</button></div>`:'')};
const EXTRA=['Notice one moment today when this pattern appears.|لاحظ اليوم موقفًا واحدًا يظهر فيه هذا النمط.|Repérez un moment où ce schéma apparaît.|Observa un momento en que aparezca este patrón.|Bemerke heute einen Moment, in dem dieses Muster auftaucht.','Write two lines: what went well, and what you would try next.|اكتب سطرين: ما الذي سار جيدًا، وما الذي ستجربه لاحقًا.|Écrivez deux lignes : ce qui a marché, ce que vous essaierez.|Escribe dos líneas: qué fue bien y qué probarás.|Schreib zwei Zeilen: was gut lief und was du als Nächstes versuchst.'];
const planHTML=()=>{const p=load('plan',null);if(!p)return'';const x=find(p.id),g=x.traits[p.trait],done=Object.keys(p.done).length,next=[...Array(14).keys()].find(i=>!p.done[i]);
 const task=next===undefined?'✓':next%3?L(EXTRA[next%3-1]):g[3];
 return `<section class="card plan"><h2>${L('My growth plan|خطة نموي|Mon plan|Mi plan|Mein Plan')}: ${g[0]}</h2><div class="bar"><b style="width:${done/14*100}%"></b></div><p><bdi class="n">${done} / 14</bdi></p><div class="days">${[...Array(14).keys()].map(i=>`<span class="${p.done[i]?'on':''}">${i+1}</span>`).join('')}</div><p>${task}</p>${next!==undefined?`<textarea id="pnote" rows="2" aria-label="${t('save')}">${esc(p.notes[next]||'')}</textarea><button class="btn" data-day="${next}">${L('Mark done|تم الإنجاز|Terminé|Hecho|Erledigt')}</button>`:''} <button class="btn alt" data-restart>${L('Restart|إعادة البدء|Recommencer|Reiniciar|Neu starten')}</button><p class="note">${L('Go at your own pace. A missed day costs nothing.|تقدّم بالوتيرة التي تناسبك. تفويت يوم لا يضر.|À votre rythme. Un jour manqué ne coûte rien.|A tu ritmo. Saltarse un día no pasa nada.|In deinem Tempo. Ein verpasster Tag ist kein Problem.')}</p>${Object.entries(p.notes).filter(([,v])=>v).map(([d,v])=>`<p class="note" dir="auto">${+d+1}. ${esc(v)}</p>`).join('')}</section>`};
const journey0=views.journey;views.journey=()=>planHTML()+journey0();
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,p=load('plan',null);
 if(d.plan!==undefined){const r=load('results')[d.plan];store('plan',{id:r.id,trait:r.s.indexOf(Math.max(...r.s)),done:{},notes:{}});location.hash='journey'}
 else if(d.day!==undefined){p.done[d.day]=Date.now();p.notes[d.day]=$('#pnote').value;store('plan',p);render()}
 else if(d.restart!==undefined){p.done={};p.notes={};store('plan',p);render()}});
app.addEventListener('input',e=>{if(e.target.id!=='pnote')return;const p=load('plan',null),i=[...Array(14).keys()].find(i=>!p.done[i]);p.notes[i]=e.target.value;store('plan',p)});
let theme=load('theme','light');
const tb=document.createElement('button');tb.className='theme';tb.setAttribute('aria-label','Dark mode');$('header').append(tb);
const paint=()=>{document.documentElement.dataset.theme=theme;tb.textContent=theme==='dark'?'☀':'☾';tb.setAttribute('aria-pressed',theme==='dark')};
tb.onclick=()=>{theme=theme==='dark'?'light':'dark';store('theme',theme);paint()};paint();
const render1=render;
render=()=>{const ar=lang==='ar';TESTS.forEach((x,i)=>Object.assign(x,ar?AR[i]:EN[i]));DAILY.splice(0,DAILY.length,...(ar?AR_DAILY:EN_DAILY));render1();
 if(ar)app.querySelectorAll('[dir=ltr]:not(.map)').forEach(n=>n.dir='rtl')};
render();

const $=s=>document.querySelector(s),app=$('#app');
const load=(k,d=[])=>{try{return JSON.parse(localStorage.getItem('mdl_'+k))??d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem('mdl_'+k,JSON.stringify(v))}catch{}};
let lang=load('lang','en'),quiz=null,chatId=null,demo=false,busy=false;
const t=k=>T[k].split('|')[ORDER.indexOf(lang)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const when=d=>new Date(d).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'});
const find=id=>TESTS.find(a=>a.id===id);
const lead=(x,s)=>x.traits[s.indexOf(Math.max(...s))];
const cards=l=>`<div class="grid">${l.map(x=>`<a class="card" style="--c:${x.color}" href="#test/${x.id}" dir="ltr"><small>${x.cat}</small><h3>${x.name}</h3><p>${x.intro}</p></a>`).join('')}</div>`;
const bars=(x,s)=>x.traits.map((r,i)=>`<p>${r[0]} <b>${s[i]}%</b></p><div class="bar" style="--c:${x.color}"><b style="width:${s[i]}%"></b></div>`).join('');
const daily=()=>DAILY[Math.floor(Date.now()/864e5)%DAILY.length];
const CRISIS=/suicid|kill myself|end my life|self.?harm|hurt myself|want to die|انتحار|أقتل نفسي|أنهي حياتي|أؤذي نفسي|أريد أن أموت|me tuer|envie de mourir|quiero morir|matarme|umbringen|sterben will|will sterben/i;

const views={
home(){const h=load('results'),next=TESTS.filter(x=>!h.some(r=>r.id===x.id));
 return `<section class="hero"><div><h1>${t('hero')}</h1><p>${t('sub')}</p><a class="btn" href="#tests">${t('start')}</a> <a class="btn alt" href="#chat">${t('talk')}</a></div><div class="orb" aria-hidden="true">${[0,1,2,3,4].map(n=>`<i style="--n:${n}"></i>`).join('')}</div></section>${cards((next.length?next:TESTS).slice(0,3))}<a class="card" href="#daily" dir="ltr"><h3>${daily()[1]}</h3><p>${daily()[2]}</p></a>`},
tests:()=>`<h2>${t('tests')}</h2>${cards(TESTS)}`,
test(id){const x=find(id);if(!x)return views.tests();
 if(quiz?.id!==id)quiz={id,i:0,a:[]};
 const q=x.q[quiz.i],scale=q[0][0]==='~';
 const opts=scale?[1,2,3,4,5].map(v=>`<button class="opt" data-a="${v}">${v}${v===1?' · '+L('Not like me|لا يشبهني|Pas moi|No me describe|Trifft nicht zu'):v===5?' · '+L('Very like me|يشبهني جدًا|Tout à fait moi|Me describe mucho|Trifft sehr zu'):''}</button>`).join('')
 :[0,1,2].map(k=>(k+quiz.i)%3).map(k=>`<button class="opt" data-a="${k}">${q[k+1]}</button>`).join('');
 return `<div class="narrow"><div dir="ltr"><h2>${x.name}</h2><p>${x.intro}</p><div class="bar" style="--c:${x.color}"><b style="width:${quiz.i/x.q.length*100}%"></b></div><h3>${scale?q[0].slice(1):q[0]}</h3>${opts}</div>${quiz.i?`<button class="btn alt" data-do="back">${t('back')}</button>`:''}</div>`},
result(n){const all=load('results'),r=all[n],x=r&&find(r.id);if(!x)return views.journey();
 const p=lead(x,r.s),prev=all.slice(0,+n).reverse().find(a=>a.id===r.id);
 return `<div class="narrow"><h2 dir="ltr">${x.name}: ${p[0]}</h2><p class="note">${when(r.d)}. ${t('disclaimer')}</p><p class="note" dir="ltr">${L('An original Mindelle quiz, not a validated scale.|اختبار أصلي من Mindelle، وليس مقياسًا علميًا معتمدًا.|Quiz original, non validé scientifiquement.|Test original, no validado científicamente.|Eigenes Quiz, keine validierte Skala.')}</p><div class="card" dir="ltr">${bars(x,r.s)}<p>${p[1]}</p></div>${[['strength',2],['growth',3],['reflect',4]].map(([k,i])=>`<div class="card"><h3>${t(k)}</h3><p dir="ltr">${p[i]}</p></div>`).join('')}${prev?`<div class="card"><h3>${t('previous')}</h3><small>${when(prev.d)}</small><div dir="ltr">${bars(x,prev.s)}</div></div>`:''}<div class="noprint"><a class="btn" href="#test/${x.id}">${t('retake')}</a> <button class="btn alt" data-do="pdf">${t('pdf')}</button> <button class="btn alt" data-do="share" data-text="Mindelle, ${x.name}: ${p[0]}">${t('share')}</button></div></div>`},
chat(){const all=load('chats'),c=all.find(a=>a.id===chatId);
 const sugg=lang==='ar'?['لماذا أماطل؟','كيف أضع حدودًا؟']:lang==='fr'?['Pourquoi je procrastine ?','Comment poser une limite ?']:lang==='es'?['¿Por qué pospongo?','¿Cómo pongo un límite?']:lang==='de'?['Warum schiebe ich auf?','Wie setze ich Grenzen?']:['Why do I procrastinate?','How do I set a boundary?'];
 return `<div class="narrow"><h2>${t('chat')}</h2><p class="note">${t('privacy')}</p>${demo?`<p class="card">${t('demo')}</p>`:''}<button class="btn" data-do="new">${t('newchat')}</button> ${all.length?`<select id="hist" aria-label="${t('chat')}"><option value="">…</option>${all.map(a=>`<option value="${a.id}" ${a.id===chatId?'selected':''}>${esc(a.m[0].text.slice(0,35))}</option>`).join('')}</select>`:''} ${c?`<button class="btn alt" data-do="del">${t('clear')}</button>`:''}<div class="card chat" aria-live="polite">${(c?.m||[]).map(m=>`<div class="msg ${m.role}" dir="auto">${esc(m.text)}<small>${when(m.d)}</small></div>`).join('')}${busy?`<div class="msg">${t('typing')}</div>`:''}</div>${sugg.map(s=>`<button class="btn alt" data-say="${s}">${s}</button>`).join(' ')}<form id="send"><textarea rows="2" maxlength="2000" required dir="auto" aria-label="${t('send')}"></textarea><button class="btn">${t('send')}</button></form></div>`},
daily(){const d=daily();return `<div class="narrow"><h2>${t('daily')}</h2><div class="card" dir="ltr"><small>${d[0]}</small><h3>${d[1]}</h3><p>${d[2]}</p></div><form id="note"><textarea rows="4" required dir="auto" aria-label="${t('reflect')}"></textarea><button class="btn">${t('save')}</button></form>${load('notes').reverse().map(a=>`<div class="card"><small>${when(a.d)}</small><p dir="ltr">${esc(a.q)}</p><p dir="auto">${esc(a.text)}</p></div>`).join('')}</div>`},
journey(){const h=load('results');return `<h2>${t('journey')}</h2>${h.length?`<p><bdi class="n">${new Set(h.map(r=>r.id)).size} / ${TESTS.length}</bdi></p><div class="grid">${h.map((r,n)=>{const x=find(r.id);return `<a class="card" style="--c:${x.color}" href="#result/${n}"><small>${when(r.d)}</small><h3 dir="ltr">${x.name}</h3><p dir="ltr">${lead(x,r.s)[0]}</p></a>`}).reverse().join('')}</div>`:`<p>${t('empty')}</p>`}<a class="btn" href="#daily">${t('daily')}</a> <button class="btn alt" data-do="erase">${t('erase')}</button>`},
about:()=>`<div class="narrow"><h2>${t('about')}</h2><p>${t('sub')}</p><p>${t('disclaimer')}</p><p>${t('privacy')}</p></div>`};

function render(){const [v,a]=(location.hash.slice(1)||'home').split('/');
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('#nav').innerHTML=['home','tests','discover','library','chat','daily','journey','about'].map(k=>`<a href="#${k}" ${k===v?'aria-current="page"':''}>${t(k)}</a>`).join('');
 $('#foot').textContent='Mindelle. '+t('disclaimer');
 app.innerHTML=(views[v]||views.home)(a);
 const c=$('.chat');if(c)c.scrollTop=c.scrollHeight;}
function answer(v){const x=find(quiz.id);quiz.a[quiz.i++]=v;
 if(quiz.i<x.q.length)return render();
 const s=[0,0,0];x.q.forEach((q,i)=>{if(q[0][0]==='~')s[q[1]]+=(quiz.a[i]-1)/4;else s[quiz.a[i]]++});
 const sum=s.reduce((a,b)=>a+b),h=load('results');
 h.push({id:x.id,d:Date.now(),s:s.map(n=>Math.round(n/sum*100))});store('results',h);quiz=null;location.hash='result/'+(h.length-1);}
async function say(text){if(busy)return;const all=load('chats');let c=all.find(a=>a.id===chatId);
 if(!c){c={id:String(Date.now()),m:[]};all.unshift(c);chatId=c.id}
 c.m.push({role:'user',text,d:Date.now()});store('chats',all);busy=true;notice='';render();
 let reply;
 if(CRISIS.test(text))reply=t('crisis');
 else try{const r=await fetch(API+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:c.m.slice(-20)})});
  if(!r.ok)throw r.status;reply=(await r.json()).text}catch(e){notice=e===503?'nokey':typeof e==='number'?'error':'offline'}
 busy=false;const now=load('chats'),target=now.find(a=>a.id===c.id);
 if(target&&reply){target.m.push({role:'assistant',text:reply,d:Date.now()});store('chats',now)}
 if(location.hash==='#chat')render();}
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.a!==undefined)answer(+d.a);
 if(d.say)say(d.say);
 if(d.do==='back'){quiz.i--;render()}
 if(d.do==='pdf')print();
 if(d.do==='share'){try{if(navigator.share)await navigator.share({text:d.text});else{await navigator.clipboard.writeText(d.text);b.textContent=t('copied')}}catch{}}
 if(d.do==='new'){chatId=null;render()}
 if(d.do==='del'){store('chats',load('chats').filter(a=>a.id!==chatId));chatId=null;render()}
 if(d.do==='erase'&&confirm(t('sure'))){['results','notes','chats','discover','plan'].forEach(k=>localStorage.removeItem('mdl_'+k));chatId=null;render()}});
app.addEventListener('change',e=>{if(e.target.id==='hist'){chatId=e.target.value;render()}});
app.addEventListener('submit',e=>{e.preventDefault();const text=e.target.querySelector('textarea').value.trim();if(!text)return;
 if(e.target.id==='send')say(text);else{store('notes',[...load('notes'),{d:Date.now(),q:daily()[2],text}]);render()}});
$('#lang').innerHTML=ORDER.map(k=>`<option value="${k}" ${k===lang?'selected':''}>${LANGS[k]}</option>`).join('');
$('#lang').onchange=e=>{lang=e.target.value;store('lang',lang);render()};
addEventListener('hashchange',()=>{render();scrollTo(0,0)});

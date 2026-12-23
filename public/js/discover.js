// Discover Yourself: personality map, value ranking, strength picker. Strings: en|ar|fr|es|de
const L=s=>s.split('|')[ORDER.indexOf(lang)];
T.discover='Discover yourself|اكتشف نفسك|Se découvrir|Descúbrete|Entdecke dich';
const DIM={
social:['Social energy|الطاقة الاجتماعية|Énergie sociale|Energía social|Soziale Energie','How you engage with people and recharge.|كيف تتفاعل مع الناس وتستعيد طاقتك.|Votre façon d’être avec les autres et de recharger vos batteries.|Cómo te relacionas y recargas energía.|Wie du mit Menschen umgehst und auftankst.'],
emotion:['Emotions|المشاعر|Émotions|Emociones|Gefühle','What you tend to do when feelings arrive.|ما تميل إلى فعله عندما تأتيك المشاعر.|Ce que vous faites quand une émotion arrive.|Lo que sueles hacer cuando surge una emoción.|Was du tust, wenn Gefühle aufkommen.'],
think:['Thinking|التفكير|Pensée|Pensamiento|Denken','How you approach a problem.|كيف تتعامل مع المشكلات.|Votre manière d’aborder un problème.|Cómo abordas un problema.|Wie du Probleme angehst.'],
values:['Values|القيم|Valeurs|Valores|Werte','What you protect when choices compete.|ما تحرص عليه عندما تتعارض الخيارات.|Ce que vous protégez quand il faut choisir.|Lo que proteges al elegir.|Was dir bei Entscheidungen wichtig ist.'],
stress:['Pressure|الضغط|Pression|Presión|Druck','Your habits on difficult days.|عاداتك في الأيام الصعبة.|Vos habitudes les jours difficiles.|Tus hábitos en días difíciles.|Deine Gewohnheiten an schweren Tagen.']};
const VALUES=['Freedom|الحرية|Liberté|Libertad|Freiheit','Security|الأمان|Sécurité|Seguridad|Sicherheit','Connection|التواصل|Lien|Conexión|Verbundenheit','Growth|النمو|Progression|Crecimiento|Wachstum','Fairness|العدل|Justice|Justicia|Fairness'];
const GIFTS=[
['✦','Curiosity|الفضول|Curiosité|Curiosidad|Neugier','Can scatter your attention.|قد يشتت انتباهك.|Peut disperser l’attention.|Puede dispersarte.|Kann dich zerstreuen.'],
['❖','Care|العناية|Attention aux autres|Cuidado|Fürsorge','Can leave you out of your own list.|قد تنسى نفسك.|Peut vous faire oublier vos besoins.|Puede hacer que te olvides de ti.|Du vergisst dich dabei vielleicht selbst.'],
['▲','Courage|الشجاعة|Courage|Valentía|Mut','Can outrun caution.|قد تسبق الحذر.|Peut dépasser la prudence.|Puede adelantarse a la prudencia.|Kann die Vorsicht überholen.'],
['●','Patience|الصبر|Patience|Paciencia|Geduld','Can become waiting too long.|قد يصبح انتظارًا طويلًا.|Peut devenir de l’attente sans fin.|Puede volverse espera excesiva.|Kann zu langem Abwarten werden.'],
['◐','Humour|الفكاهة|Humour|Humor|Humor','Can hide what hurts.|قد تخفي ما يؤلمك.|Peut cacher ce qui blesse.|Puede ocultar lo que duele.|Kann Verletzliches verbergen.'],
['◆','Persistence|المثابرة|Persévérance|Constancia|Ausdauer','Can keep you on a closed road.|قد تبقيك في طريق مسدود.|Peut vous retenir dans une impasse.|Puede atarte a un camino sin salida.|Kann dich in Sackgassen halten.']];
let pick='social';
views.discover=()=>{const h=load('results'),me=load('discover',{}),rank=me.rank||[],gifts=me.gifts||[];
 const r=[...h].reverse().find(a=>a.id===pick),x=find(pick);
 const nodes=TESTS.map((q,i)=>{const done=h.some(a=>a.id===q.id),a=i/TESTS.length*2*Math.PI-Math.PI/2;
  return `<button class="node${done?' done':''}" data-dim="${q.id}" aria-pressed="${q.id===pick}" style="--c:${q.color};left:${50+38*Math.cos(a)}%;top:${50+38*Math.sin(a)}%">${L(DIM[q.id][0])}</button>`}).join('');
 return `<h1>${t('discover')}</h1><section class="atlas"><div class="map" dir="ltr">${nodes}<strong>${TESTS.filter(q=>h.some(a=>a.id===q.id)).length} / ${TESTS.length}</strong></div>
<div aria-live="polite"><h2>${L(DIM[pick][0])}</h2><p>${L(DIM[pick][1])}</p>${r?`<div dir="ltr">${bars(x,r.s)}<p>${lead(x,r.s)[1]}</p></div>`:`<a class="btn" href="#test/${pick}">${L('Explore this area|استكشف هذا الجانب|Explorer ce domaine|Explorar esta área|Diesen Bereich erkunden')}</a>`}<p class="note">${L('A sketch from your latest answers, not a measurement of who you are.|صورة تقريبية من آخر إجاباتك، وليست قياسًا لشخصيتك.|Une esquisse tirée de vos dernières réponses, pas une mesure de votre personne.|Un boceto de tus últimas respuestas, no una medida de quién eres.|Eine Skizze deiner letzten Antworten, keine Vermessung deiner Person.')}</p></div></section>
<section class="ranking"><h2>${L('Put your values in order|رتّب قيمك|Classez vos valeurs|Ordena tus valores|Ordne deine Werte')}</h2><p>${L('Tap what matters most first.|اضغط على الأهم أولًا.|Touchez d’abord le plus important.|Toca primero lo más importante.|Tippe zuerst das Wichtigste an.')}</p>
${VALUES.map((v,i)=>{const n=rank.indexOf(i);return `<button class="opt" data-rank="${i}" aria-pressed="${n>-1}">${n>-1?n+1+'. ':''}${L(v)}</button>`}).join('')}
${rank.length===5?`<p><b>${L(VALUES[rank[0]])}</b>: ${L('Where did this show up in your week? Did anything crowd it out?|أين ظهر هذا في أسبوعك؟ وهل زاحمه شيء؟|Où est-ce apparu cette semaine ? Qu’est-ce qui lui a pris sa place ?|¿Dónde apareció esta semana? ¿Algo lo desplazó?|Wo zeigte sich das diese Woche? Was hat es verdrängt?')}</p>`:''}<button class="btn alt" data-reset="rank">${t('retake')}</button></section>
<section><h2>${L('Choose three strengths you recognise|اختر ثلاث نقاط قوة تراها فيك|Choisissez trois forces qui vous ressemblent|Elige tres fortalezas que reconozcas|Wähle drei Stärken, die du kennst')}</h2><div class="tiles">${GIFTS.map((g,i)=>`<button class="tile" data-gift="${i}" aria-pressed="${gifts.includes(i)}"><span aria-hidden="true">${g[0]}</span>${L(g[1])}${gifts.includes(i)?`<small>${L(g[2])}</small>`:''}</button>`).join('')}</div></section>`};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,me=load('discover',{});let sel;
 if(d.dim){pick=d.dim;sel=`[data-dim="${pick}"]`}
 else if(d.rank){me.rank=me.rank||[];if(!me.rank.includes(+d.rank))me.rank.push(+d.rank);sel=`[data-rank="${d.rank}"]`}
 else if(d.reset){me.rank=[];sel='[data-rank="0"]'}
 else if(d.gift){const g=me.gifts||[],i=+d.gift;me.gifts=g.includes(i)?g.filter(v=>v!==i):[...g,i].slice(-3);sel=`[data-gift="${i}"]`}
 else return;
 store('discover',me);render();$(sel)?.focus({preventScroll:true})});
render();

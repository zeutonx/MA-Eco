const main=document.querySelector('main'), labels=['Study','Practice','Mock exams','Review'], routes=['study','practice','mocks','review']
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const link=(path,title,secondary=false)=>'<a class="btn '+(secondary?'sec':'')+'" href="#'+path+'">'+title+'</a>'
const btn=(fn,label,cls='sec')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>'
const pad=n=>String(n).padStart(2,'0')
const levels=['Simple','Moderate','Hard','Very hard','Analytical','Expert cases']
// IDs are append-only. The four original papers use just the legacy rows.
const core=[24,24,24,24,24,24,28,28]
const all=bank.flatMap((chapter,t)=>{
 const info=[]
 chapter.sets.forEach((level,l)=>level.forEach((set,j)=>set.forEach(i=>info[i]={level:l,set:j})))
 return chapter.qs.map((q,i)=>({q,t,i,...info[i],id:t+'-'+i}))
})
const byID=new Map(all.map(x=>[x.id,x]))
const fmt=n=>n.toLocaleString('en-US')
const groupKey=/^S([0-5])-([0-7])-(\d+)$/
function groupRows(k){
 const m=groupKey.exec(k)
 return m?bank[m[2]].sets[m[1]][m[3]]?.map(i=>byID.get(m[2]+'-'+i)):[]
}
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let state={read:[],miss:{},results:[],seen:{}},local=true,clock
try{Object.assign(state,JSON.parse(localStorage.getItem('econ-v1')))}catch{local=false}
function save(){try{localStorage.setItem('econ-v1',JSON.stringify(state))}catch{local=false}}
const chart=`<svg viewBox="0 0 350 224" role="img" aria-label="Demand and supply meet at equilibrium E">
<defs><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#bdd6c7" stroke-width="1"/></pattern></defs>
<path fill="url(#grid)" d="M24 10H342V200H24Z"/><g stroke="#45645c" fill="none" stroke-width="1.5"><path d="M44 11V182H335"/><path d="M44 101H185V182" stroke-dasharray="4 5"/></g>
<path d="M67 161L303 41" stroke="#076957" stroke-width="3.6"/><path d="M67 41L303 161" stroke="#bd592a" stroke-width="3.6"/><circle cx="185" cy="101" r="6" fill="#173839" stroke="white" stroke-width="2"/>
<g font-size="18" font-family="Georgia" font-style="italic" fill="#153f39"><text x="22" y="22">P</text><text x="322" y="205">Q</text><text x="310" y="43">S</text><text fill="#ad4920" x="310" y="165">D</text><text x="180" y="83">E</text><text x="15" y="107">P*</text><text x="175" y="204">Q*</text></g></svg>`
function page(tab,html,wide=false){
 clearInterval(clock)
 document.querySelector('nav').innerHTML=labels.map((s,i)=>`<a href="#${routes[i]}" class="${i===tab?'on':''}">${s}</a>`).join('')
 main.innerHTML=(local?'':'<p>Storage unavailable. Keep this tab open to retain progress.</p>')+(wide?html:'<div class="narrow">'+html+'</div>')
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
function chapters(practice){return '<div class="grid">'+bank.map((c,t)=>{
 let seen=c.qs.filter((_,i)=>state.seen[t+'-'+i]).length
 return `<a class="chapter" href="#${practice?'drill':'notes'}/${t}"><span class="num">${pad(t+1)}</span><div><strong>${c.title}</strong><small>${practice?seen+' of '+c.qs.length+' attempted':(state.read.includes(t)?'✓ Read · ':'')+c.notes.length+' lessons · '+c.qs.length+' questions'}</small></div><i>→</i></a>`
}).join('')+'</div>'}
function study(){
 let next=bank.findIndex((_,i)=>!state.read.includes(i))
 page(0,`<section class="hero"><div><div class="eyebrow">Tribhuvan University · MA entrance</div><h1>Economics prep</h1><p>8 chapters &nbsp; / &nbsp; ${fmt(all.length)} questions &nbsp; / &nbsp; 80 mock exams</p><div class="actions">${link('notes/'+Math.max(next,0),next<0?'Revisit notes':state.read.length?'Continue reading →':'Start reading →')}${link('practice','Practice by level',true)}</div></div>${chart}</section><div class="row panel"><div><div class="eyebrow">Level 6 · Expert cases</div><strong>From worked examples to exam questions</strong></div><div class="actions">${link('sets/5-all','Explore cases')}${link('cards/all','Flashcards',true)}</div></div><div class="row section"><h2>Study notes</h2><a href="advanced.html">Advanced economics →</a><small>${state.read.length} of 8 chapters read</small></div>${chapters(false)}`,true)
}
function toggleRead(t){state.read=state.read.includes(t)?state.read.filter(k=>k!==t):[...state.read,t];save();document.querySelector('#done').textContent=state.read.includes(t)?'✓ Read · Undo':'Mark as read'}
const guides=[
 ['Start with a choice you make every day. What do you give up when you spend your money or time?','P = price per unit. Q = number of units.','Marginal means the change from one extra unit.','Utility means satisfaction. A budget is the amount available to spend.','Elasticity compares a percentage response with the percentage change that caused it.'],
 ['Imagine you run a bakery. Follow the costs of making more bread before deciding what price to charge.','Inputs are things you use, such as labour and flour. Output is what you make.','Revenue is sales income. Profit (π) equals revenue minus cost.','Average cost is cost per unit. Marginal cost (MC) is the cost of one more unit.','Marginal revenue (MR) is the extra revenue from selling one more unit.'],
 ['Picture the whole economy as many households and firms buying from each other. Track what gets produced and who earns income.','GDP measures production inside a country. GNI measures income earned by its residents.','Nominal values use current prices. Real values remove the effect of price changes.','Y usually means total output or income. C, I and G stand for consumption, investment and government purchases.','A rise from 4% to 6% is 2 percentage points, or a 50% increase relative to 4%.'],
 ['Follow a rupee from a wallet into a bank. Then see what happens when someone buys goods from another country.','A deposit is money held in a bank account. Reserves include cash banks keep and balances with the central bank.','Interest is the price of borrowing money. 5% a year means Rs 5 on Rs 100 for one year.','An exchange rate is the price of one currency in another.','Imports come in from abroad. Exports go out to buyers abroad. A tariff is a tax on imports in these examples.'],
 ['Read each formula as a sentence. Write down what each letter stands for and the units of the answer before calculating.','P means price and Q means quantity. 2Q means 2 × Q. Q² means Q × Q.','A fraction such as 3/4 means 3 divided by 4. Multiply by 100 to convert 0.75 to 75%.','Σ means add up the listed values. For 2, 4 and 6, their sum is 12.','A derivative measures how quickly a value changes. For Q² the slope is 2Q, so at Q = 3 the slope is 6.'],
 ['Before using a probability formula, ask which people or events you are counting and which group they come from.','The population is the full group of interest. A sample is the part you observe. Its size is often written n.','P(A) means the chance of event A. A chance of 0.25 means 25 in 100 on average.','In 3/10, the numerator 3 counts the cases of interest and the denominator 10 counts all eligible cases.','An estimate uses a sample to learn about the population. A larger random sample generally reduces sampling uncertainty.'],
 ['Read a government budget like a ledger. Keep money collected, money spent and money borrowed on separate lines.','Revenue is money the government collects. Expenditure means spending.','A deficit is a shortfall over a period. Debt is the total owed at a point in time.','A rate of 10% means 10 per 100. Multiply by 0.10 to find the tax and by 1.10 to find the total including tax.','A billion is 1,000 million or 100 crore. One lakh is 100,000.'],
 ['Ask what a figure tells you about people’s lives. For Nepal questions, write down the source, year and unit beside the number.','Per capita means per person. Divide the total by the number of people.','A share is a part divided by the whole. A weight tells you how much a group counts toward an average.','A change from 20% to 15% is a fall of 5 percentage points, or one quarter of the starting rate.','An index combines information into a single number. Always check what the index measures.']
]
function lesson([title,body],t,i,full){
 const [idea,example,check]=body.split('\n\n')
 const [question,answer]=check.split('||')
 const stage=i< (t<2?7:8)?'Basics':i<bank[t].notes.length-3?'Apply it':'Exam example'
 return `<article class="panel note lesson" id="lesson${i}" tabindex="-1">
 <div class="row"><span class="eyebrow">${stage} · ${pad(i+1)} / ${bank[t].notes.length}</span>${full?'<button class="jump" onclick="jumpToLesson(-1)">Topics ↑</button>':''}</div>
 <h2>${esc(title)}</h2><p>${esc(idea)}</p>
 <div class="example"><strong class="eyebrow">Worked example</strong><p>${esc(example)}</p></div>
 <details class="check"><summary><span class="eyebrow">Quick check</span> ${esc(question.trim())}</summary><p>${esc(answer.trim())}</p></details></article>`
}
function jumpToLesson(i){
 const target=document.getElementById(i<0?'topics':'lesson'+i)
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'start'})
}
function guide(t){
 const [intro,...terms]=guides[t], lessons=bank[t].notes
 const groups=[0,t<2?7:8,lessons.length-3,lessons.length]
 return `<p class="lead">${esc(intro)} Start with the first ${groups[1]} lessons. Try each quick check, then open it to see the answer.</p>
 <label for="topics" class="eyebrow">Jump to a lesson</label>
 <select id="topics" onchange="if(this.value!=='')jumpToLesson(+this.value);this.selectedIndex=0"><option value="">Choose a topic…</option>${['Basics','Apply it','Exam examples'].map((g,j)=>`<optgroup label="${g}">${lessons.slice(groups[j],groups[j+1]).map(([h],n)=>`<option value="${groups[j]+n}">${pad(groups[j]+n+1)} · ${esc(h)}</option>`).join('')}</optgroup>`).join('')}</select>
 <details class="terms"><summary>Words and symbols in this chapter</summary><ul>${terms.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></details>`
}

function notes(t){
 const c=bank[t]
 page(0,`<a class="back" href="#study">← All chapters</a><div class="eyebrow">Chapter ${pad(t+1)}</div><h1>${c.title}</h1><div class="actions">${link('practice/'+t,'Choose difficulty')}${link('worked/'+t,'Worked examples',true)}${link('cards/'+t,'Flashcards',true)}</div>
 ${guide(t)}${c.notes.map((item,i)=>lesson(item,t,i,true)).join('')}
 <div class="actions"><button class="sec" id="done" onclick="toggleRead(${t})">${state.read.includes(t)?'✓ Read · Undo':'Mark as read'}</button>${link('practice/'+t,'Choose difficulty →')}${link('notes/'+((t+1)%8),'Next chapter',true)}</div>`)
}
function browse(){
 page(1,`<a href="#practice">← Practice</a><h1>Find a question</h1>
 <p>Search without revealing the answer. Use a chapter and question number such as 5.120 to open a specific item.</p>
 <label for="query">Topic, phrase or number</label><input id="query" type="search" placeholder="e.g. elasticity" oninput="searchBank()">
 <div class="actions section"><select id="chapterFilter" aria-label="Chapter" onchange="searchBank()"><option value="">All chapters</option>${bank.map((c,i)=>'<option value="'+i+'">'+esc(c.title)+'</option>').join('')}</select>
 <select id="levelFilter" aria-label="Difficulty" onchange="searchBank()"><option value="">All levels</option>${levels.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')}</select></div>
 <p id="count" aria-live="polite"></p><div id="matches"></div><div id="pager" class="actions"></div>`)
 searchBank()
}
function searchBank(offset=0){
 const val=id=>document.getElementById(id).value
 const text=val('query').toLowerCase().trim(),ch=val('chapterFilter'),lv=val('levelFilter')
 const matches=all.filter(x=>(ch===''||x.t===+ch)&&(lv===''||x.level===+lv)&&(/^\d+\.\d+$/.test(text)?text===(x.t+1)+'.'+(x.i+1):x.q[0].toLowerCase().includes(text)))
 document.getElementById('count').textContent=matches.length? (offset+1)+'–'+Math.min(offset+20,matches.length)+' of '+fmt(matches.length):'No matches. Try a shorter phrase or clear a filter.'
 document.getElementById('matches').innerHTML=matches.slice(offset,offset+20).map(x=>`<a class="result" href="#drill/Q${x.id}"><small>${x.t+1}.${x.i+1} · ${esc(bank[x.t].title)} · ${levels[x.level]}</small><div>${esc(x.q[0])}</div></a>`).join('')
 document.getElementById('pager').innerHTML=(offset?btn('searchBank('+(offset-20)+');window.scrollTo(0,0)','Previous'):'')+(offset+20<matches.length?btn('searchBank('+(offset+20)+');window.scrollTo(0,0)','Next'):'')
}
function practice(topic='all'){
 const scope=topic==='all'?'all':Number(topic)
 const selected=all.filter(x=>scope==='all'||x.t===scope)
 const descriptions=['Recognise definitions and basic relationships.','Apply a concept or perform a short calculation.','Connect several steps and choose the right model.','Solve problems with interacting constraints.','Evaluate evidence and compare alternative explanations.','Work through linked decisions, changing assumptions and numerical trade-offs.']
 const select='<select id="scope" onchange="location.hash=&quot;practice/&quot;+this.value">'+['All chapters',...bank.map(c=>c.title)].map((title,i)=>'<option value="'+(i?i-1:'all')+'" '+((i?i-1:'all')===scope?'selected':'')+'>'+esc(title)+'</option>').join('')+'</select>'
 const cards=levels.map((title,i)=>{
  const qs=selected.filter(x=>x.level===i)
  const done=qs.filter(x=>state.seen[x.id]).length
  return `<a class="chapter" href="#sets/${i}-${scope}"><span class="num">${i+1}</span><div><strong>${title}</strong><small>${descriptions[i]}</small><small>${done} of ${qs.length} attempted</small></div><i>→</i></a>`
 }).join('')
 page(1,`<div class="eyebrow">${fmt(selected.length)} questions · 6 levels</div><h1>Practice by level</h1><p>Choose a level to browse short sets, or narrow the list to one chapter. Each answer reveals all four explanations.</p><div class="actions">${link("browse","Find a question",true)}</div>
 ${state.drill?link('drill/'+state.drill.key,'Resume practice · '+Object.keys(state.drill.answers).length+'/'+state.drill.items.length):''}
 <div class="row section"><label for="scope"><strong>Chapter</strong></label>${select}</div><div class="levels">${cards}</div>
 <h2 class="section">Mixed practice</h2><div class="actions">${link('drill/'+(scope==='all'?'mix':scope),'10 mixed questions')}${link('review','Review mistakes',true)}</div><p class="muted">The advanced sets extend beyond standard entrance practice. </p><a href="editor.html">Browse and edit the bank →</a>`)
}
const expertTitles=[
 ['Grain budgets','Bus passes','Harvest insurance','Tea exchange'],
 ['Mill hiring','Rental limits','Cement rivalry','Cold storage'],
 ['Labour flows','Remittances','Price indices','Loan contracts'],
 ['Reserve desks','Rice quotas','Currency hedging','External accounts'],
 ['Industry balances','Price dynamics','Wage statistics','Firm optimisation'],
 ['Trader sampling','Ward surveys','Earnings trials','Training effects'],
 ['Benefit withdrawal','Flood barriers','Treasury debt','Road tolls'],
 ['Living costs','Migration','School pilots','Project selection']
]
function sets(key){
 const [l,t]=key.split('-')
 const rows=bank.map((c,j)=>{
  if(t!=='all'&&+t!==j)return ''
  return `<section class="panel"><div class="row"><h2>${esc(c.title)}</h2><a href="#notes/${j}">Read notes</a></div>${l==='5'?`<p><a href="#worked/${j}">Study three worked examples</a> · <a href="#cards/${j}">Try five flashcards</a></p>`:''}<div class="sets ${l==='5'?'expert':''}">${c.sets[l].map((ids,s)=>{
   const done=ids.filter(i=>state.seen[j+'-'+i]).length
   return `<a href="#drill/S${l}-${j}-${s}" class="btn ${done===ids.length?'':'sec'}">${l==='5'&&expertTitles[j][s]||'Set '+pad(s+1)} <span>${done}/${ids.length}</span></a>`
  }).join('')}</div></section>`
 }).join('')
 page(1,`<a href="#practice/${t}">← Choose difficulty</a><h1>${levels[l]}</h1><p>${l==='5'?'Each set contains five self-contained questions. Work out each answer before checking the explanation. These stretch exercises are separate from the timed mocks.':'Each counter shows how many questions you’ve tried. Retry a set at any time.'}</p>${link('drill/L'+key,'10 mixed at this level')}${rows}`)
}
// Round-robin across chapters. Expanding the bank never alters old paper IDs.
const papers=Array.from({length:80},()=>[])
for(const x of all)if(x.i<core[x.t])papers[x.i%4].push(x)
const additional=all.filter(x=>x.i>=core[x.t]&&x.i<500).sort((a,b)=>a.level-b.level||a.set-b.set||a.i-b.i||a.t-b.t)
additional.forEach((x,i)=>papers[4+i%76].push(x))
function mocks(group){
 const g=/^[0-7]$/.test(group)?Number(group):state.mock?Math.floor(state.mock.paper/10):0
 const chooser='<select aria-label="Paper range" onchange="location.hash=&quot;mocks/&quot;+this.value">'+Array.from({length:8},(_,i)=>`<option value="${i}" ${i===g?'selected':''}>Papers ${pad(10*i+1)}–${10*(i+1)}</option>`).join('')+'</select>'
 page(2,`<div class="eyebrow">Timed practice</div><h1>Mock exams</h1><p>50 questions · 60 minutes · 2 marks per correct answer · 40/100 to pass</p><p>Start with papers 1–4 for entrance practice. Papers 5–80 include harder questions. No penalty for wrong answers in these mocks. Your clock keeps running if you leave.</p><div class="row section">${chooser}${state.mock?link('exam','Resume paper '+(state.mock.paper+1)):''}</div><div class="grid">${papers.slice(10*g,10*g+10).map((_,j)=>{
 let i=10*g+j,r=state.results.find(x=>x.paper===i),active=state.mock?.paper===i
 return `<section class="panel"><h2>Paper ${pad(i+1)}</h2><p>${active?'In progress':r?'Last score '+r.score+'/100':'Ready to start'}</p>${active?link('exam','Resume →'):state.mock?'Finish your active paper first.':btn('start('+i+')',r?'Retake paper':'Start paper →','')}</section>`
}).join('')}</div>`,true)}
function make(rows,paper){return {items:mix(rows).map(x=>({id:x.id,order:mix([1,2,3,4])})),answers:{},pos:0,paper}}
function start(p){if(state.mock)return;state.mock=make(papers[p],p);state.mock.end=Date.now()+3600000;save();location.hash='exam'}
function drill(k){
 if(state.drill?.key!==k){
 const match=/^L([0-5])-(all|[0-7])$/.exec(k)
 let rows=k.startsWith('Q')?[byID.get(k.slice(1))]:groupKey.test(k)?groupRows(k):match?mix(all.filter(x=>x.level===Number(match[1])&&(match[2]==='all'||x.t===Number(match[2])))).slice(0,10):k==='miss'?all.filter(x=>state.miss[x.id]).slice(0,20):mix(all.filter(x=>k==='mix'||x.t===Number(k))).slice(0,10)
 if(!rows.length){location.hash='review';return}
 state.drill={...make(rows),key:k};save()
 }
 show(state.drill)
}
function record(id,a){state.seen[id]=true;if(a===1)delete state.miss[id];else state.miss[id]=true}
function choose(a){
 const s=location.hash==='#exam'?state.mock:state.drill
 if(s.end&&Date.now()>=s.end)return finish(s)
 const id=s.items[s.pos].id;s.answers[id]=a
 if(!s.end)record(id,a)
 save();show(s)
}
function jump(n){const s=current();s.pos=n;save();show(s)}
function current(){const [path,num]=location.hash.slice(1).split('/');return path==='exam'?state.mock:path==='result'?state.results[num]:state.drill}
function finish(s){
 const mock=!!s.end
 if(mock&&Date.now()<s.end&&!confirm('Submit now? '+(s.items.length-Object.keys(s.answers).length)+' unanswered.'))return
 s.score=2*s.items.filter(x=>s.answers[x.id]===1).length
 if(mock){s.items.forEach(x=>record(x.id,s.answers[x.id]));delete state.mock;state.results.unshift(s);state.results.length=Math.min(80,state.results.length);s.pos=0;save();location.hash='result/0'}
 else{
 const match=groupKey.exec(s.key)
 let next=s.key.startsWith('Q')?link('browse','Find another question'):link('practice','Choose practice',true)
 if(match){
  const [,l,t,n]=match, following=Number(n)+1
  next=link('sets/'+l+'-'+t,'All sets',true)
  if(following<bank[t].sets[l].length)next+=link('drill/S'+l+'-'+t+'-'+following,'Next set →')
  else if(+l<5)next+=link('sets/'+(+l+1)+'-'+t,'Next level →')
 }
 delete state.drill;save()
 page(1,`<h1>Practice complete</h1><h2>${s.score/2} of ${s.items.length} correct</h2><p>${s.items.length-Object.keys(s.answers).length} skipped. Retry incorrect answers in Review.</p><div class="actions">${link('review','Review mistakes',true)}${next}</div>`)
 }
}
function show(s){
 if(!s)return mocks()
 const result=s.score!==undefined,exam=s.end&&!result,n=s.pos,len=s.items.length,{id,order}=s.items[n],{q,t,level}=byID.get(id),a=s.answers[id],explain=result||(!exam&&a)
 let top=result?`<h2>Paper ${pad(s.paper+1)} · ${s.score}/100 · ${s.score>=40?'Pass':'Below 40'}</h2><p>${s.score/2} correct · ${Object.keys(s.answers).length-s.score/2} incorrect · ${len-Object.keys(s.answers).length} skipped</p>`:''
 const map=s.items.map((x,i)=>btn('jump('+i+')',i+1,(result?(s.answers[x.id]===1?'good':'bad'):s.answers[x.id]?'':'sec')+(i===n?' current':''))).join('')
 page(result?3:exam?2:1,top+`<div class="row"><span class="eyebrow">${exam?'Paper '+pad(s.paper+1):(t+1)+'.'+(byID.get(id).i+1)+' · '+bank[t].title+' · '+(levels[level]||'Core')} · ${n+1} / ${len}</span><span id="timer"></span></div>
 <h2 class="stem">${esc(q[0])}</h2>
 ${order.map((v,j)=>{let title='<b>'+'ABCD'[j]+'</b> '+esc(q[v]);return explain?`<div class="${v===1?'good':'bad'}">${title} <strong>· ${v===1?'Correct':'Incorrect'}${v===a?' · Your answer':''}</strong><small>${esc(q[v+4])}</small></div>`:btn('choose('+v+')',title,'opt'+(v===a?' chosen':''))}).join('')}
 ${explain?'<div class="hint"><strong>'+(a?(a===1?'Correct. ':'Review. '):'Skipped. ')+'</strong>'+esc(q[9])+'</div>':''}
 <div class="row section"><div class="actions">${n?btn('jump('+(n-1)+')','← Previous'):''}${n<len-1?btn('jump('+(n+1)+')','Next →',''):result?link('review','All results'):exam?'':btn('finish(current())','Finish practice','')}</div>${exam?btn('finish(current())','Submit paper'):link('notes/'+t,'Read notes',true)}</div>
 <small>${Object.keys(s.answers).length} of ${len} answered</small><div class="map">${map}</div>${!exam&&!result?btn('delete state.drill; save(); route()','Restart set'):''}`)
 if(exam){const tick=()=>{let left=Math.ceil((s.end-Date.now())/1000);if(left<=0){clearInterval(clock);finish(s);return}document.querySelector('#timer').textContent=pad(Math.floor(left/60))+':'+pad(left%60)};clock=setInterval(tick,500);tick()}
}
const deck=bank.flatMap((c,t)=>c.cards.map(([prompt,answer],i)=>({id:t+'-'+i,t,prompt,answer})))
state.cards??={}
function flashHome(){
 const known=deck.filter(x=>state.cards[x.id]==='known').length
 const retry=deck.filter(x=>state.cards[x.id]==='retry').length
 return `<section class="panel"><div class="eyebrow">Active recall</div><h2>Flashcards</h2><p>${known} of ${deck.length} marked known · ${retry} to revisit</p><div class="actions">${link('cards/all','Review all')}${retry?link('cards/retry','Retry flagged cards',true):''}${link('cards/new','Unseen cards',true)}</div></section>`
}
let round
function beginCards(key){
 const group=deck.filter(x=>key==='all'||key==='new'&&!state.cards[x.id]||key==='retry'&&state.cards[x.id]==='retry'||String(x.t)===key)
 round={key,rows:mix(group),pos:0,again:0}
 drawCard()
}
function rateCard(value){
 const item=round.rows[round.pos]
 if(!item)return
 state.cards[item.id]=value
 if(value==='retry')round.again++
 round.pos++
 save();drawCard()
}
function drawCard(revealed=false){
 const {rows,pos,again,key}=round,x=rows[pos]
 if(!x){
  page(3,`<h1>${rows.length?'Round complete':'No cards left in this set'}</h1><p>${pos-again} marked known · ${again} marked for review</p><div class="actions">${rows.length?btn('beginCards(round.key)','Repeat this set'):''}${again&&key!=='retry'?link('cards/retry','Review flagged cards'):''}${link('review','Back to review',true)}</div>`)
  return
 }
 page(3,`<a href="#review">← Review</a><div class="panel recall"><div class="row"><span class="eyebrow">${esc(bank[x.t].title)}</span><small>${pos+1} / ${rows.length}</small></div><h2>${esc(x.prompt)}</h2>
 ${revealed?`<p class="note">${esc(x.answer)}</p><div class="actions">${btn("rateCard('retry')","Review again")}${btn("rateCard('known')","I knew it",'')}</div>`:btn('drawCard(true)','Show answer','')}</div><a href="#notes/${x.t}">Read this chapter</a>`)
}
function worked(t){
 const c=bank[t]
 page(0,`<a href="#notes/${t}">← Full chapter</a><div class="eyebrow section">Worked examples · Chapter ${t+1}</div><h1>${esc(c.title)}</h1>
 ${c.notes.slice(-3).map((item,i)=>lesson(item,t,c.notes.length-3+i,false)).join('')}
 <div class="actions">${link('sets/5-'+t,'Try expert cases')}${link('cards/'+t,'Test your recall',true)}</div>`)
}

function review(){
 const n=Object.keys(state.miss).length
 page(3,`<h1>Review</h1>${flashHome()}<section class="panel"><h2>${n} to revisit</h2><p>Answer a missed question correctly to clear it from this list.</p>${n?link('drill/miss','Retry up to 20 →'):link('practice','Start practice')}</section><h2>Recent papers</h2>${state.results.map((s,i)=>`<p><a href="#result/${i}">Paper ${pad(s.paper+1)} · ${s.score}/100 · Review answers →</a></p>`).join('')||'<p>No submissions yet. <a href="#mocks">Choose a mock exam</a></p>'}<small>Progress stays in this browser. The last 80 submissions are stored.</small>`)
}
function sources(){page(0,`<a href="#study">← Study</a><h1>Sources & exam format</h1>
<h2>What TU specifies</h2><p>The <a href="https://portal.tu.edu.np/notice/16246/1795166667.pdf">2083/84 admissions notice</a> specifies 50 multiple-choice questions based on bachelor’s Economics, 100 marks and a 40% pass threshold. See the <a href="https://portal.tu.edu.np/downloads/4yrsBA-syllabus_2024_03_14_10_37_09.pdf">BA subject list</a>. Check your admit card for current timing and marking rules.</p>
<h2>How the practice sets were built</h2><p>The 2016 Kirtipur model paper and two scanned collections of TU papers informed the one-hour format, worked calculations and Nepal questions. The first four mocks use the original 200 questions. The next 76 divide the remaining 3,800 into mixed papers. The expert cases are extra untimed practice. These exercises include related scenarios that share formulas and vary assumptions, follow-up concepts and calculations. These proportions are for practice only.</p>
<p>The 15 distinct references included four microeconomics banks, seven macroeconomics resources including Lipsey and AP exercises, a statistics bank and three entrance collections. Three duplicate uploads were excluded. The practice questions are original. Some advanced items pair a calculation with a separate concept check. External exercises informed concepts only, and unclear scan text was not treated as an answer key.</p>
<h2>Read a little further</h2><ul><li>For choices, supply and demand, start with chapters 2 and 3 of <a href="https://openstax.org/details/books/principles-economics-3e">OpenStax Principles of Economics</a>.</li><li>For data and chance, try chapters 1 to 3 of <a href="https://www.openintro.org/book/os/">OpenIntro Statistics</a>. Follow one example with a pencil before trying the exercises.</li><li>For development, use the <a href="https://hdr.undp.org/data-center/human-development-index">UNDP guide to the Human Development Index</a> to review how health, schooling and income fit together.</li></ul>
<h2>Nepal reading list</h2><p>Use the <a href="https://old.npc.gov.np/en/category/periodic_plans">National Planning Commission</a> for plan dates, the <a href="https://data.nsonepal.gov.np/dataset/b6c3c19b-4b15-44bf-8653-1571e76dad14/resource/46e9357a-143c-4a70-98c9-c7a29aba7b70/download/nepal-living-standard-survey.pdf">Living Standards Survey</a> for national poverty and the <a href="https://www.wto.org/english/news_e/news04_e/wto_147members_23apr04_e.htm">WTO accession record</a> for membership.</p><p>Refresh changing figures from <a href="https://www.nrb.org.np/">Nepal Rastra Bank</a> and the <a href="https://mof.gov.np/">Ministry of Finance</a>. Record each figure’s date, units and source before memorising it.</p>`)}
function route(){
 if(state.mock&&state.mock.end<=Date.now()){finish(state.mock);return}
 let [path,k]=location.hash.slice(1).split('/')
 if(path==='cards'&&/^(all|retry|new|[0-7])$/.test(k))return beginCards(k)
 if(path==='worked'&&/^[0-7]$/.test(k))return worked(+k)
 if(path==='practice')return practice(/^[0-7]$/.test(k)?k:'all')
 if(path==='mocks')return mocks(k)
 if(path==='sets'&&/^[0-5]-(all|[0-7])$/.test(k))return sets(k)
 if(path==='browse')return browse()
 if(path==='drill'&&k&&((k.startsWith('Q')&&byID.has(k.slice(1)))||(groupKey.test(k)&&groupRows(k)?.length)||/^L[0-5]-(all|[0-7])$/.test(k)||bank[k]||['mix','miss'].includes(k)))return drill(k)
 if(path==='notes'&&bank[k])return notes(Number(k))
 if(path==='result')return show(state.results[k])
 if(path==='exam')return show(state.mock)
 return ({practice,mocks,review,sources,study}[path]||study)()
}
window.addEventListener('hashchange',route)
route()

const main=document.querySelector('main'), labels=['Study','Practice','Mock exams','Review'], routes=['study','practice','mocks','review']
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const link=(path,title,secondary=false)=>'<a class="btn '+(secondary?'sec':'')+'" href="#'+path+'">'+title+'</a>'
const btn=(fn,label,cls='sec')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>'
const pad=n=>String(n).padStart(2,'0')
const all=bank.flatMap((c,t)=>c.qs.map((q,i)=>({q,t,i,id:t+'-'+i})))
const mix=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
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
 page(0,`<section class="hero"><div><div class="eyebrow">Tribhuvan University · MA entrance</div><h1>Economics prep</h1><p>8 chapters &nbsp; / &nbsp; 200 questions &nbsp; / &nbsp; 4 mock exams</p><div class="actions">${link('notes/'+Math.max(next,0),next<0?'Revisit notes':state.read.length?'Continue reading →':'Start reading →')}${link('practice','Practise MCQs',true)}</div></div>${chart}</section><div class="row section"><h2>Study notes</h2><small>${state.read.length} of 8 chapters read</small></div>${chapters(false)}`,true)
}
function toggleRead(t){state.read=state.read.includes(t)?state.read.filter(k=>k!==t):[...state.read,t];save();document.querySelector('#done').textContent=state.read.includes(t)?'✓ Read · Undo':'Mark as read'}
function notes(t){
 const c=bank[t]
 page(0,`<a class="back" href="#study">← All chapters</a><div class="eyebrow">Chapter ${pad(t+1)}</div><h1>${c.title}</h1><div class="actions">${link('drill/'+t,'Practice chapter')}${link('notes/'+((t+1)%8),'Next chapter →',true)}</div>
 ${c.notes.map(([title,body],i)=>`<article class="panel note"><div class="eyebrow">${pad(t+1)} / ${pad(i+1)}</div><h2>${esc(title)}</h2>${esc(body)}</article>`).join('')}
 <div class="actions"><button class="sec" id="done" onclick="toggleRead(${t})">${state.read.includes(t)?'✓ Read · Undo':'Mark as read'}</button>${link('drill/'+t,'Practice chapter →')}${link('notes/'+((t+1)%8),'Next chapter',true)}</div>`)
}
function practice(){page(1,`<div class="eyebrow">Question bank</div><h1>Practice by topic</h1><p>Choose an answer to see all four explanations. Missed questions go to Review.</p><div class="actions">${link('drill/mix','10 mixed questions →')}${link('review','Review mistakes',true)}</div><div class="section"></div>${chapters(true)}`,true)}
function mocks(){page(2,`<div class="eyebrow">Timed practice</div><h1>Mock exams</h1><p>50 questions · 60 minutes · 2 marks per correct answer · 40/100 to pass</p><p>These papers split the practice bank into four distinct sets. No penalty in these mocks. Your clock keeps running if you leave. Review all explanations after submission.</p><div class="grid">${[0,1,2,3].map(i=>{
 let r=state.results.find(x=>x.paper===i),active=state.mock?.paper===i
 return `<section class="panel"><h2>Paper ${pad(i+1)}</h2><p>${active?'In progress':r?'Last score '+r.score+'/100':'Ready to start'}</p>${active?link('exam','Resume →'):state.mock?'Finish your active paper first.':btn('start('+i+')',r?'Retake paper':'Start paper →','')}</section>`
}).join('')}</div>`,true)}
function make(rows,paper){return {items:mix(rows).map(x=>({id:x.id,order:mix([1,2,3,4])})),answers:{},pos:0,paper}}
function start(p){if(state.mock)return;state.mock=make(all.filter(x=>x.i%4===p),p);state.mock.end=Date.now()+3600000;save();location.hash='exam'}
function drill(k){
 if(state.drill?.key!==k){
 let rows=k==='mix'?mix(all).slice(0,10):all.filter(x=>k==='miss'?state.miss[x.id]:x.t===Number(k))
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
 if(mock){s.items.forEach(x=>record(x.id,s.answers[x.id]));delete state.mock;state.results.unshift(s);state.results.length=Math.min(12,state.results.length);s.pos=0;save();location.hash='result/0'}
 else{s.items.forEach(x=>record(x.id,s.answers[x.id]));delete state.drill;save();page(1,`<h1>Practice complete</h1><h2>${s.score/2} of ${s.items.length} correct</h2><p>Missed questions are ready for another attempt in Review.</p><div class="actions">${link('review','Review mistakes')}${link('practice','Practice again',true)}</div>`)}
}
function show(s){
 if(!s)return mocks()
 const result=s.score!==undefined,exam=s.end&&!result,n=s.pos,len=s.items.length,{id,order}=s.items[n],{q,t}=all.find(x=>x.id===id),a=s.answers[id],explain=result||(!exam&&a)
 let top=result?`<h2>Paper ${pad(s.paper+1)} · ${s.score}/100 · ${s.score>=40?'Pass':'Below 40'}</h2><p>${s.score/2} correct · ${Object.keys(s.answers).length-s.score/2} incorrect · ${len-Object.keys(s.answers).length} skipped</p>`:''
 const map=s.items.map((x,i)=>btn('jump('+i+')',i+1,(result?(s.answers[x.id]===1?'good':'bad'):s.answers[x.id]?'':'sec')+(i===n?' current':''))).join('')
 page(result?3:exam?2:1,top+`<div class="row"><span class="eyebrow">${exam?'Paper '+pad(s.paper+1):bank[t].title} · ${n+1} / ${len}</span><span id="timer"></span></div>
 <h2>${esc(q[0])}</h2>
 ${order.map((v,j)=>{let title='<b>'+'ABCD'[j]+'</b> '+esc(q[v]);return explain?`<div class="${v===1?'good':'bad'}">${title} <strong>· ${v===1?'Correct':'Incorrect'}${v===a?' · Your answer':''}</strong><small>${esc(q[v+4])}</small></div>`:btn('choose('+v+')',title,'opt'+(v===a?' chosen':''))}).join('')}
 ${explain?'<div class="hint"><strong>'+(a?(a===1?'Correct. ':'Review. '):'Skipped. ')+'</strong>'+esc(q[9])+'</div>':''}
 <div class="row section"><div class="actions">${n?btn('jump('+(n-1)+')','← Previous'):''}${n<len-1?btn('jump('+(n+1)+')','Next →',''):result?link('review','All results'):exam?'':btn('finish(current())','Finish practice','')}</div>${exam?btn('finish(current())','Submit paper'):link('notes/'+t,'Read notes',true)}</div>
 <small>${Object.keys(s.answers).length} of ${len} answered</small><div class="map">${map}</div>${!exam&&!result?btn('delete state.drill; save(); route()','Restart set'):''}`)
 if(exam){const tick=()=>{let left=Math.ceil((s.end-Date.now())/1000);if(left<=0){clearInterval(clock);finish(s);return}document.querySelector('#timer').textContent=pad(Math.floor(left/60))+':'+pad(left%60)};clock=setInterval(tick,500);tick()}
}
function review(){
 const n=Object.keys(state.miss).length
 page(3,`<h1>Review</h1><section class="panel"><h2>${n} to revisit</h2><p>Answer a missed question correctly to clear it from this list.</p>${n?link('drill/miss','Retry mistakes →'):link('practice','Start practice')}</section><h2>Recent papers</h2>${state.results.map((s,i)=>`<p><a href="#result/${i}">Paper ${pad(s.paper+1)} · ${s.score}/100 · Review answers →</a></p>`).join('')||'<p>No submissions yet. <a href="#mocks">Choose a mock exam</a></p>'}<small>Progress stays in this browser. The last 12 submissions are stored.</small>`)
}
function sources(){page(0,`<a href="#study">← Study</a><h1>Sources & exam format</h1>
<h2>What TU specifies</h2><p>The <a href="https://portal.tu.edu.np/notice/16246/1795166667.pdf">2083/84 admissions notice</a> specifies 50 multiple-choice questions based on bachelor’s Economics, 100 marks and a 40% pass threshold. See the <a href="https://portal.tu.edu.np/downloads/4yrsBA-syllabus_2024_03_14_10_37_09.pdf">BA subject list</a>. Check your admit card for current timing and marking rules.</p>
<h2>How the practice sets were built</h2><p>The 2016 Kirtipur model paper and two scanned collections of TU papers informed the one-hour format, worked calculations and Nepal questions. Each mock draws six questions from each of the first six chapters and seven from each remaining chapter. These proportions are for practice only.</p>
<p>The 15 distinct references included four microeconomics banks, seven macroeconomics resources including Lipsey and AP exercises, a statistics bank and three entrance collections. Three duplicate uploads were excluded. The questions and explanations here are original. External exercises informed concepts only, and unclear scan text was not treated as an answer key.</p>
<h2>Nepal reading list</h2><p>Use the <a href="https://old.npc.gov.np/en/category/periodic_plans">National Planning Commission</a> for plan dates, the <a href="https://data.nsonepal.gov.np/dataset/b6c3c19b-4b15-44bf-8653-1571e76dad14/resource/46e9357a-143c-4a70-98c9-c7a29aba7b70/download/nepal-living-standard-survey.pdf">Living Standards Survey</a> for national poverty and the <a href="https://www.wto.org/english/news_e/news04_e/wto_147members_23apr04_e.htm">WTO accession record</a> for membership.</p><p>Refresh changing figures from <a href="https://www.nrb.org.np/">Nepal Rastra Bank</a> and the <a href="https://mof.gov.np/">Ministry of Finance</a>. Record each figure’s date, units and source before memorising it.</p>`)}
function route(){
 if(state.mock&&state.mock.end<=Date.now()){finish(state.mock);return}
 let [path,k]=location.hash.slice(1).split('/')
 if(path==='drill'&&(bank[k]||['mix','miss'].includes(k)))return drill(k)
 if(path==='notes'&&bank[k])return notes(Number(k))
 if(path==='result')return show(state.results[k])
 if(path==='exam')return show(state.mock)
 return ({practice,mocks,review,sources,study}[path]||study)()
}
window.addEventListener('hashchange',route)
route()

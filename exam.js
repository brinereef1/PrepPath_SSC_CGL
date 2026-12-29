const formats=[
 {title:'Tier I',desc:'Reasoning, General Awareness, Quantitative Aptitude and English',sections:[['logic',25,15,20],['ga',25,15,20],['math',25,15,20],['eng',25,15,20]]},
 {title:'Tier II · Paper I',desc:'Session I with a separate Computer Knowledge score. Follow with the typing test.',sections:[['math',30,30,40],['logic',30,30,40],['eng',45,40,55],['ga',25,20,25],['pc',20,15,20]]},
 {title:'Tier II · Paper II',desc:'Statistics for JSO and Statistical Investigator candidates',sections:[['stat',100,120,160]]},
 {title:'Tier II · Paper III',desc:'40 Finance and Accounts questions plus 60 Economics and Governance questions',sections:[['finance',100,120,160]]}
]
let examState=null,typingOn=false
const timeStr=sec=>Math.floor(sec/60).toString().padStart(2,'0')+':'+(sec%60).toString().padStart(2,'0')
const optionsFor=(s,c='')=>Object.values(bank).filter(q=>!q.dailyOnly&&(s==='mixed'?core.includes(q.subject):q.subject===s)&&(!c||catalog[q.key].chapter===c))
function practicePage(){
 const k=part&&Object.hasOwn(groups,part)&&part!=='dest'?part:'mixed'
 return `<section class="panel dailyPanel">${dailyCard()}</section><div class="split first"><section class="panel"><h2>Build a practice set</h2><p>Work at your own pace. Check each answer and read the explanation before moving on.</p>
 <label>Subject<select id="ps" onchange="adjustPractice()">${subjectOptions(k)}</select></label><label id="chapterlabel">Chapter<select id="ch" onchange="adjustSize()"></select></label><label>Questions<select id="size"></select></label>${action('Start practice','beginPractice()','primary','play')}</section>
 <div class="stack"><div class="panel pastel"><div class="eyebrow">${icon('practice')} Practice accuracy</div><h1>${user.answered?Math.round(100*user.right/user.answered)+'%':'—'}</h1><p>${user.right} right out of ${user.answered} attempts in lessons, challenges and practice</p>${link('Mistake book ('+user.miss.length+')','errors','textlink')}</div>
 <div class="panel"><div class="eyebrow">Tier II · Session II</div><h2>Data Entry Speed Test</h2><p>Train with a timed passage and review your typing errors.</p>${link('Typing practice','typing','secondary','dest')}</div></div></div>
 <section class="panel"><h2>Timed subject drills</h2><p>Try one subject under Tier I conditions. You can flag questions and return to them before the timer ends.</p><div class="flex wrap">${core.map(k=>action(short[k],"launchMock(0,'"+k+"')",'secondary')).join('')}</div></section>`
}
function adjustPractice(){
 let s=$('ps').value
 $('chapterlabel').hidden=s==='mixed'
 $('ch').innerHTML='<option value="">All chapters</option>'+[...new Set((groups[s]||[]).map(u=>u.chapter))].map(c=>'<option>'+html(c)+'</option>').join('')
 adjustSize()
}
function adjustSize(){
 let n=optionsFor($('ps').value,$('ch').value).length
 $('size').innerHTML=[...new Set([5,10,20,25,50,n].filter(v=>v<=n))].map(v=>`<option value="${v}" ${v===10?'selected':''}>${v} questions</option>`).join('')
}
function testPage(){
 return `<div class="panel pastel"><div class="eyebrow">SSC CGL 2026</div><h1>Timed mock tests</h1><p>Each subject closes when its timer ends. Wrong answers cost marks. You can leave a question blank for zero marks. Each test draws from the practice bank.</p>${action(user.pace?'Compensatory timings':'Standard timings','settingsPop()','textlink','clock')}</div>
 <div class="grid">${formats.map((t,i)=>`<section class="panel"><h2>${t.title}</h2><p>${t.desc}</p><div class="flex wrap meta">${icon('tests',18)} ${t.sections.reduce((n,x)=>n+x[1],0)} questions ${icon('clock',18)} ${t.sections.reduce((n,x)=>n+x[user.pace?3:2],0)} min</div>${action('View instructions','launchMock('+i+')','secondary')}</section>`).join('')}</div>
 <div class="panel flex apart wrap"><div><h2>Tier II · DEST</h2><p>Typing · ${user.pace?20:15} minutes</p></div>${link('Open typing test','typing','primary','dest')}</div>
 <h2 class="spaced">Test history</h2><div class="panel">${user.history.filter(r=>r.mock).slice(0,25).map(r=>`<a href="#result/${r.id}" class="unit"><div class="grow"><b>${r.title}</b><p class="small">${new Date(r.id).toLocaleString('en-IN')}</p></div><b>${r.score} / ${r.max}</b>${icon('tests')}</a>`).join('')||'<p>Completed tests and their solutions will appear here.</p>'}</div>`
}
function launchMock(i,only=''){
 const t=formats[i],set=t.sections.filter(([s])=>!only||s===only)
 popup(t.title+(only?' · '+short[only]:''),`<p>${i===1?'Earn 3 marks for a correct answer and lose 1 for a wrong answer. Computer Knowledge is qualifying and reported separately.':'Earn 2 marks for a correct answer and lose 0.5 for a wrong answer.'} Blanks score zero.</p>${set.map(([s,n,a,b])=>`<div class="flex apart unit"><b>${short[s]||'Finance and Economics'}</b><span class="small">${n} questions · ${user.pace?b:a} min</span></div>`).join('')}<p>The clock keeps running if you leave this tab. Finishing a section locks its answers. This practice test uses original English questions.</p>${action('Start timed test',"startTimed("+i+",'"+only+"')",'primary','clock')}`)
}
function mockSet(s,n){
 if(s==='finance')return [...mockSet('fin',40),...mockSet('eco',60)]
 if(s==='eng'&&n===45){
  const fixed=groups.eng.filter(u=>u.title==='Cloze passages'||u.no>=28).flatMap(u=>u.quiz)
  return [...shuffle(optionsFor(s).filter(q=>!fixed.includes(q))).slice(0,n-fixed.length),...fixed]
 }
 let pool=optionsFor(s)
 if(s==='math'&&n===25)pool=pool.filter(q=>![37,38].includes(catalog[q.key].no))
 return shuffle(pool).slice(0,n)
}
function startTimed(i,only){
 const t=formats[i],parts=t.sections.filter(([s])=>!only||s===only).map(([s,n,a,b])=>({name:short[s]||'Finance and Economics',limit:(user.pace?b:a)*60,qs:mockSet(s,n)}))
 begin(t.title+(only?' · '+short[only]:''),parts,{mock:true,format:i,returnTo:only?'practice':'tests'})
}
function beginLesson(k){const u=catalog[k];begin(u.title,[{name:'Lesson quiz',qs:u.quiz}],{lesson:k,returnTo:'lesson/'+k})}
function beginPractice(){let s=$('ps').value,qs=shuffle(optionsFor(s,$('ch').value)).slice(0,+$('size').value);begin('Practice',[{name:short[s]||'Mixed practice',qs}],{returnTo:'practice/'+s,mixed:s==='mixed'})}
function beginRetry(){begin('Mistake book',[{name:'Retry',qs:user.miss.map(id=>bank[id])}],{returnTo:'errors'})}
function persist(){try{if(examState)sessionStorage.setItem('ppSession',JSON.stringify(examState));else sessionStorage.removeItem('ppSession')}catch{}}
function begin(title,parts,ext){
 const sections=parts.map(p=>({name:p.name,limit:p.limit,items:p.qs.map(q=>({id:q.id,order:shuffle([0,1,2,3]),pick:null,flag:false,checked:false}))}))
 examState={title,sections,section:0,pos:0,end:Date.now()+1000*(parts[0].limit||0),...ext}
 persist();go('session')
}
try{if(location.hash==='#session')examState=JSON.parse(sessionStorage.getItem('ppSession')||'null')}catch{}
function sessionPage(){return '<div id="question"></div>'}
function current(){let e=examState,s=e.sections[e.section],item=s.items[e.pos];return {e,s,item,q:bank[item.id]}}
function drawQuestion(){
 const {e,s,item,q}=current(),last=e.pos===s.items.length-1,finish=e.section===e.sections.length-1,answered=s.items.filter(i=>i.pick!==null).length
 let isRight=item.pick===0,checked=item.checked
 $('question').innerHTML=`<div class="testtop"><div><span class="eyebrow">${html(e.title)}</span><h2>${html(e.daily?catalog[q.key].title:s.name)}</h2></div>
 <div class="flex">${e.mock?`<b class="timer" id="count">${timeStr(Math.max(0,Math.ceil((e.end-Date.now())/1000)))}</b>`:''}${action('Exit','exitSession()','secondary')}</div></div>
 <div class="testlayout ${e.mock?'':'solo'}"><section class="panel"><div class="flex apart"><b class="small">Question ${e.pos+1} of ${s.items.length}</b>${e.mock?action(item.flag?'Flagged':'Flag','toggleFlag()','textlink','flag'):''}</div>
 ${bar(e.daily?answered/s.items.length*100:(e.pos+(checked?1:0))/s.items.length*100)}
 <div class="prompt">${html(q.prompt)}</div>
 <div class="options">${item.order.map((idx,i)=>`<button onclick="choose(${idx})" aria-pressed="${idx===item.pick}" class="choice ${checked?idx===0?'correct':idx===item.pick?'wrong':'':idx===item.pick?'chosen':''}" ${checked?'disabled':''}><span>${'ABCD'[i]}</span><div class="grow">${html(q.options[idx])}</div>${checked&&idx===0?icon('check'):checked&&idx===item.pick?icon('x'):''}</button>`).join('')}</div>
 ${checked?`<div class="feedback ${isRight?'':'bad'}"><b>${isRight?'Correct':'Look at this step again'}</b><p>${html(q.why)}</p></div>`:''}
 ${e.daily?dailyControls(e,s):`<div class="flex spaced wrap apart">${e.mock?`<div class="flex">${e.pos?action('Previous','pickQuestion('+(e.pos-1)+')','secondary'):''}${action('Clear','choose(null)','textlink')}</div>${action(last?(finish?'Submit test':'Finish subject'):'Next',last?'confirmSection()':'pickQuestion('+(e.pos+1)+')')}`:`<span class="small">${short[q.subject]}</span>${checked?action(last?'See results':'Next question',last?'complete()':'pickQuestion('+(e.pos+1)+')'):`<button class="primary" onclick="checkChoice()" ${item.pick===null?'disabled':''}>Check answer</button>`}`}</div>`}
 </section>${e.mock?`<aside class="panel navigator"><h3>Subject ${e.section+1} of ${e.sections.length}</h3><p class="small">${answered} answered · ${s.items.filter(i=>i.flag).length} flagged</p><div class="palette">${s.items.map((it,i)=>`<button class="${it.pick!==null?'filled':''} ${e.pos===i?'current':''} ${it.flag?'flagged':''}" onclick="pickQuestion(${i})">${i+1}</button>`).join('')}</div>${action(finish?'Submit test':'Finish subject','confirmSection()','secondary')}</aside>`:''}</div>`
 persist()
}
function pickQuestion(n){examState.pos=n;drawQuestion();window.scrollTo(0,0)}
function toggleFlag(){const {item}=current();item.flag=!item.flag;drawQuestion()}
function choose(idx){let {item}=current();if(!item.checked){item.pick=idx;drawQuestion()}}
function record(it){
 if(it.pick===null)return
 if(it.pick===0)user.miss=user.miss.filter(x=>x!==it.id)
 else if(!user.miss.includes(it.id))user.miss.push(it.id)
}
function checkChoice(){
 const {item}=current();if(item.checked||item.pick===null)return
 item.checked=true;user.answered++;if(item.pick===0)user.right++
 record(item);active();drawQuestion();document.querySelector('.feedback')?.scrollIntoView({block:'nearest'})
}
function confirmSection(){
 const {e,s}=current(),finish=e.section===e.sections.length-1
 popup(finish?'Submit test?':'Finish this subject?',`<p>You have ${s.items.filter(i=>i.pick===null).length} unanswered questions and ${s.items.filter(i=>i.flag).length} flagged for review. You cannot change these answers afterwards.</p><div class="flex wrap">${action('Keep working','closePop()','secondary')}${action(finish?'Submit test':'Start next subject','advanceSection()')}</div>`)
}
function advanceSection(expired=false){
 closePop()
 if(++examState.section>=examState.sections.length){complete();return}
 const e=examState;e.pos=0;e.end=(expired?e.end:Date.now())+1000*e.sections[e.section].limit;drawQuestion();window.scrollTo(0,0)
}
function exitSession(){popup('Leave this session?',`<p>${examState.daily?'Leaving discards these answers. You can restart the challenge today.':examState.mock?'This attempt will be discarded. Only a submitted test receives a score.':'Checked answers are saved. Finish the whole quiz to record completion.'}</p><div class="flex">${action('Keep going','closePop()')}${action('Leave','abandon()','secondary')}</div>`)}
function abandon(){let t=examState.returnTo;examState=null;persist();go(t)}
function complete(){
 const e=examState,items=e.sections.flatMap(x=>x.items),id=Math.max(Date.now(),(user.history[0]?.id||0)+1),value=e.mock?e.format===1?3:2:1,penalty=e.mock?e.format===1?1:0.5:0
 let results=e.sections.map(s=>{
  const ok=s.items.filter(v=>v.pick===0).length,bad=s.items.filter(v=>v.pick>0).length
  return {name:s.name,ok,bad,blank:s.items.length-ok-bad,score:ok*value-bad*penalty,max:s.items.length*value}
 })
 if(e.mock)items.forEach(record)
 let scored=e.format===1?results.slice(0,4):results
 let r={id,title:e.title,results,score:scored.reduce((a,x)=>a+x.score,0),max:scored.reduce((a,x)=>a+x.max,0),items:items.map(it=>[it.id,it.pick]),mock:e.mock,format:e.format,lesson:e.lesson,back:e.returnTo}
 if(e.daily){
  r.daily=e.daily
  for(const it of items){record(it);user.answered++;if(it.pick===0)user.right++}
 }
 if(e.lesson){trackStudy(e.lesson);user.done[e.lesson]??=day();user.studied[e.lesson]=r.score/r.max}
 if(e.mixed&&items.length>=10)user.practiceDays[day()]=true
 user.history.unshift(r);user.history=user.history.slice(0,100);active();examState=null;persist();go('result/'+id)
}
function revisionList(r){
 if(!r.mock)return ''
 const missed={}
 for(const [id,pick] of r.items){
  if(pick===0)continue
  const u=catalog[bank[id].key]
  missed[u.key]=(missed[u.key]||0)+1
 }
 const keys=Object.keys(missed).sort((a,b)=>missed[b]-missed[a]).slice(0,4)
 if(!keys.length)return ''
 return '<section class="panel"><h2>What to revise first</h2><p class="small">Lessons with the most wrong or blank answers in this attempt.</p>'+keys.map(k=>row(catalog[k],short[catalog[k].subject]+' · '+missed[k]+' missed')).join('')+'</section>'
}
function resultPage(id){
 let r=user.history.find(x=>x.id===+id)
 if(!r)return empty('This result is unavailable','Your most recent sessions are kept in this browser.','tests','Mock tests')
 let unit=catalog[r.lesson],next=unit&&groups[unit.subject][unit.no],bad=r.items.filter(([id,pick])=>pick>0).length
 return `<div class="panel pastel"><div class="eyebrow">${r.lesson?'Lesson complete':r.daily?'Daily challenge complete':r.mock?'Mock test result':'Practice complete'}</div><h1>${html(r.title)} · ${r.score} / ${r.max}</h1>
 ${r.format===1?'<p>Computer Knowledge is shown separately below and is excluded from the 390 merit marks.</p>':''}
 <p>${bad?bad+' incorrect. Review the solutions below or retry from your mistake book.':r.daily?'Every answer was correct. Open a question below to review the reasoning.':'No incorrect answers. Check below for any skipped questions.'}</p>
 <div class="flex wrap">${unit?link('Review lesson','lesson/'+unit.key,'secondary')+action('Try again',"beginLesson('"+unit.key+"')",'secondary')+link(unit.subject==='dest'?'Typing practice':next?'Next lesson':'Study plan',unit.subject==='dest'?'typing':next?'lesson/'+next.key:'plan','primary'):link('Back to '+(r.daily?'challenge':r.mock?'tests':'practice'),r.back,'primary')}${bad?link('Mistake book','errors','secondary'):''}${r.format===1?link('Start DEST','typing','primary'):''}</div></div>
 <div class="panel">${r.results.map(s=>`<div class="unit apart"><div><h3>${s.name}</h3><p class="small">${s.ok} correct · ${s.bad} wrong · ${s.blank} blank</p></div><b>${s.score} / ${s.max}</b></div>`).join('')}</div>
 ${revisionList(r)}${dailyBreakdown(r)}${unit?'<section class="panel dailyPanel">'+dailyCard()+'</section>':''}
 <div class="sectionTitle"><h2>Review answers</h2><label class="flex"><input type="checkbox" onchange="document.getElementById('review').classList.toggle('missOnly',this.checked)">Missed only</label></div>
 <div class="panel" id="review">${r.items.map(([id,pick],j)=>{let q=bank[id];return `<details class="${pick===0?'rightOne':'notRight'}"${r.daily&&pick!==0?' open':''}><summary>${j+1}. ${html(q.prompt)} ${icon(pick===0?'check':pick===null?'clock':'x',18)}</summary><p>Your answer · ${pick===null?'Skipped':html(q.options[pick])}</p><b>Correct answer · ${html(q.answer)}</b><p>${html(q.why)}</p>${link('Study '+html(catalog[q.key].title),'lesson/'+q.key,'textlink')}</details>`}).join('')}${r.items.every(x=>x[1]===0)?'<p class="noneMiss">You answered every question correctly.</p>':''}</div>`
}
setInterval(()=>{
 if(examState?.mock&&page==='session'){
  while(examState&&Date.now()>=examState.end)advanceSection(true)
  if(examState&&$('count'))$('count').textContent=timeStr(Math.max(0,Math.ceil((examState.end-Date.now())/1000)))
 }
 if(typingOn)updateTyping()
},350)

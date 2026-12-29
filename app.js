add('dest','Keyboard skills','Getting started with DEST','The Data Entry Speed Test asks you to type a printed passage into a computer. Work on accurate copying first, then build speed. A full practice passage here is about 2,000 characters long.',['Use a physical keyboard. Rest your index fingers on F and J and keep both thumbs near the space bar.','Look a few words ahead. Copy spaces, punctuation, numbers and capitals exactly. Correct errors with Backspace.','Aim for roughly 134 characters each minute to reach 2,000 in 15 minutes. Review any differences before time runs out.'],'The practice score is an estimate. SSC uses its own evaluation rules. Complete this lesson, then run a timed typing drill in Practice.',[['What pace would cover 2,000 characters in 15 minutes?','About 134 characters a minute','75 characters a minute','200 words a minute','20 characters a minute','Divide 2,000 by 15. The result is about 133.3 characters a minute.'],['Which part of the passage should you copy?','All text, punctuation and spacing','Only the long words','Only letters and numbers','Only the first sentence','Accurate data entry preserves what appears in the source.']],['5 minutes','≈667 keys','10 minutes','≈1,333 keys','15 minutes','≈2,000 keys'])
const pages={home:['Dashboard','home'],plan:['Study plan','plan'],subjects:['Subjects','book'],practice:['Practice','practice'],tests:['Mock tests','tests'],saved:['Bookmarks','saved'],errors:['Mistake book','errors'],cards:['Flashcards','cards'],guide:['Exam guide','guide'],settings:['Settings','settings'],daily:['Daily challenge','bolt']}
const goalNames={common:'All common papers',stat:'Statistics posts',finance:'Audit and accounts posts',all:'All papers'}
let page='',part='',third='',tier=1
const picked=()=>[...common,...({common:[],stat:['stat'],finance:['fin','eco'],all:extras}[user.goal])]
const pathway=()=>{let out=[];for(let set of [core,['pc','dest'],picked().slice(6)])for(let j=0;j<Math.max(0,...set.map(k=>groups[k].length));j++)for(let k of set)if(groups[k][j])out.push(groups[k][j]);return out}
function nextUnit(){let path=pathway(),u=catalog[user.last];return (u&& !user.done[u.key]&&path.includes(u)?u:path.find(x=>!user.done[x.key]))||path[0]}
function duration(u){
 const words=[u.concept,...u.steps,u.tip,basics[u.key].body,...Object.values(teaching[u.key]||{}).flat()].join(' ').split(/\s+/).length
 return Math.ceil(words/140+1+u.quiz.length*.8)
}
function menu(t){document.body.classList.toggle('menuOpen',t)}
function nav(){
 let mapped={subject:'subjects',lesson:'subjects',typing:'practice',result:'tests'}[page]||page
 let navlink=(key)=>link(pages[key][0]+(key==='errors'&&user.miss.length?'<small>'+user.miss.length+'</small>':''),key,'navlink '+(mapped===key?'selected':''),pages[key][1])
 $('sidebar').innerHTML=`<div class="brandline"><a class="brand" href="#home"><img alt="" src="mark.svg">PrepPath</a><button class="mobi icon" aria-label="Close menu" onclick="menu(false)">${icon('x')}</button></div>
 <button class="courseSwitch" onclick="settingsPop()">${icon('cap',23)} SSC CGL 2026 ${icon('chev',17)}</button>
 <nav>${Object.keys(pages).slice(0,5).map(navlink).join('')}${navlink('daily')}<div class="caption">REVISION</div>${Object.keys(pages).slice(5,8).map(navlink).join('')}</nav><div class="foot">${navlink('guide')}${navlink('settings')}</div>`
 const title=pages[page]?.[0]||{lesson:'Lesson',subject:'Subjects',typing:'Typing practice',result:'Test review',session:'Practice session'}[page]||'Dashboard'
 const streakIcon='<svg width="23" height="26" viewBox="0 0 24 28" aria-hidden="true"><path fill="#fa7a27" d="M10 1C12 8 3 9 3 17a9 9 0 0 0 18 0c0-4-1-7-4-9 0 3-1 4-2 4C16 6 13 3 10 1"/><path fill="#ffcc4a" d="M12 13c.5 4-4 5-4 9 0 5 8 5 8 0 0-4-2-5-4-9"/></svg>'
 $('top').innerHTML=`<div class="flex"><button class="mobi icon" aria-label="Open menu" onclick="menu(true)">${icon('menu',25)}</button><div class="pageName">${title}</div></div><div class="right"><button class="searchBtn" aria-label="Search lessons" onclick="searchPop()">${icon('search',20)} <span>Search lessons...</span><kbd>Ctrl K</kbd></button><button class="streak" onclick="go('plan')" aria-label="Study streak, ${streak()} days">${streakIcon} <b>${streak()}</b> <span>day streak</span></button>${themeButton()}<button class="avatar" aria-label="Profile and study settings" onclick="settingsPop()">${html(user.name?user.name.trim().slice(0,1).toUpperCase():'B')}</button></div>`
}
function bookmark(k){
 const has=user.saved.includes(k)
 user.saved=has?user.saved.filter(x=>x!==k):user.saved.concat(k);save();$('booktoggle').innerHTML=bookButton(k);toast(has?'Bookmark removed':'Lesson bookmarked')
}
function bookButton(k){const on=user.saved.includes(k);return action(on?'Bookmarked':'Bookmark',"bookmark('"+k+"')",on?'secondary saved':'secondary','saved')}
function jumpTo(id){
 const target=$(id)
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'start'})
}
function showStep(button,all=false){
 const box=button.closest('.walk')
 const steps=Array.from(box.querySelectorAll('li[hidden]'))
 const next=all?steps:steps.slice(0,1)
 next.forEach(li=>li.hidden=false)
 if(all||steps.length<=1){
  box.querySelector('.stepButtons').hidden=true
  box.querySelector('.pitfall').hidden=false
  box.querySelector('.pitfall').focus({preventScroll:true})
 }
 if(next.length)next[0].scrollIntoView({block:'nearest'})
}
function lessonBody(u){
 const c=teaching[u.key], foundation=basics[u.key]
 const menu=[['The idea','idea'],['Examples','examples'],['Try it','tryThis'],['Quiz','quizStart']]
 return `<nav class="lessonLinks" aria-label="Jump within lesson">${menu.map(([t,id])=>action(t,"jumpTo('"+id+"')",'')).join('')}</nav>
 <section class="explain" id="idea" tabindex="-1">
 <div class="basics"><div class="eyebrow">${icon('bulb',18)} Start with the basics</div><h2>${html(foundation.heading)}</h2><p>${html(foundation.body)}</p></div>
 <p class="lead">${html(u.concept)}</p>
 <h2>${html(c.heading)}</h2><p>${html(c.intro)}</p><p>${html(c.why)}</p>
 ${visual(u)}</section>
 <section id="examples" class="examples" tabindex="-1">
 <h2>Worked example</h2><ol class="steps">${u.steps.map(t=>'<li>'+html(t)+'</li>').join('')}</ol>
 <div class="walk"><h2>Work through another example</h2>
 <p class="problem">${html(c.problem)}</p>
 <ol class="steps" aria-live="polite">${c.steps.map((step,i)=>'<li'+(i?' hidden':'')+'>'+html(step)+'</li>').join('')}</ol>
 <div class="stepButtons flex wrap">${action('Show next step','showStep(this)','secondary')}${action('Show all steps','showStep(this,true)','textlink')}</div>
 <div class="pitfall" tabindex="-1" hidden><b>Watch out</b><p>${html(c.trap)}</p></div></div></section>
 <div class="tip">${icon('bulb',23)}<div><b>Exam tip</b><p>${html(u.tip)}</p></div></div>
 <section class="quickTry" id="tryThis" tabindex="-1"><div class="eyebrow">${icon('practice',20)} Try it yourself</div>
 <p class="problem">${html(c.question)}</p>
 <details><summary>Check your reasoning</summary><p>${html(c.solution)}</p></details>
 </section>`
}
function lesson(u){
 user.last=u.key;save()
 const k=u.subject,l=groups[k],prev=l[u.no-2],next=l[u.no]
 return `<div class="reader"><div class="flex apart wrap">${link(short[k],'subject/'+k,'textlink','book')}<div id="booktoggle">${bookButton(u.key)}</div></div>
 <article class="panel"><div class="eyebrow">Lesson ${u.no} of ${l.length} · ${html(u.chapter)}</div><h1>${html(u.title)}</h1>
 ${lessonBody(u)}
 ${k==='ga'&&u.no>=32&&u.no<=35?link('Current affairs sources & notebook','subject/ga/news','textlink'):''}
 <div id="quizStart" tabindex="-1" class="flex apart wrap spaced"><div><h2>${user.done[u.key]?'Lesson complete':'Check your understanding'}</h2><p class="small">${u.quiz.length} questions with explanations</p></div>${action(user.done[u.key]?'Try again':'Start lesson quiz',"beginLesson('"+u.key+"')",'primary','practice')}</div><div id="dailyInclude">${lessonDaily(u)}</div></article>
 <div class="flex apart wrap">${prev?link('Previous lesson','lesson/'+prev.key,'secondary'):''}${k==='dest'?link('Typing practice','typing','primary'):next?link('Next lesson','lesson/'+next.key,'secondary'):link('Back to subjects','subjects','secondary')}</div></div>`
}
function empty(title,text,to='subjects',cta='Explore subjects'){return `<div class="panel empty">${icon('book',38)}<h2>${title}</h2><p>${text}</p>${link(cta,to,'primary')}</div>`}
function libraryPage(){
 if(page==='saved')return user.saved.length?'<div class="panel"><h2>Saved lessons</h2>'+user.saved.slice().reverse().map(k=>row(catalog[k])).join('')+'</div>':empty('Save a lesson for later','Use the bookmark button on a lesson to keep it here.')
 if(!user.miss.length)return empty('Your mistake book is clear','Questions you get wrong appear here. Answer them correctly on your next try to clear them.','practice','Start practice')
 return `<div class="panel"><div class="flex apart wrap"><h2>${user.miss.length} questions to revisit</h2>${action('Retry mistakes','beginRetry()')}</div><p>Answer correctly to remove a question. Open a question below to see the solution.</p>
 ${user.miss.map(id=>bank[id]).map(q=>`<details><summary>${html(q.prompt)}</summary><p><b>${html(q.answer)}</b> · ${html(q.why)}</p>${link('Review '+html(catalog[q.key].title),'lesson/'+q.key,'textlink')}</details>`).join('')}</div>`
}
let deck=[],fi=0
function subjectOptions(v='mixed',includeTyping=false){return [['mixed','Mixed · Four core subjects'],...Object.entries(short)].filter(([k])=>includeTyping||k!=='dest').map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('')}
function makeDeck(k){
 fi=0
 deck=k==='notes'?user.notes.map(([q,a])=>({prompt:q,answer:a})):shuffle(Object.values(bank).filter(q=>!q.dailyOnly&&(k==='mixed'?core.includes(q.subject):q.subject===k))).slice(0,20)
 if($('flash'))showCard()
}
function cardsPage(){
 makeDeck('mixed')
 return `<div class="reader"><div class="flex apart wrap"><h2>Recall the answer</h2><select class="auto" aria-label="Choose a flashcard deck" onchange="makeDeck(this.value)">${subjectOptions()}${user.notes.length?'<option value="notes">My current affairs notes</option>':''}</select></div><div id="flash"></div></div>`
}
function showCard(show=false){
 let q=deck[fi]
 $('flash').innerHTML=`<div class="panel flash"><div class="eyebrow">${q.subject?short[q.subject]:'Notes'} · ${fi+1} / ${deck.length}</div><h2>${html(q.prompt)}</h2>${show?`<div class="answer"><h2>${html(q.answer)}</h2><p>${html(q.why)}</p>${q.key?link('Open lesson','lesson/'+q.key,'textlink'):''}</div>`:action('Show answer','showCard(true);active()','primary')}</div><div class="flex apart">${action('Previous','fi=(fi+deck.length-1)%deck.length;showCard()','secondary')}${action('Shuffle','deck=shuffle(deck);fi=0;showCard()','textlink')}${action(fi===deck.length-1?'Restart':'Next card','fi=(fi+1)%deck.length;showCard()','secondary')}</div>`
}
function guide(){
 return `<div class="panel pastel"><div class="eyebrow">SSC CGL 2026</div><h1>How the exam works</h1><p>Tier I is the first screening round. Shortlisted candidates take Tier II. Everyone takes Paper I and some posts also need a specialist paper.</p><a class="textlink" href="${source}#page=25" target="_blank" rel="noopener">Official SSC notice · sections 13 and 16</a></div>
 <section class="panel prose"><h2>Start from scratch</h2><p>Set your target post and a small daily goal. Start with number systems, word pairs, basic sentences and history. Read the examples aloud, then solve the lesson quiz without looking. If you miss a question, review the method tomorrow.</p>
 <h2>Tier I · 100 questions</h2><p>Study Reasoning, General Awareness, Quantitative Aptitude and English. You have 15 minutes per subject for 25 questions each. Correct answers earn 2 marks. A wrong answer costs 0.5 marks and a blank earns zero.</p>
 <h2>Tier II · Paper I</h2><p>Session I has separate timers for each subject. A right answer earns 3 marks and a wrong one costs 1 mark. Qualify each section. The first two sections contribute up to 390 marks to merit. Computer Knowledge is scored separately for qualification.</p>
 <div class="examtable">${[['Subject','Questions','Minutes'],['Mathematics','30','30'],['Reasoning','30','30'],['English','45','40'],['General Awareness','25','20'],['Computer Knowledge','20','15']].map(([t,q,m])=>`<div><b>${t}</b><span>${q}</span><span>${m}</span></div>`).join('')}</div>
 <p>Session II is a qualifying Data Entry Speed Test (DEST) of about 2,000 key depressions in 15 minutes. Some posts require higher qualifying standards. Check the official notice for exemptions and compensatory time.</p>
 <h2>Tier II · Specialist papers</h2><p>Paper II covers Statistics for Junior Statistical Officer and Statistical Investigator Grade II posts. Paper III covers Finance and Accounts (80 marks) plus Economics and Governance (120 marks) for Assistant Audit Officer and Assistant Accounts Officer posts. Each is 100 questions in 120 minutes with +2 for a correct answer and −0.5 for an error.</p>
 <h2>Before exam day</h2><p>Use a real keyboard for DEST. Revise your mistakes, then take timed mocks under exam conditions. Check the <a href="https://ssc.gov.in/" target="_blank" rel="noopener" class="textlink">SSC website</a> for notices, eligibility, post-specific requirements, admission documents and updates. Practice scores are raw marks. Official cut-offs and normalisation can vary.</p>
 <p>PrepPath is an independent English-language study site. Questions are original practice items and can recur across sessions. Supplement the selected current affairs lessons with recent news and official previous papers.</p>
 <div class="flex wrap">${link('Open study plan','plan','primary')}${link('View syllabus','subjects','secondary')}</div></section>`
}
function go(to){closePop();if(location.hash==='#'+to)render();else location.hash=to}
function render(scroll=true){
 let args=location.hash.slice(1).split('/')
 if(examState&&args[0]!=='session'){history.replaceState(null,'','#session');args=['session']}
 if(typingOn&&args[0]!=='typing'){history.replaceState(null,'','#typing');args=['typing']}
 ;[page,part,third]=args
 if(page==='lesson'&&!catalog[part]||page==='subject'&&!groups[part]||page==='session'&&!examState)page='home'
 menu(false);closePop()
 const handlers={home,daily:challengePage,plan:planPage,subjects:subjectsPage,subject:()=>subjectPage(part),lesson:()=>lesson(catalog[part]),settings:()=>'<div class="panel reader"><h2>Profile and study plan</h2>'+settings()+'</div>',saved:libraryPage,errors:libraryPage,guide,cards:cardsPage,practice:practicePage,tests:testPage,session:sessionPage,result:()=>resultPage(part),typing:typingPage}
 if(!Object.hasOwn(handlers,page))page='home'
 document.body.classList.toggle('focusMode',page==='session'||typingOn)
 nav()
 $('content').innerHTML=handlers[page]()
 if(scroll)window.scrollTo(0,0)
 if(page==='cards')showCard()
 if(page==='lesson' && labs[part]){
  const unit=catalog[part], slider=$('lab')
  const update=()=>activateVisual(unit)
  slider.oninput=update
  slider.onchange=update
  update()
 }
 if(page==='session')drawQuestion()
 if(page==='practice')adjustPractice()
 if(page==='subject'&&third==='news')$('news')?.scrollIntoView()
 document.title=(page==='lesson'?catalog[part].title:pages[page]?.[0]||'SSC CGL')+' · PrepPath'
}
window.addEventListener('hashchange',()=>render())
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchPop()}if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.getAttribute('href')?.startsWith('#')){closePop();menu(false)}})
$('modal').addEventListener('click',e=>{if(e.target===$('modal')&&e.target.getBoundingClientRect().top>e.clientY)closePop()})
function subjectCard(k){
 const p=progress(groups[k])
 return `<a href="#subject/${k}" class="subjectCard ${k}"><div class="picture">${art(k)}</div><div class="cardtext"><h3>${short[k]}</h3><div class="apart small flex"><span>${p.n} of ${p.total} ${p.total===1?"lesson":"lessons"}</span><b>${p.p}%</b></div>${bar(p.p)}</div></a>`
}
function subjectsRow(){return `<div class="sectionTitle"><h2>Subjects</h2><div class="seg" aria-label="Filter subjects">${[1,2].map(i=>action('Tier '+(i===1?'I':'II'),'tier='+i+';render(false)',tier===i?'on':'')).join('')}</div></div>
<div class="subjectGrid">${(tier===1?core:[...common,...extras]).map(subjectCard).join('')}</div>`}
function home(){
 let u=nextUnit(),p=progress(pathway()),started=user.last||p.n
 let name=u.key==='math1'?'Number systems':u.title
 return `<section class="hero"><div class="heroin">
 <div class="eyebrow">${icon('book',18)} ${started?'Continue learning':'Start here'} <i></i> Lesson ${u.no}</div>
 <h1>${html(name)}</h1><p>${u.key==='math1'?'Get to know whole numbers, integers and fractions on an interactive number line.':html(u.chapter+' · '+courses[u.subject])}</p>
 <div class="flex buttons">${link(started?'Continue lesson':'Start learning','lesson/'+u.key,'primary','play')}<span class="meta">${icon('clock',17)} ${duration(u)} min</span></div></div></section>
 ${subjectsRow()}
 <div class="lower"><section class="panel today"><div class="sectionTitle"><h2>Today’s plan</h2>${link('View plan','plan','textlink')}</div>${todayRows()}</section>
 <section class="panel"><div class="sectionTitle"><h2>My progress</h2>${icon('chart',22)}</div><div class="progressline">${ring(p.p,88)}<div><b>${p.n} of ${p.total} lessons</b><p class="small">${goalNames[user.goal]}</p></div></div>${link('See full syllabus','subjects','textlink')}</section></div>`
}
function row(u,meta='',done=user.done[u.key]){
 return `<a class="unit" href="#lesson/${u.key}"><div class="mini ${u.subject}">${done?icon('check'):art(u.subject)}</div><div class="grow"><b>${html(u.title)}</b><p class="small">${html(meta||short[u.subject]+' · '+u.chapter)}</p></div>${user.saved.includes(u.key)?icon('saved',17,true):''}<span class="meta">${done?'Done':duration(u)+' min'}</span></a>`
}
function todayList(){
 const a=pathway(),done=a.filter(u=>user.done[u.key]===day()),next=nextUnit(),remaining=a.filter(u=>u!==next&&!user.done[u.key])
 return [...done,...(user.done[next.key]?[]:[next]),...remaining].slice(0,Math.max(done.length,user.daily))
}
function todayRows(){let l=todayList();return (l.length?l.map(u=>row(u,short[u.subject])).join(''):'<p>All lessons completed. Try a full mock test.</p>')+dailyCard()}
function planPage(){
 const p=progress(pathway()),todo=pathway().filter(u=>!user.done[u.key]&&!todayList().includes(u)),days=Math.ceil((p.total-p.n)/user.daily)
 return `<div class="panel pastel"><div class="flex apart"><div><div class="eyebrow">${goalNames[user.goal]}</div><h1>${days?days+' study days left':'Lesson path complete'}</h1><p>${user.daily} lessons a day, followed by a short test on what you studied. This estimate leaves revision and test days up to you.</p></div>${action('Edit plan','settingsPop()','secondary','settings')}</div>${bar(p.p)}</div>
 <div class="split"><section class="panel"><h2>Today’s plan</h2>${todayRows()}</section><section class="panel"><h2>This week</h2><div class="week">${Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-6+i);return `<div><small>${d.toLocaleDateString('en-IN',{weekday:'short'})}</small><b class="${user.days.includes(day(d))?'visited':''}">${d.getDate()}</b></div>`}).join('')}</div><p>${streak()} days in a row. Complete a lesson, answer a practice question or finish a test to log a study day.</p></section></div>
 <div class="sectionTitle"><h2>Up next</h2>${link('Exam guide','guide','textlink')}</div>
 ${Array.from({length:Math.ceil(todo.length/user.daily)},(_,i)=>{let units=todo.slice(i*user.daily,(i+1)*user.daily);return `<details class="chapter" ${i===0?'open':''}><summary>Study day ${i+2}<span>${units.length} lessons · ${units.reduce((acc,x)=>acc+duration(x),0)} min</span>${icon('chev')}</summary>${units.map(u=>row(u)).join('')}</details>`}).join('')}
 <div class="panel"><h2>Final revision</h2><p>Practise typing while studying for Tier II. Each week, attempt a timed section. When you finish the path, sit a full mock, review each error and repeat the weakest chapters before the next mock.</p>${link('Choose a mock','tests','primary')}</div>`
}
function subjectsPage(){
 let p=progress(pathway())
 return `<div class="panel flex apart pastel"><div><div class="eyebrow">SSC CGL 2026</div><h1>Full syllabus</h1><p>${p.n} of ${p.total} lessons completed in your plan. Browse every paper below.</p>${action('Choose target posts','settingsPop()','textlink')}</div>${ring(p.p,90)}</div>
 <h2 class="spaced">Tier I and Tier II · Shared subjects</h2><div class="subjectGrid">${core.map(subjectCard).join('')}</div>
 <h2 class="spaced">Tier II · Qualifying tests</h2><div class="subjectGrid">${common.slice(4).map(subjectCard).join('')}</div>
 <h2 class="spaced">Tier II · Post-specific papers</h2><p>Paper II is for shortlisted statistical posts. Paper III combines Finance and Economics for shortlisted Assistant Audit Officer and Assistant Accounts Officer candidates.</p><div class="subjectGrid">${extras.map(subjectCard).join('')}</div>`
}
function subjectPage(k){
 let list=groups[k],p=progress(list),chaps=[...new Set(list.map(u=>u.chapter))],up=list.find(u=>!user.done[u.key])||list[0]
 return `${link('All subjects','subjects','textlink crumb','book')}<div class="panel flex gap pastel ${k}">${art(k)}<div class="grow"><div class="eyebrow">${core.includes(k)?'Tier I and Tier II':k==='stat'?'Tier II · Paper II':['eco','fin'].includes(k)?'Tier II · Paper III':'Tier II · Paper I'}</div><h1>${courses[k]}</h1><p>${chaps.length} chapters · ${p.n} of ${p.total} lessons complete</p>${bar(p.p)}</div><div class="stack">${link(p.n?'Resume learning':'Start learning','lesson/'+up.key,'primary','play')}${k==='dest'?link('Start typing','typing','secondary'):link('Practise questions','practice/'+k,'secondary')}</div></div>
 <div class="sectionTitle"><h2>Chapters</h2>${action('Expand all','expandAll(this)','textlink')}</div>${chaps.map((c,i)=>{let sub=list.filter(u=>u.chapter===c);return `<details class="chapter" ${c===up.chapter?'open':''}><summary>${html(c)} <span>${progress(sub).n} / ${sub.length}</span>${icon('chev')}</summary>${sub.map(u=>row(u,'Lesson '+u.no+' · '+u.quiz.length+' questions')).join('')}</details>`}).join('')}${k==='ga'?newsDesk():''}`
}
function expandAll(btn){let open=btn.textContent==='Expand all';document.querySelectorAll('details.chapter').forEach(d=>d.open=open);btn.textContent=open?'Collapse all':'Expand all'}
function newsDesk(){return `<section class="panel" id="news"><h2>Current affairs notebook</h2><p>Lessons cover selected 2026 events through December. Read the latest releases at <a class="textlink" href="https://www.pib.gov.in/" target="_blank" rel="noopener">PIB</a> and save one fact per day for revision.</p>
 <form onsubmit="event.preventDefault();addNote()"><label>Event or question<input id="event" required maxlength="180" placeholder="What happened, and when?"></label><label>Key fact and source<input id="fact" required maxlength="600" placeholder="Who, where and why it matters"></label><button class="secondary">Save note</button></form>
 ${user.notes.map(([q,a,d],j)=>`<details><summary>${html(q)}</summary><p>${html(a)}</p><div class="flex apart small">${html(d)}${action('Remove','user.notes.splice('+j+',1);save();render(false)','textlink')}</div></details>`).join('')}
 <details><summary>Sources for 2026 lessons</summary>${(globalThis.newsSources||[]).map(([t,url])=>`<p><a class="textlink" target="_blank" rel="noopener" href="${html(url)}">${html(t)}</a></p>`).join('')}</details></section>`}
function addNote(){let q=$('event').value.trim(),a=$('fact').value.trim();if(!q||!a)return;user.notes.unshift([q,a,new Date().toLocaleDateString('en-IN')]);active();render(false);toast('Added to your notebook and flashcards')}
function settingsPop(){if(page==='settings'){$('fullname').focus();return}popup('Your study plan',settings())}
function settings(){return `<form onsubmit="event.preventDefault();updateSettings()"><label>Display name<input id="fullname" maxlength="30" value="${html(user.name)}" placeholder="Your name"></label><label>Target posts<select id="target">${Object.entries(goalNames).map(([k,v])=>`<option value="${k}" ${k===user.goal?'selected':''}>${v}</option>`).join('')}</select></label><p class="small">Every plan includes Tier I, Tier II Paper I and typing. Statistics adds Paper II. Audit and accounts adds both parts of Paper III.</p><label>Lessons per day<select id="perDay">${[1,2,3,4,5,6,8].map(n=>`<option ${user.daily===n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="flex"><input type="checkbox" id="extra" ${user.pace?'checked':''}>Use SSC compensatory timings in mocks</label><p class="small">SSC eligibility rules apply on exam day. Progress stays in this browser on this device.</p><button class="primary">Save settings</button></form>`}
function updateSettings(){user.name=$('fullname').value.trim();user.goal=$('target').value;user.daily=+$('perDay').value;user.pace=$('extra').checked;save();closePop();render(false);toast('Study plan updated')}
function searchPop(){if(page==='session'||examState||typingOn)return;popup('Search lessons',`<input id="query" type="search" aria-label="Search" placeholder="Try percentages, voice, RBI…" oninput="searchResults(this.value)"><div id="found"></div>`);$('query').focus();searchResults('')}
function searchResults(query){
 let q=query.trim().toLowerCase(),list=q?all.map(u=>[u,[u.title,u.chapter,courses[u.subject],u.concept,u.steps.join(' '),u.tip,Object.values(teaching[u.key]).flat().join(' '),basics[u.key].heading,basics[u.key].body,u.quiz.map(x=>x.prompt).join(' ')].findIndex(t=>t.toLowerCase().includes(q))]).filter(z=>z[1]>=0).sort((a,b)=>a[1]-b[1]).map(z=>z[0]):pathway().slice(0,6)
 $('found').innerHTML='<p class="small">'+(q?list.length+' results':'Suggested lessons')+'</p>'+list.map(u=>row(u)).join('')
}
render()

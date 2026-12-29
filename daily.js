const basics=Object.create(null)
function bridge(key,heading,body,item){
 const [prompt,answer,b,c,d,why]=item,id=key+'_daily',subject=key.replace(/\d+$/,'')
 basics[key]={heading,body}
 bank[id]={key,subject,id,prompt,answer,options:[answer,b,c,d],why,dailyOnly:true}
}
function learnedToday(date=day()){
 const keys=new Set()
 for(const [key,when] of Object.entries(user.done))if(when===date)keys.add(key)
 for(const r of user.history)if(r.lesson&&day(new Date(r.id))===date)keys.add(r.lesson)
 for(const [key,when] of Object.entries(user.lastStudy||{}))if(when===date)keys.add(key)
 return [...keys].filter(key=>Object.hasOwn(catalog,key))
}
function trackStudy(key){
 user.lastStudy??={}
 user.lastStudy[key]=day()
}
function includeLesson(key){
 trackStudy(key);active()
 $('dailyInclude').innerHTML=lessonDaily(catalog[key])
 toast('Added to today’s challenge')
}
function lessonDaily(u){
 return learnedToday().includes(u.key)?link('In today’s challenge · View test','daily','textlink','check'):
 action('Add to today’s test',"includeLesson('"+u.key+"')",'textlink','plan')+'<p class="small">Finish the quiz to add it automatically, or add it after reading.</p>'
}
function dailyStatus(){
 const date=day(),keys=learnedToday(date)
 const last=user.history.find(r=>r.daily===date)
 const tested=new Set(last?.items.map(([id])=>bank[id].key)||[])
 const extra=keys.filter(k=>!tested.has(k)).length
 return {date,keys,last,extra,complete:!!last&&!extra}
}
function dailyCard(){
 const {keys,last,extra,complete}=dailyStatus()
 const n=keys.length
 const msg=n?(complete?'Latest score · '+last.score+' / '+last.max:last?extra+' new '+(extra===1?'topic':'topics')+' since your test':n+' '+(n===1?'lesson':'lessons')+' ready to review'):'Finish a lesson to unlock your test.'
 return `<a href="#daily" class="unit dailyEntry"><div class="mini gold">${icon(complete?'check':'bolt')}</div><div class="grow"><b>Daily challenge</b><p class="small">${msg}</p></div><span class="textlink">${complete?'Review':n?'View test':'Explore'}</span></a>`
}
function challengePage(){
 const {date,keys,last,extra,complete}=dailyStatus()
 const n=keys.length
 const attempts=user.history.filter(r=>r.daily)
 const dateText=new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})
 const upcoming=todayList().filter(u=>!keys.includes(u.key))
 return `<div class="reader"><section class="panel dailyIntro"><div class="eyebrow">${icon('bolt')} ${dateText}</div>
 <h1>${n?'Today’s mini test':'Learn a topic to begin'}</h1>
 <p>${n?'Answer one question from each lesson below. You can change your answers until you submit. Each correct answer earns one point.':'Complete a lesson quiz or choose “Add to today’s test” after reading a lesson. Your challenge will include only the topics you studied today.'}</p>
 ${last?`<p><b>Last score · ${last.score} / ${last.max}</b> ${complete?'All today’s topics covered.':extra+' more '+(extra===1?'topic is':'topics are')+' ready.'}</p>`:''}
 <div class="flex wrap">${n?action((complete?'Retake':'Start')+' · '+n+(n===1?' question':' questions'),'beginDaily()','primary','play'):link('Start a lesson','lesson/'+nextUnit().key,'primary','book')}${last?link('Review answers','result/'+last.id,'secondary'):link('Study plan','plan','secondary')}</div>
 <p class="small">A new challenge starts at midnight on this device.</p></section>
 ${n?`<section class="panel"><h2>Topics in this test</h2>${keys.map(k=>row(catalog[k],short[catalog[k].subject])).join('')}</section>`:''}
 ${upcoming.length?`<section class="panel"><h2>Still on today’s plan</h2>${upcoming.map(u=>row(u)).join('')}</section>`:''}
 ${attempts.length?`<section class="panel"><h2>Challenge history</h2>${attempts.slice(0,20).map(r=>`<a class="unit apart" href="#result/${r.id}"><span>${new Date(r.id).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</span><b>${r.score} / ${r.max}</b></a>`).join('')}</section>`:''}</div>`
}
function beginDaily(){
 const {date,keys}=dailyStatus()
 if(!keys.length){go('daily');return}
 const prior=new Map()
 for(const r of user.history)if(r.daily)for(const [id] of r.items){
  const key=bank[id].key
  if(!prior.has(key))prior.set(key,[])
  prior.get(key).push(id)
 }
 const questions=keys.map(k=>{
  const pool=[bank[k+'_daily'],...catalog[k].quiz],seen=prior.get(k)||[]
  return pool.find(q=>!seen.slice(0,pool.length-1).includes(q.id))||pool[0]
 })
 begin('Daily challenge',[{name:'Today’s mini test',qs:shuffle(questions)}],{daily:date,returnTo:'daily'})
}
function dailyControls(e,s){
 const count=s.items.filter(it=>it.pick!==null).length
 return `<div class="flex spaced wrap apart">
 <div class="flex">${e.pos?action('Previous','pickQuestion('+(e.pos-1)+')','secondary'):''}<span class="small">${count} of ${s.items.length} answered</span></div>
 ${e.pos<s.items.length-1?action('Next','pickQuestion('+(e.pos+1)+')'):count<s.items.length?action('Go to unanswered','pickQuestion('+s.items.findIndex(it=>it.pick===null)+')'):action('Submit test','submitDaily()')}</div>
 <div class="palette dailyPalette" aria-label="Question list">${s.items.map((it,i)=>`<button aria-label="Question ${i+1}${it.pick!==null?', answered':''}" class="${it.pick!==null?'filled':''} ${e.pos===i?'current':''}" onclick="pickQuestion(${i})">${i+1}</button>`).join('')}</div>`
}
function submitDaily(){
 if(!examState?.daily)return
 const {s}=current()
 if(s.items.some(t=>t.pick===null))return
 complete()
}
function dailyBreakdown(r){
 if(!r.daily)return ''
 return `<div class="panel"><h2>How you did by topic</h2>${r.items.map(([id,pick])=>{
 const q=bank[id],u=catalog[q.key]
 return `<a class="unit" href="#lesson/${u.key}"><div class="mini ${u.subject}">${art(u.subject)}</div><div class="grow"><b>${html(u.title)}</b><p class="small">${short[u.subject]}</p></div><span class="textlink">${pick===0?'Correct':'Revise lesson'}</span></a>`
 }).join('')}</div>`
}

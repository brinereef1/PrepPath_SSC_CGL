const fs=require('fs'), vm=require('vm'),assert=require('assert')
const nodes={},events={},storage=new Map(), timers=[]
function el(id){return nodes[id]??={innerHTML:'',classList:{toggle(){},add(){},remove(){}},addEventListener(){},showModal(){},close(){},scrollIntoView(){},focus(){},value:'',textContent:''}}
let ctx={assert,console,document:{body:el('body'),getElementById:el,addEventListener(){},querySelector:()=>el('d')},window:{addEventListener(e,f){events[e]=f},scrollTo(){}},location:{hash:''},sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},setTimeout(){},clearTimeout(){},setInterval(fn){timers.push(fn)},timers}
vm.createContext(ctx)
let root='./'
let index=fs.readFileSync(root+'index.html','utf8')
for(let [,file] of index.matchAll(/script src="(.*?)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
vm.runInContext(`
console.log('Totals',all.length,Object.keys(bank).length,'common',pathway().length)
console.log(Object.entries(groups).map(([k,l])=>[k,l.length,l.reduce((x,u)=>x+u.quiz.length,0)]))
console.log(Object.keys(labs).map(x=>catalog[x].title))
for(let q of Object.values(bank)){assert(q.prompt&&q.answer&&q.why&&q.options.every(x=>typeof x==='string'&&x.trim().length)&&new Set(q.options).size===4,q.prompt)}
assert.equal(Object.keys(bank).length,new Set(Object.values(bank).map(q=>q.prompt)).size)
for(let u of all){assert(u.steps.length>=3&&u.tiles.length%2===0&&u.quiz.length>=2,u.title)}
console.log($('content').innerHTML.slice(0,100))
function navTest(url){location.hash='#'+url;render();let h=$('content').innerHTML;assert(h.length>0,url);assert(!/NaN|>undefined</.test(h),url);return h}
for(let k of Object.keys(groups)){
 assert(art(k).includes('<svg') && !art(k).includes('undefined'),k)
 assert(subjectCard(k).includes('<svg'),k)
 assert(row(groups[k][0]).includes('<svg'),k)
}
console.log('Subject and plan icons verified')
for(let p of Object.keys(pages))navTest(p)
for(let k in groups)navTest('subject/'+k)
for(let u of all){navTest('lesson/'+u.key);if(labs[u.key])for(let v of labs[u.key].slice(1,4)){$('lab').value=v;activateVisual(u);assert(!/NaN|Infinity/.test($('diagram').innerHTML),u.key)}}
let moves=0
for(const [key,lab] of Object.entries(labs)){
 const markup=navTest('lesson/'+key)
 assert(!markup.includes('catalog[part]'))
 const slider=$('lab')
 slider.part={toString(){return ''}}
 let prior=null
 for(let value=lab[1];value<=lab[2];value+=lab[5]||1){
  slider.value=String(value)
  slider.oninput()
  const drawn=$('diagram').innerHTML
  assert(drawn.includes('<svg')&&!/NaN|Infinity/.test(drawn),key)
  assert.notEqual(prior,drawn,key+' at '+value)
  assert.equal(Number($('num').textContent),value)
  assert($('insight').textContent.length>0)
  prior=drawn
  moves++
 }
 slider.value=String(lab[3]);slider.onchange()
 assert.equal(Number($('num').textContent),lab[3])
}
navTest('lesson/math1')
for(let x of [-2,0,0.5,3]){
 $('lab').value=x
 $('lab').oninput()
 assert($('diagram').innerHTML.includes('cx="'+(28+(x+5)*37)+'"'))
 assert($('insight').textContent.includes(x===0?'Zero':String(x)))
}
console.log('Slider tests passed',Object.keys(labs).length,moves)
navTest('home');settingsPop();searchPop();searchResults('percentages');assert($('found').innerHTML.includes('Percentages'))
for(let f=0;f<4;f++){
 startTimed(f,'');navTest('session')
 assert.equal(examState.sections.flatMap(s=>s.items).length,f===1?150:100)
 let questions=examState.sections.flatMap(s=>s.items.map(x=>x.id))
 assert.equal(questions.length,new Set(questions).size)
 while(examState){for(let i of current().s.items)i.pick=0;advanceSection()}
 let r=user.history[0];assert.equal(r.score,f===1?390:200);navTest('result/'+r.id)
}
startTimed(0,'');navTest('session');choose(1);pickQuestion(1);choose(0);examState.end=Date.now()-5000000;timers[0]();assert(!examState);assert.equal(user.history[0].score,1.5);assert(user.miss.length===1);beginRetry();navTest('session');choose(0);checkChoice();complete();assert(!user.miss.length)
beginLesson('math1');navTest('session');for(let i=0;i<4;i++){pickQuestion(i);choose(i%2);checkChoice()};complete();assert(user.done.math1);assert.equal(user.history[0].score,2);navTest('plan')
navTest('typing');$('duration').value=1;startTyping();$('entry').value=passage.slice(0,50);typeAlong();endTyping();assert(user.typed[0].includes('100%'))
console.log('All flow checks passed',passage.length)
`,ctx)

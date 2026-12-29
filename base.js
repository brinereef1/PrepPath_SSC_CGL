'use strict'
const appearanceKey='preppath.theme'
const preferredTheme=window.matchMedia?.('(prefers-color-scheme: dark)')
let chosenTheme
try{chosenTheme=localStorage.getItem(appearanceKey)}catch{}
function applyTheme(){
 const dark=chosenTheme?chosenTheme==='dark':!!preferredTheme?.matches
 if(document.documentElement)document.documentElement.dataset.theme=dark?'dark':'light'
 const meta=document.querySelector('meta[name="theme-color"]')
 if(meta)meta.content=dark?'#101b1b':'#164e40'
 const btn=document.getElementById('themeToggle')
 if(btn)btn.outerHTML=themeButton()
}
function themeButton(){
 const dark=document.documentElement?.dataset.theme==='dark'
 const label=dark?'Switch to light mode':'Switch to dark mode'
 const path=dark?'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4':'M21 14A9 9 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z'
 return '<button id="themeToggle" class="icon" title="'+label+'" aria-label="'+label+'" onclick="toggleTheme()"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="'+path+'"/></svg></button>'
}
function toggleTheme(){
 chosenTheme=document.documentElement.dataset.theme==='dark'?'light':'dark'
 try{localStorage.setItem(appearanceKey,chosenTheme)}catch{}
 applyTheme()
 document.getElementById('themeToggle')?.focus({preventScroll:true})
}
preferredTheme?.addEventListener('change',()=>{if(!chosenTheme)applyTheme()})
applyTheme()
const $=id=>document.getElementById(id)
const html=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const courses={math:'Quantitative Aptitude',logic:'General Intelligence & Reasoning',eng:'English Language',ga:'General Awareness',pc:'Computer Knowledge',dest:'Data Entry Speed Test',stat:'Statistics',fin:'Finance & Accounts',eco:'Economics & Governance'}
const short={...courses,logic:'Reasoning',math:'Quantitative Aptitude',eng:'English Language',dest:'Typing practice'}
const core=['math','logic','eng','ga'], common=[...core,'pc','dest'], extras=['stat','fin','eco']
const all=[], catalog={}, bank={}, groups={}
for(const k in courses)groups[k]=[]
function add(subject,chapter,title,concept,steps,tip,questions,tiles){
 const list=groups[subject], key=subject+(list.length+1)
 const quiz=questions.map(([prompt,answer,b,c,d,why],j)=>{const id=key+'_'+j;return bank[id]={id,key,subject,prompt,answer,options:[answer,b,c,d],why}})
 const unit={key,subject,chapter,title,concept,steps,tip,quiz,tiles,no:list.length+1}
 list.push(unit);all.push(unit);catalog[key]=unit
}
const teaching=Object.create(null)
function coach(key,heading,intro,why,problem,steps,trap,question,solution){
 teaching[key]={heading,intro,why,problem,steps,trap,question,solution}
}
const paths={
 math:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1',
 logic:'M3 7h5a3 3 0 1 1 5 0h5v5a3 3 0 1 1 0 5v4h-6a3 3 0 1 0-5 0H3v-5a3 3 0 1 0 0-5z',
 ga:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
home:'M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z',
book:'M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
plan:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5',
practice:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5L21 3m-4 4V3m0 4h4',
tests:'M9 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3m-6-2h6v4H9zM8 12h8m-8 4h6',
saved:'M5 5q0-2 2-2h10q2 0 2 2v16l-7-5-7 5z',
errors:'M20 11v8q0 2-2 2H6q-2 0-2-2V5q0-2 2-2h7M9 16l1-4 9-9 3 3-9 9z',
cards:'M7 7h15v13H7zM3 16 1 4l15-2m-5 10h7m-7 4h4',
guide:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3v.2',
settings:'M10 2h4l.6 2.5 2 .9 2.4-1.1 2.7 3.4L20 10l.2 3 2 1.5-1.9 4-2.7-.5-2.5 1.7L14 22h-4l-1-2.3L6.4 18l-2.7.5-1.9-4L4 13v-3L2.3 7.7 5 4.3l2.4 1.1 2-.9zM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
cap:'M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5m4-3v7',
chev:'m7 10 5 5 5-5',menu:'M3 6h18M3 12h18M3 18h18',
x:'M6 6l12 12M18 6 6 18',check:'m4 12 5 5L20 6',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
play:'M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1z',
flag:'M5 22V4q4-3 8-1t8 0v11q-4 2-8 0t-8 1',
chart:'M4 20v-7m7 7V5m7 15V9',bolt:'M14 2 4 14h7l-1 8L20 9h-7z',
pc:'M3 4h18v13H3zm5 17h8m-4-4v4',dest:'M2 5h20v14H2zM6 10h.1m4-.0h.1m4 0h.1m4 0h.1M7 14h10',
stat:'M3 3v18h18M7 16v-3m5 3V6m5 10V9',fin:'M5 4h14M5 9h14M9 4c8 0 8 10 0 10H6l9 8',eco:'M2 9 12 3l10 6H2m3 4v5m5-5v5m4-5v5m5-5v5M2 21h20',
bulb:'M9 21h6M9 17c0-4-4-4-4-8a7 7 0 0 1 14 0c0 4-4 4-4 8z',
list:'M9 6h12M9 12h12M9 18h12M3 6h.5M3 12h.5M3 18h.5',
back:'M19 12H5m6 6-6-6 6-6',
star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z'}
function icon(name,size=21,solid=false){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(solid?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'}
function art(k){return '<span class="art altwork '+k+'">'+icon(k==='eng'?'book':k,46)+'</span>'}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function day(d=new Date()){return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
const db='preppath26.v1'
let user={name:'',goal:'common',daily:3,days:[],done:{},saved:[],miss:[],history:[],answered:0,right:0,last:'',studied:{},typed:[],practiceDays:{},pace:false,notes:[]}
try{Object.assign(user,JSON.parse(localStorage.getItem(db)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(db,JSON.stringify(user))}catch{toast('Browser storage is unavailable. Progress is temporary.')}}
function active(){if(!user.days.includes(day()))user.days.push(day());save()}
function streak(){let d=new Date(),count=0;if(!user.days.includes(day()))d.setDate(d.getDate()-1);while(user.days.includes(day(d))){count++;d.setDate(d.getDate()-1)}return count}
function progress(a){let n=a.filter(u=>user.done[u.key]).length;return {n,total:a.length,p:a.length?Math.floor(n*100/a.length):0}}
function bar(p){return '<div class="bar"><i style="width:'+p+'%"></i></div>'}
function ring(p,size=80){return '<div class="ring" style="--pct:'+p+'%;--size:'+size+'px"><b>'+p+'%</b></div>'}
function action(label,cmd,cls='primary',ico=''){return '<button class="'+cls+'" onclick="'+html(cmd)+'">'+(ico?icon(ico,18,ico==='play'):'')+label+'</button>'}
function link(label,to,cls='',ico=''){return '<a class="'+cls+'" href="#'+to+'">'+(ico?icon(ico,19,ico==='play'):'')+label+'</a>'}
function toast(t){$('toast').textContent=t;$('toast').className='show';clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').className='',3000)}
function popup(title,body){let el=$('modal');el.innerHTML='<div class="flex apart"><h2>'+title+'</h2><button class="icon" aria-label="Close" onclick="closePop()">'+icon('x')+'</button></div>'+body;if(!el.open)el.showModal();el.scrollTop=0}
function closePop(){$('modal').close()}
const source='https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf'

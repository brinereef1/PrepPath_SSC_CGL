const labs={
 math1:['Move along the number line',-5,7,-2,'Position',.5],
 math4:['Find shared multiples of 6 and another number',2,12,4,'Second number'],
 math5:['Split a whole into eighths',0,8,6,'Pieces'],
 math7:['Shade part of a hundred',0,100,25,'Percent'],
 math11:['Take a discount on ₹800',0,100,15,'Discount %'],
 math12:['Watch interest build at 10% a year',1,12,2,'Years'],
 math18:['Balance 3x + 10 against 85',0,30,15,'Value of x'],
 math21:['Trace y = 2x + 1',-3,4,2,'Value of x'],
 math22:['Change a triangle’s height',1,8,3,'Height'],
 math25:['Move a chord away from the centre',0,10,6,'Distance'],
 math28:['Cut a sector from a circle',0,360,90,'Angle',15],
 math32:['Change the angle of a right triangle',10,75,35,'Angle'],
 math34:['Measure a tower from 20 m away',10,65,45,'Elevation'],
 math35:['Compare sales across three days',0,90,30,'Tuesday sales'],
 math36:['Change a class frequency',1,14,8,'Middle frequency'],
 math38:['Count die outcomes at or below a number',1,6,3,'Upper limit'],
 logic26:['Change the overlap between two groups',0,10,4,'In both'],
 stat13:['Change the overlap between two groups',0,10,4,'In both'],
 stat9:['Change the direction of the trend',-4,4,3,'Slope'],
 eco3:['Share resources between two goods',0,10,6,'Units of A'],
 logic17:['Reflect a shape in a vertical mirror',1,9,6,'Distance'],
 logic18:['Unfold a punched sheet',1,3,1,'Step'],
 logic20:['Count squares of every size',1,5,2,'Grid size'],
 logic21:['Walk east, then turn north',1,9,4,'North in km'],
 stat19:['Spread out a normal distribution',1,4,2,'Standard deviation'],
 pc3:['Build a byte from eight bits',0,255,13,'Value'],
 eng1:['Build a sentence in three steps',1,3,1,'Step'],
 ga10:['Find local solar time east of Greenwich',0,150,82.5,'Degrees east',2.5]
}
function visual(u){
 const l=labs[u.key],tiles=u.tiles.map((t,i)=>i%2?'':`<div><span>${html(t)}</span><b>${html(u.tiles[i+1])}</b></div>`).join('')
 return `<div class="learningVisual ${u.subject}">${l?`<h3>${l[0]}</h3><div id="diagram"></div><label class="slider">${l[4]}<input id="lab" type="range" min="${l[1]}" max="${l[2]}" step="${l[5]||1}" value="${l[3]}" aria-describedby="insight"><output id="num"></output></label><div id="insight" aria-live="polite"></div><div class="eyebrow referenceTitle">Reference values</div><div class="tiles">${tiles}</div>`:`<div class="eyebrow">At a glance</div><div class="tiles">${tiles}</div><details class="recall"><summary>Test your memory</summary><p>Hide the values, then choose each tile to reveal its answer.</p><div class="tiles">${u.tiles.map((t,i)=>i%2?'':`<button onclick="this.lastElementChild.hidden=false;this.querySelector('em').hidden=true"><span>${html(t)}</span><em>Reveal</em><strong hidden>${html(u.tiles[i+1])}</strong></button>`).join('')}</div></details>`}</div>`
}
function activateVisual(u){
 if(!labs[u.key])return
 let v=+$('lab').value,canvas='',note='',r=v*Math.PI/180,fmt=n=>+n.toFixed(2)
 const g='#137357',a='#fcad37',blue='#4674d1',ink='#1a3934'
 const line=(x,y,X,Y,c=ink,w=2)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const text=(x,y,t,c=ink,size=16)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${c}">${t}</text>`
 const dot=(x,y,rad=6,c=g)=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${c}"/>`
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`
 let h=190
 const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 switch(u.key){
 case 'math1':{
  h=130;let x=28+(v+5)*37
  canvas=line(10,73,490,73)+range(13,i=>line(28+i*37,65,28+i*37,81)+text(28+i*37,105,i-5))+line(213,73,x,73,g,5)+dot(x,73,9,g)+line(x,46,x,61,g)+text(x,35,v,g,22)
  note=Number.isInteger(v)?v===0?'Zero is both a whole number and an integer.':v>0?v+' is a counting number, a whole number and an integer.':v+' is a negative integer. Move right to get closer to zero.':v+' lies halfway between '+Math.floor(v)+' and '+Math.ceil(v)+'. As a fraction it is '+Math.round(2*v)+'/2.'
  break}
 case 'math4':{
  let n=6;while(n%v)n+=6
  canvas=[6,v].map((x,j)=>text(250,32+85*j,'Multiples of '+x)+range(12,i=>{let z=x*(i+1);return rect(12+i*40,46+85*j,36,36,z%n===0?g:'#fff')+text(30+i*40,69+85*j,z,z%n===0?'white':ink,14)})).join('')
  note='First match is '+n+'. HCF = 6 × '+v+' ÷ '+n+' = '+6*v/n+'.';break}
 case 'math5':case 'math18':case 'math11':{
  h=135
  if(u.key==='math5'){
    canvas=range(8,i=>rect(22+57*i,25,54,65,i<v?g:'#fff'))+text(250,123,v+' / 8 = '+v/8+' = '+v*12.5+'%',ink,22);note='Each equal piece is 12.5% of the whole.'
  }else if(u.key==='math11'){
    canvas=rect(25,25,450,51,'#ffd69e')+rect(25,25,450*(1-v/100),51,g)+text(250,112,'Pay ₹'+(800-v*8)+'   ·   Save ₹'+8*v,ink,20);note='Every 1% off the original price saves ₹8.'
  }else{
   canvas=range(3,i=>rect(30+i*v*4,20,Math.max(0,4*v-2),32,blue))+rect(30+v*12,20,40,32,a)+rect(30,74,340,32,g)+text(441,42,3*v+10)+text(441,96,'85')
   note=v===25?'Balanced! 3 × 25 + 10 = 85.':'Three blue groups of '+v+' and 10 in gold give '+(3*v+10)+'. Try a '+(v<25?'larger':'smaller')+' value.'
  } break}
 case 'math7':{
  h=225;canvas=range(100,i=>rect(50+(i%10)*21,10+Math.floor(i/10)*21,19,19,i<v?g:'#fff'))+text(370,95,v+'%',g,34)+text(370,131,v+' out of 100',ink,19);note='In a group of 80, this share is 80 × '+v+'/100 = '+fmt(.8*v)+'.';break}
 case 'math12':{
  let simple=1000+v*100,compound=1000*1.1**v
  canvas=text(83,62,'Simple')+rect(135,37,simple/12,36,blue)+text(83,132,'Compound')+rect(135,107,compound/12,36,g)+text(250,180,'₹'+simple+' compared with ₹'+fmt(compound))
  note='Compounding adds ₹'+fmt(compound-simple)+' more after '+v+' year'+(v===1?'':'s')+'.';break}
 case 'math21':case 'stat9':{
  h=230;canvas=line(28,116,472,116)+line(250,10,250,220)+range(9,i=>text(250+42*(i-4),136,i-4))
  if(u.key==='math21'){canvas+=line(82,186,418,26,g,3)+dot(250+42*v,106-20*v,8,a);note='At x = '+v+', y = 2 × '+v+' + 1 = '+(2*v+1)+'. The line rises 2 units for each step right.'}
  else{canvas+=range(13,i=>dot(70+i*30,111+(6-i)*v*3+(i%4-1.5)*9,6,blue));note=v===0?'The cloud has little slope.':v>0?'An upward slope suggests positive correlation.':'A downward slope suggests negative correlation.'}break}
 case 'math25':case 'math28':{
  canvas=dot(250,95,87,'#a6d9ca')
  if(u.key==='math25'){let half=Math.sqrt(100-v*v),y=95-v*8.7;canvas+=line(250,95,250,y)+line(250,95,250+half*8.7,y,blue)+line(250-half*8.7,y,250+half*8.7,y,g,4)+dot(250,95,4)+text(119,99,'r = 10');note='Chord length = 2 × √(100 − '+v+'²) ≈ '+fmt(2*half)+'. At the centre the chord is a diameter.'}
  else{canvas+=v===360?dot(250,95,87,g):`<path d="M250 95V8A87 87 0 ${+(v>180)} 1 ${250+87*Math.sin(r)} ${95-87*Math.cos(r)}Z" fill="${g}"/>`;note=v+'° is '+fmt(v/3.6)+'% of a circle. For radius 14 and π ≈ 22/7, the slice covers about '+fmt(616*v/360)+' square units.'}break}
 case 'math22':case 'math32':case 'math34':{
  h=230;let rise=u.key==='math22'?v/4:Math.tan(r),b=Math.min(295,163/rise),y=200-b*rise,x=250-b/2
  canvas=`<path d="M${x} 200h${b}V${y}Z" fill="#b5e4d2" stroke="${g}" stroke-width="3"/>`+line(x+b-12,200,x+b-12,188)+line(x+b-12,188,x+b,188)+text(250,222,u.key==='math22'?'4':u.key==='math34'?'20 m':'Adjacent')+text(x+b+53,(y+200)/2,u.key==='math22'?v:u.key==='math34'?fmt(20*rise)+' m':'Opposite')+text(x-26,194,fmt(Math.atan(rise)*180/Math.PI)+'°')
  note=u.key==='math22'?'The area is ½ × 4 × '+v+' = '+2*v+' square units.':u.key==='math34'?'Rise = 20 × tan '+v+'° ≈ '+fmt(20*rise)+' m. Add your eye height to get total height.':'sin = '+fmt(Math.sin(r))+' · cos = '+fmt(Math.cos(r))+' · tan = '+fmt(Math.tan(r));break}
 case 'math35':case 'math36':{
  let hist=u.key==='math36',vals=hist?[4,v,6]:[20,v,50],labels=hist?['0–10','10–20','20–30']:['Mon','Tue','Wed'],mx=Math.max(...vals)
  canvas=vals.map((n,i)=>{let y=155-n/mx*120,x=125+i*125;return rect(x-(hist?62.5:38),y,hist?125:76,155-y,i===1?g:blue)+text(x,y-9,n)+text(x,181,labels[i])}).join('')+line(45,155,455,155)
  if(hist)canvas+=line(125,155-4/mx*120,250,155-v/mx*120,a,4)+line(250,155-v/mx*120,375,155-6/mx*120,a,4)
  note=hist?'The gold line joins the class midpoints. Total count = '+(10+v)+'.':'Tuesday’s share of sales = '+fmt(v*100/(70+v))+'%, or '+fmt(v*360/(70+v))+'° on a pie chart.';break}
 case 'math38':h=115;canvas=range(6,i=>rect(28+75*i,22,66,66,i<v?g:'#fff')+text(61+75*i,63,i+1,i<v?'white':ink,25));note='Chance of rolling '+v+' or less = '+v+'/6 ≈ '+fmt(100*v/6)+'%.';break
 case 'logic26':case 'stat13':canvas=dot(201,100,82,'#70a6e59c')+dot(299,100,82,'#57c39799')+text(178,106,10-v)+text(250,106,v)+text(324,106,12-v)+text(115,35,'A = 10')+text(385,35,'B = 12');note='In at least one group = 10 + 12 − '+v+' = '+(22-v)+'. Count the overlap once.';break
 case 'logic17':{
  canvas=line(250,10,250,138)+text(250,170,'Mirror')+text(250-23*v,90,'▶',blue,36)+text(250+23*v,90,'◀',g,36)+line(250-23*v,110,250+23*v,110,a,2)
  note='The image is '+v+' units behind the mirror and points left. The gap between the two shapes is '+(2*v)+' units.';break}
 case 'logic18':{
  canvas=rect(145,4,210,180,'#ffffff80')+rect(145,4,v>=3?210:105,v>=2?180:90,'#fff')+line(250,4,250,184,blue)+line(145,94,355,94,blue)+dot(183,32,10,g)+(v>=2?dot(183,156,10,g):'')+(v>=3?dot(317,32,10,g)+dot(317,156,10,g):'')
  note=['Fold right over left, then bottom over top. Punch one hole through all four layers.','Open the bottom half. The hole repeats across the horizontal crease.','Open the right half. Each of the two holes appears again, giving four holes.'][v-1];break}
 case 'logic20':{
  canvas=rect(165,6,170,170,'white')+range(v+1,i=>line(165+i*170/v,6,165+i*170/v,176,g)+line(165,6+i*170/v,335,6+i*170/v,g))+rect(167,8,170/v-4,170/v-4,a)
  note='Count all sizes, from a single cell up to the whole grid. '+Array.from({length:v},(_,i)=>(v-i)+'²').join(' + ')+' = '+(v*(v+1)*(2*v+1)/6)+' squares.';break}
 case 'logic21':{
  const scale=150/Math.max(3,v),left=290-3*scale,top=174-v*scale
  h=215;canvas=line(left,174,290,174,g,4)+line(290,174,290,top,g,4)+line(left,174,290,top,blue,3)+text((left+290)/2,201,'3 km east')+text(367,(174+top)/2,v+' km north')+text(left-37,169,'Start')+dot(290,top)
  note='The blue shortcut is √(3² + '+v+'²) ≈ '+fmt(Math.hypot(3,v))+' km. The green path is '+(3+v)+' km.';break}
 case 'stat19':{
  canvas=range(209,i=>{let x=(i-104)/10;return rect(42+i*2,165-145/v*Math.exp(-x*x/(2*v*v)),2.2,145/v*Math.exp(-x*x/(2*v*v)),Math.abs(x)<=v?g:blue)})+line(36,165,468,165)+text(250,184,'0')+text(250-v*20,184,-v)+text(250+v*20,184,v)
  note='The centre stays at zero. About 68% of the normal distribution lies within one standard deviation of the mean, shown in green.';break}
 case 'pc3':{
  let bits=v.toString(2).padStart(8,'0')
  h=145;canvas=range(8,i=>rect(16+i*59,35,54,58,bits[i]==='1'?g:'white')+text(43+i*59,72,bits[i],bits[i]==='1'?'white':ink,23)+text(43+i*59,120,2**(7-i)))
  note='Add the place values with a 1 above them. '+(v?[...bits].flatMap((n,i)=>n==='1'?[2**(7-i)]:[]).join(' + '):'0')+' = '+v+'.';break}
 case 'eng1':{
  h=135;canvas=range(3,i=>rect(10+i*164,12,150,65,i<v?[blue,g,'#bb5c21'][i]:'#fff')+text(85+i*164,52,i<v?['Rina','reads','a book'][i]:'?',i<v?'white':ink,21)+text(85+i*164,111,['Subject','Verb','Object'][i]))
  note=['Who performs the action? Rina is the subject.','What does Rina do? The verb reads agrees with a singular subject.','What does she read? A book receives the action.'][v-1];break}
 case 'ga10':{
  h=135;let mins=v*4;canvas=line(43,55,453,55)+range(6,i=>text(43+i*82,93,i*30+'°')+line(43+i*82,43,43+i*82,65))+dot(43+410*v/150,55,10,g)
  note='Each degree east adds four minutes. This longitude is '+Math.floor(mins/60)+' h '+mins%60+' min ahead of Greenwich in mean solar time. India uses 82.5° E for standard time.';break}
 default:canvas=rect(30,45,v*44,68,blue)+rect(30+44*v,45,(10-v)*44,68,g)+text(245,154,'A = '+v+'     B = '+(10-v));note='If a unit of either good uses the same resources, each extra A costs one B.'
 }
 $('diagram').innerHTML=`<svg viewBox="0 0 500 ${h}" role="img" aria-label="${html(note)}">${canvas}</svg>`
 $('insight').textContent=note;$('num').textContent=v
}

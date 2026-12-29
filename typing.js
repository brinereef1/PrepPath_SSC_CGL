const typingText=[
'The district library opened its doors at nine on a quiet Monday morning. A new reading room had been prepared during the winter. It contained 24 tables, two large clocks and a shelf of newspapers in several languages. A small notice near the entrance invited readers to write down the titles of books they hoped to find on their next visit.',
'Before the first group arrived, Meera checked the register and arranged the returned books in order. She placed each volume on a trolley marked with a coloured card. The system saved several trips across the hall and made it easier for new volunteers to learn where each collection belonged.',
'At the end of the first week, the staff reviewed the register. They found that most students arrived before noon, while older visitors preferred the afternoon. The manager decided to keep a few desks free for people who needed help filling in forms. She also asked the team to prepare a guide to using the catalogue.',
'On Saturday, a local teacher brought a group of children to the library. Each child picked a book and read one short passage aloud. The teacher asked them to describe the setting in their own words. A boy who had rarely spoken in class drew a map of the village in his story and explained how the river changed its course.',
'The library committee met on the last Friday of the month. It approved a plan to repair the windows and add lights near the reference shelves. A report covering the first 30 days was shared with the district office. It included the number of visitors, the cost of repairs and a list of the most popular books.',
'After the meeting, the volunteers collected suggestions from families in nearby streets. Some asked for longer opening hours during examinations. Others wanted a weekly session on using computers and finding reliable information online. These requests were added to the agenda for the next meeting.',
'By the end of the season, the small room had become a meeting place for people of many ages. Readers often stopped at the desk on their way out to recommend a title to a friend or thank a volunteer for helping them discover a new author.'
]
let passage='',typeEnd=0,typeLimit=0
function typingPage(){return `<div class="reader"><section class="panel"><div class="eyebrow">Tier II · Paper I · Session II</div><h1>Data Entry Speed Test</h1><p>Copy the passage exactly. The timer starts when you press Start. Use a physical keyboard if possible. The character comparison is for practice only.</p>
 <label>Duration<select id="duration"><option value="${user.pace?20:15}">Full test · ${user.pace?20:15} minutes</option><option value="1">Warm-up · 1 minute</option><option value="5">Practice · 5 minutes</option></select></label>
 ${action('Start typing test','startTyping()','primary','dest')} ${link('Read the lesson','lesson/dest1','textlink')}</section>
 ${user.typed.length?'<div class="panel"><h2>Recent attempts</h2>'+user.typed.slice(0,10).map(t=>'<p>'+html(t)+'</p>').join('')+'</div>':''}</div>`}
function startTyping(){
 typeLimit=+$('duration').value*60;passage=shuffle(typingText).join(' ');passage=passage.slice(0,passage.lastIndexOf(' ',2001))
 typeEnd=Date.now()+typeLimit*1000;typingOn=true;document.body.classList.add('focusMode')
 $('content').innerHTML=`<div class="reader panel"><div class="flex apart"><h2>Copy the passage</h2><b id="typeclock" class="timer"></b></div><p class="copy" id="sourceText">${html(passage)}</p><textarea rows="7" id="entry" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" onpaste="return false" ondrop="return false" aria-label="Type the passage" oninput="typeAlong()"></textarea><div class="flex apart wrap"><span id="speed" class="small"></span>${action('Finish test','endTyping()')}</div></div>`
 window.scrollTo(0,0);$('entry').focus();typeAlong();updateTyping()
}
function typeAlong(){
 let n=$('entry').value.length
 $('speed').textContent=n+' / '+passage.length+' characters'
 let el=$('sourceText');el.innerHTML=html(passage.slice(0,n))+'<mark id="cursor">'+html(passage[n]||' ')+'</mark>'+html(passage.slice(n+1))
 el.scrollTop=$('cursor').offsetTop-el.clientHeight/3
}
function updateTyping(){
 const n=Math.ceil((typeEnd-Date.now())/1000);if(n<=0){endTyping();return}
 $('typeclock').textContent=timeStr(n)
}
function difference(a,b){
 let row=Array.from({length:b.length+1},(_,i)=>i)
 for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){let old=row[j];row[j]=Math.min(row[j-1]+1,old+1,prev+(a[i-1]===b[j-1]?0:1));prev=old}}
 return Math.min(...row)
}
function endTyping(){
 let v=$('entry').value,n=v.length,secs=Math.max(1,typeLimit-Math.max(0,Math.ceil((typeEnd-Date.now())/1000))),miss=difference(v,passage),acc=n?Math.round(100*(n-miss)/n):0
 let match=0;while(match<n&&v[match]===passage[match])match++
 const score= timeStr(secs)+' · '+Math.round(n*60/secs)+' characters/min · '+acc+'% accuracy'
 user.typed.unshift(new Date().toLocaleDateString('en-IN')+' · '+score);user.typed=user.typed.slice(0,30);if(n){trackStudy('dest1');active()}
 typingOn=false;document.body.classList.remove('focusMode');nav()
 $('content').innerHTML=`<div class="reader panel"><div class="eyebrow">Typing result</div><h1>${n} characters typed</h1><h3>${score}</h3><p>${miss} edits would match the closest prefix of the passage. Accuracy uses your typed characters only. The full passage had ${passage.length} characters.</p>${match<n?`<h3>First difference at character ${match+1}</h3><p>Original · ${html(passage.slice(Math.max(0,match-14),match))}<mark>${html(passage[match]||' ')}</mark>${html(passage.slice(match+1,match+25))}</p><p>Typed · ${html(v.slice(Math.max(0,match-14),match))}<mark>${html(v[match])}</mark>${html(v.slice(match+1,match+25))}</p>`:''}<div class="flex wrap">${action('Try again','render()')} ${link('Mock tests','tests','secondary')}</div>${n?dailyCard():''}</div>`
 window.scrollTo(0,0)
}

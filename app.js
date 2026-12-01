const raw=`C|12-04|19:00|A|Panther Valley|Panther Valley Intermediate School Gym
C|12-12||A|Salem Christian|Salem Christian School Gym
C|12-14|19:30|H|Minersville
C|12-17||A|Williams Valley|Williams Valley Junior Senior High School
C|12-19|14:00|H|Mahanoy Area
C|12-21|19:30|H|Our Lady of Lourdes
C|12-26|17:30|H|MMI / Christmas Tournament
C|12-27|17:30|H|TBD / Christmas Tournament
C|01-04||A|Weatherly|Weatherly Area Middle School Gym
C|01-07|19:30|H|Schuylkill Haven
C|01-09|13:30|H|Upper Dauphin
C|01-11|19:30|A|Nativity BVM
C|01-14|19:30|H|Tri-Valley
C|01-19|19:30|A|Minersville
C|01-22|19:30|H|Williams Valley
C|01-23|19:30|A|Tri-Valley
C|01-26|19:30|A|Our Lady of Lourdes
C|01-29|19:30|H|Weatherly
C|02-02|19:15|A|Schuylkill Haven
C|02-05|19:30|H|Nativity BVM
F|11-28|10:00|A|Hamburg / Scrimmage|Hamburg Area High School
F|12-01|18:00|H|Nanticoke / Scrimmage
F|12-04|17:30|N|Trinity / Tournament|Holy Redeemer High School
F|12-05|14:30|N|TBD / Tournament|Holy Redeemer High School
F|12-15|19:30|A|Shenandoah Valley
F|12-18|19:30|H|Williams Valley
F|12-22|19:30|A|Our Lady of Lourdes
F|12-28|12:00|H|Northern Lehigh
F|12-30|19:30|A|Mahanoy Area
F|01-04|18:30|H|Mount Carmel
F|01-05|19:30|H|Weatherly
F|01-08|19:00|A|Schuylkill Haven
F|01-11|18:30|H|Lincoln Leadership Academy Charter
F|01-12|19:30|H|Nativity BVM
F|01-15|19:30|A|Tri-Valley
F|01-18|19:30|H|Shenandoah Valley
F|01-19||A|Salem Christian
F|01-21|19:00|A|Williams Valley
F|01-25|19:30|H|Our Lady of Lourdes
F|01-27|18:00|A|Lehigh Valley Academy
F|01-28|18:30|A|Weatherly
F|01-30|13:30|H|Tri-Valley
F|02-01|19:30|H|Schuylkill Haven
F|02-03|19:30|A|Nativity BVM`;
const games=raw.split('\n').map((s,i)=>{let [t,d,time,v,opp,site]=s.split('|');let date=(d.startsWith('11')||d.startsWith('12')?'2026':'2027')+'-'+d;return {id:i,team:t==='C'?'Colts':'Fillies',date,time,venue:{H:'Home',A:'Away',N:'Neutral'}[v],opp,site:site||(v==='H'?'Marian Catholic High School Gymnasium':opp+' High School'),note:t==='F'&&d==='12-01'?'Home assumed; confirm venue.':t==='C'&&d==='01-19'?'Confirm gym; source lists soccer field.':!time?'Confirm start time.':''}}).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
const $=id=>document.getElementById(id), today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/New_York'}), fmt=g=>g.time?new Date(g.date+'T'+g.time).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}):'TBD';let mode='list',month=new Date(2026,11,1);const filtered=()=>games.filter(g=>($('team').value==='all'||g.team===$('team').value)&&($('venue').value==='all'||g.venue===$('venue').value));function card(g,mini=false){return `<article class="game ${g.team.toLowerCase()} ${g.venue==='Home'?'':'away'}"><div class="tag">${g.team.toUpperCase()} · ${g.venue.toUpperCase()}</div><h3>${g.opp}</h3><p>${mini?'':new Date(g.date+'T12:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+' · '}${fmt(g)}</p>${mini?'':`<p>${g.site}</p><small>${g.note}</small><div class="tools"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.site+' Pennsylvania')}" target="_blank" rel="noopener">Directions / search</a><button onclick="exportICS([games.find(x=>x.id===${g.id})])">Add reminder</button></div>`}</article>`}function render(){let gs=filtered(),next=gs.find(g=>g.date>=today());$('next').innerHTML=next?`<small>NEXT GAME</small><h2>${next.team} · ${next.opp}</h2>${next.date} · ${fmt(next)} · ${next.venue}<p>${Math.max(0,Math.ceil((new Date(next.date+'T12:00')-new Date())/86400000))} days away (approx.)</p>`:'Season complete';$('period').disabled=mode==='calendar';if(mode==='list'){$('content').innerHTML=gs.filter(g=>$('period').value==='all'||g.date>=today()).map(g=>card(g)).join('')||'No matching games.';return}let y=month.getFullYear(),m=month.getMonth(),n=new Date(y,m+1,0).getDate(),start=new Date(y,m,1).getDay();$('content').innerHTML=`<div class="month"><button onclick="move(-1)">‹</button><h2>${month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h2><button onclick="move(1)">›</button></div><div class="calendar">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<div class="weekday">${d}</div>`).join('')}${'<div></div>'.repeat(start)}${Array.from({length:n},(_,i)=>{let d=`${y}-${String(m+1).padStart(2,'0')}-${String(i+1).padStart(2,'0')}`;return `<div class="day"><b>${i+1}</b>${gs.filter(g=>g.date===d).map(g=>card(g,true)).join('')}</div>`}).join('')}</div>`}function move(n){month.setMonth(month.getMonth()+n);render()}$('listBtn').onclick=()=>{mode='list';$('listBtn').classList.add('active');$('calBtn').classList.remove('active');render()};$('calBtn').onclick=()=>{mode='calendar';$('calBtn').classList.add('active');$('listBtn').classList.remove('active');render()};['team','venue','period'].forEach(id=>$(id).onchange=render);
function esc(s){return s.replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n')}function exportICS(gs){let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Marian Family Basketball//EN','CALSCALE:GREGORIAN','BEGIN:VTIMEZONE','TZID:America/New_York','BEGIN:STANDARD','DTSTART:19701101T020000','RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU','TZOFFSETFROM:-0400','TZOFFSETTO:-0500','END:STANDARD','BEGIN:DAYLIGHT','DTSTART:19700308T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU','TZOFFSETFROM:-0500','TZOFFSETTO:-0400','END:DAYLIGHT','END:VTIMEZONE'];for(let g of gs){let d=g.date.replaceAll('-','');lines.push('BEGIN:VEVENT',`UID:marian-2026-${g.id}@family-calendar`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').split('.')[0]}Z`,g.time?`DTSTART;TZID=America/New_York:${d}T${g.time.replace(':','')}00`:`DTSTART;VALUE=DATE:${d}`,`SUMMARY:${esc(g.team+' '+g.venue+' - '+g.opp+(g.time?'':' (time TBD)'))}`,`LOCATION:${esc(g.site)}`,`DESCRIPTION:${esc(g.note)}`);if(g.time)lines.push('DURATION:PT2H','BEGIN:VALARM','TRIGGER:-PT2H','ACTION:DISPLAY','DESCRIPTION:Basketball game in 2 hours','END:VALARM');lines.push('END:VEVENT')}lines.push('END:VCALENDAR');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar'}));a.download='marian-basketball.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}$('export').onclick=()=>exportICS(filtered());let alerted=new Set();async function check(){if(!('Notification'in window)||Notification.permission!=='granted')return;for(let g of games){if(!g.time)continue;let delta=new Date(g.date+'T'+g.time+':00-05:00')-Date.now();if(delta>0&&delta<=7200000&&!alerted.has(g.id)){try{let r=await navigator.serviceWorker.ready;await r.showNotification(g.team+' vs '+g.opp,{body:fmt(g)+' · '+g.venue,tag:'game-'+g.id});alerted.add(g.id)}catch(e){}}}}$('notify').onclick=async()=>{if(!('Notification'in window)){ $('status').textContent='Notifications unavailable in this browser. Use calendar reminders.';return}let p=await Notification.requestPermission();$('status').textContent=p==='granted'?'In-app alerts enabled while the app is running. For background reminders, import the calendar.':'Permission not granted. Use calendar reminders.';check()};if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});setInterval(check,60000);render();

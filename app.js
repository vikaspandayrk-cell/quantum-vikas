'use strict';
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const paths={
 terminal:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zM6 9l3 3-3 3m6 0h5',
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 map:'M6 14a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm12-12a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM10 18h8a3 3 0 0 0 0-6H6a3 3 0 1 1 0-6h8',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
 cal:'M3 7q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2z M3 10h18M7 3v4m10-4v4M8 14h1m4 0h1m-6 3h1',
 test:'M9 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9zM8 14l3 3 5-6',
 bag:'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm4 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12q10 4 20 0m-10 1v3',
 save:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z',
 settings:'M3 6h5m4 0h9M3 18h10m4 0h4M10 4a2 2 0 1 0 .01 0m5 12a2 2 0 1 0 .01 0M3 12h12m4 0h2m-4-2a2 2 0 1 0 .01 0',
 search:'M10.5 3a7.5 7.5 0 1 0 .01 0M16 16l5 5',moon:'M20 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 11 12Z',
 sun:'M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 menu:'M3 6h18M3 12h18M3 18h18',go:'m9 6 6 6-6 6',check:'m5 12 5 5L20 6',close:'M6 6l12 12M6 18 18 6',
 play:'M6 4v16l14-8z',clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',fire:'M12 22C1 22 1 10 9 6c-1 4 2 5 2 5 3-3 3-6 1-9 10 5 13 20 0 20ZM12 22q-6-2 0-8 6 6 0 8',
 cup:'M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h2a3 3 0 1 1 0 6h-2M6 2q-1 1 0 2t0 2m4-4q-1 1 0 2t0 2m4-4q-1 1 0 2t0 2',
 sort:'M5 4h5M5 9h9M5 14h13M5 19h16',math:'M3 7h7M6.5 3.5v7M14 7h7M4 15l5 5m0-5-5 5m10-4h7m-7 4h7',
 hash:'M4 9h16M3 15h16M10 3 6 21m12-18-4 18',target:'M12 3a9 9 0 1 0 0.01 0M12 7a5 5 0 1 0 .01 0M12 12l9-9M17 7V3m0 4h4',
 bars:'M4 20v-6m8 6V4m8 16V9',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 note:'M5 3h14v14l-4 4H5zM8 8h8m-8 4h5m2 9v-4h4',calc:'M4 2h16v20H4zM8 6h8v3H8zM8 13h1m3 0h1m3 0h.1M8 17h1m3 0h1m3 0h.1',
};
function icon(k){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]||paths.layers}"/></svg>`}
const pad=n=>String(n).padStart(2,'0'), localDay=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
function offset(n){let d=new Date();d.setDate(d.getDate()+n);return d}
const key='quantum-vikas-sheet-v1',initial=()=>({name:'Learner',done:{},stars:{},notes:{},drafts:{},logs:{},tests:[],minutes:120,theme:'dark',active:null});
let s=initial(),volatile=false;
try{
 const existing=localStorage.getItem(key);
 const source=existing??localStorage.getItem('looplane-data-v1');
 if(source)Object.assign(s,JSON.parse(source));
 if(existing===null){
  s.active=null;
  s.theme='dark';
  localStorage.setItem(key,JSON.stringify(s));
 }
}catch{volatile=true}
let toastTimer;
function toast(msg){$('notice').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('notice').textContent='',3200)}
function save(study=false){
 if(study)s.logs[localDay()]=true;
 try{localStorage.setItem(key,JSON.stringify(s));volatile=false}catch{volatile=true;toast('Storage unavailable. Export a backup in Settings.')}
}
const modules=Object.fromEntries(MODULES.map(m=>[m[0],m[1]])), patterns=PROBLEMS.filter(x=>x.kind==='Pattern');
const items=[...LESSONS.map(x=>({id:'d'+x.day,title:x.title,group:modules[x.module]||'Revision',href:'lesson/'+x.day})),...PROBLEMS.map(x=>({id:x.id,title:x.title,group:modules[x.module],href:'problem/'+x.id})),...CORE.map(x=>({id:x.id,title:x.title,group:x.topic,href:'read/'+x.id}))];
const itemMap=Object.fromEntries(items.map(i=>[i.id,i]));
const count=arr=>arr.filter(x=>s.done[x.id||'d'+x.day]).length;
function btn(label,fn,cls='',ico=''){return `<button class="${cls}" onclick="${fn}">${ico?icon(ico):''}${label}</button>`}
function link(label,to,cls='link',ico=''){return `<a class="btn ${cls}" href="#${to}">${ico?icon(ico):''}${label}</a>`}
const ib=(label,fn,ico,cls='')=>`<button class="iconbtn ${cls}" title="${label}" aria-label="${label}" onclick="${fn}">${icon(ico)}</button>`;
const star=id=>ib(s.stars[id]?'Remove bookmark':'Bookmark',`toggle('stars','${id}')`,'save',s.stars[id]?'saved':'');
function mark(id,mini=false){return mini?`<button title="Toggle complete" aria-label="Complete ${esc(itemMap[id].title)}" aria-pressed="${!!s.done[id]}" class="check ${s.done[id]?'checked':''}" onclick="toggle('done','${id}')">${s.done[id]?icon('check'):''}</button>`:btn(s.done[id]?'Completed':'Mark complete',`toggle('done','${id}')`,s.done[id]?'good':'primary','check')}
function toggle(field,id){s[field][id]=!s[field][id];save(field==='done'&&s[field][id]);if(['problem','lesson','read'].includes(route)){
 $('itemactions').innerHTML=actions(id);
 document.querySelector('.streak').innerHTML=icon('fire')+streak();
}else render(false);toast(field==='stars'?(s.stars[id]?'Bookmark saved':'Bookmark removed'):(s.done[id]?'Progress saved':'Marked incomplete'))}
const actions=id=>star(id)+mark(id);
function notes(id){return `<section class="card"><h2>My notes</h2><textarea class="note" aria-label="My notes" oninput="s.notes['${id}']=this.value;save()" placeholder="Write a dry run, a doubt or a revision tip…">${esc(s.notes[id])}</textarea><small>Saved in this browser</small></section>`}
const track=(n,d)=>`<span class="track"><i style="width:${d?n*100/d:0}%"></i></span>`;
const square=(ico,n=0)=>`<span class="square c${n%6}">${icon(ico)}</span>`;
const icons=['cup','math','sort','home','hash','search','code','map','layers','hash','target','layers','bars','map','map','sort','map','home','code'];
const tag=l=>`<span class="tag ${l}">${l}</span>`;
const blank=t=>`<div class="inset muted">${t}</div>`;
function menu(show){document.body.classList.toggle('open',show)}
$('sidebar').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
function theme(){s.theme=s.theme==='dark'?'light':'dark';save();document.documentElement.classList.toggle('dark',s.theme==='dark');$('theme').innerHTML=icon(s.theme==='dark'?'sun':'moon')}
let route,arg,sub,timer;
Object.assign(paths,{
 panel:'M4 4h16q1 0 1 2v13q0 1-1 1H4q-1 0-1-1V5q0-1 1-1M9 4v16',
 db:'M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0',
 expand:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',
 fold:'M3 4l9 8 9-8M3 12l9 8 9-8',
 unfold:'M5 8l7-6 7 6M5 16l7 6 7-6',
 shuffle:'M3 6h3q2 0 5 5l2 3q2 4 5 4h3m-4-4 4 4-4 4M3 18h3q2 0 4-4m3-5q2-3 5-3h3m-4-4 4 4-4 4',
 right:'M4 12h16M14 6l6 6-6 6',upRight:'M5 19 19 5M6 5h13v13',
 down:'M6 9l6 6 6-6',bulb:'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
 medal:'M8 16v6l4-2 4 2v-6M12 2a7.5 7.5 0 1 0 .01 0M9 10l2 2 4-4',
 zap:'M14 2 4 14h7l-1 8 10-12h-7z', chart:'M10 3a9 9 0 1 0 11 11H10V3ZM14 2v8h8a9 9 0 0 0-8-8Z',
});
const nav=[
 ['home','Dashboard','home'],['hub','Prep Hub','layers','Preparation'],['sheet','A2Z DSA Sheet','list'],['roadmap','DSA Lessons','book'],['core','Core CS','db'],['interview','Interview Prep','bag'],
 ['practice','DSA Problems','code','Practice'],['sql','SQL Practice','terminal'],['aptitude','Aptitude','calc'],['tests','Mock Tests','test'],
 ['compiler','Java IDE','cup','My space'],['saved','Bookmarks','save'],['notes','My Notes','note']
];
function streak(){let start=s.logs[localDay()]?0:1,n=0;while(s.logs[localDay(offset(-start-n))])n++;return n}
function sideToggle(){if(matchMedia('(max-width: 1000px)').matches)menu(true);else document.body.classList.toggle('narrow')}
function zenMode(){document.body.classList.toggle('zen');$('zen').innerHTML=icon('expand')+(document.body.classList.contains('zen')?'Exit Zen':'Zen mode')}
function render(fresh=true){
 if(busy)stopJob();clearInterval(timer);menu(false);
 if(fresh){$('modal').close();window.scrollTo(0,0);document.body.classList.remove('zen')}
 ;[route,arg,sub]=location.hash.slice(1).split('/');
 const views={sheet,home,hub,roadmap,practice,sql,problem,compiler:compilerPage,lesson,tests,quiz,result,core:library,read,aptitude,interview:library,saved,notes:saved,settings};
 if(!Object.hasOwn(views,route))route='sheet';
 const section=({lesson:'roadmap',problem:'practice',read:CORE.find(x=>x.id===arg)?.topic.includes('Interview')?'interview':'core',quiz:'tests',result:'tests'})[route]||route;
 const title=nav.find(x=>x[0]===section)?.[1]||'Settings';
 document.title=title+' · Quantum Vikas';
 document.documentElement.classList.toggle('dark',s.theme==='dark');
 let side=$('sidebar'),top=side.scrollTop;
 side.innerHTML=`<a class="brand" href="#sheet" aria-label="Quantum Vikas">${brandMark}<span>Quantum<small>Vikas</small></span></a>
 <nav class="nav">${nav.map(([u,t,i,h])=>(h?`<div class="navlabel">${h}</div>`:'')+`<a title="${t}" href="#${u}" ${u===section?'aria-current="page"':''} class="navlink ${u===section?'active':''}">${icon(i)}<span>${t}</span></a>`).join('')}</nav>
 <div class="navend"><a href="#settings" title="Settings" class="navlink ${section==='settings'?'active':''}">${icon('settings')}<span>Settings</span></a></div>`;
 side.scrollTop=top;
 $('header').innerHTML=`<div class="row">${ib('Toggle navigation','sideToggle()','panel')}<a class="miniLogo" href="#sheet">${brandMark}Quantum Vikas</a><div class="crumb">${['home','hub','settings'].includes(section)?'':`<a href="#hub">Prep Hub</a>${icon('go')}`}${section==='sheet'?`<a href="#roadmap">DSA</a>${icon('go')}`:''}${title}</div></div>
 <div class="headtools"><button aria-label="Search" class="searchbar" onclick="search()">${icon('search')}<span>Search anything</span><kbd>/</kbd></button>
 <button class="iconbtn" id="theme" aria-label="Switch theme" title="Switch theme" onclick="theme()">${icon(s.theme==='dark'?'sun':'moon')}</button>
 <a class="streak" title="Study streak" href="#home">${icon('fire')}${streak()}</a>
 <a href="#settings" class="avatar" aria-label="Profile and settings" title="${esc(s.name)}">${esc(s.name==='Learner'?'V':s.name[0].toUpperCase())}</a></div>`;
 const head=['home','sheet','problem','lesson','read','quiz','result','compiler'].includes(route)?'':`<h1 class="sectionTitle">${title}</h1>`;
 $('page').innerHTML=(volatile?blank('Storage is unavailable. Progress lives in this tab only.'):'')+head+(views[route]()||blank('This item is unavailable. '+link('Open sheet','sheet')));
 numberLines();if($('groups'))refreshSheet();if($('rows'))filterProblems();if($('clock')){tick();timer=setInterval(tick,1000)}
 if(route==='problem')changeTab(sub);
 if(fresh&&route==='sheet'&&sheetUI.y)window.scrollTo(0,sheetUI.y);
}
function dayLink(l){return `<a class="tile" href="#lesson/${l.day}">${icon(s.done['d'+l.day]?'check':'book')}<span class="grow">${esc(l.title)}</span>${icon('go')}</a>`}
function roadmap(){return `<div class="stack"><div class="between wrap"><p class="muted">Hindi + English explanations, Java examples and interactive dry runs.</p>${link('Practice sheet','sheet','primary','list')}</div><div class="grid lessonGrid">${[...Object.entries(modules),['all','Revision']].map(([id,t],i)=>`<section class="card flat"><div class="inset row">${square(icons[i],i)}<h2>${t}</h2></div>${LESSONS.filter(l=>l.module===id).map(l=>savedRow(itemMap['d'+l.day])).join('')}</section>`).join('')}</div></div>`}
function hub(){return `<div class="grid hub">${nav.filter(([u])=>!['home','hub','saved','notes'].includes(u)).map(([u,t,i],n)=>`<a class="card" href="#${u}"><div class="between">${square(i,n)}${icon('upRight')}</div><h2>${t}</h2><p>${['20 topics with Java solutions','Bilingual guides and quizzes','OS, DBMS, OOP & networks','HR and spoken English','Filter all 500 exercises','Build and check SQL queries','Quant and logical reasoning','Timed tests with answer reviews','Write Java and run custom tests'][n]}</p></a>`).join('')}</div>`}
function home(){
 const last=activeSheet().find(p=>!s.done[p.id])||PROBLEMS[0];
 return `<div class="stack"><h1>Welcome, ${esc(s.name)}!</h1><div class="grid">${[['Problems solved','sheet',PROBLEMS],['Lessons completed','roadmap',LESSONS],['CS & interview topics','core',CORE]].map(([t,u,a])=>`<a class="card stat" href="#${u}"><div class="between">${t}${icon('go')}</div><strong>${count(a)} <small>/ ${a.length}</small></strong>${track(count(a),a.length)}</a>`).join('')}</div>
 <div class="columns"><div class="stack"><section class="card"><h2>Continue practice</h2><div class="space">${problemRow(last)}</div><div class="space">${link('Open sheet','sheet','primary','list')}</div></section><section class="card flat"><h2 class="inset">Recent tests</h2>${s.tests.slice(0,4).map((t,i)=>`<a class="tile" href="#result/${i}"><b class="grow">${esc(t.title)}</b>${t.score} / ${t.ids.length}${icon('go')}</a>`).join('')||blank(link('Try a mock test','tests'))}</section></div>
 <div class="stack"><section class="card"><h2>Study streak</h2><strong class="statNum">${streak()} days</strong><small>${Object.keys(s.logs).length} active days in this browser</small></section>${quickLinks()}</div></div></div>`
}
function saved(){let k=route==='notes'?'notes':'stars',arr=items.filter(i=>s[k][i.id]);return `<section class="card flat"><div class="inset between"><h2>${arr.length} items</h2>${link('A2Z Sheet','sheet')}</div>${arr.map(savedRow).join('')||blank('Nothing here yet. '+link('Open the sheet','sheet'))}</section>`}


const videos={
 java:'UmnCZ7-9yDY',math:'1xNbjMdbjug',sort:'HGk_ypEuS24',array:'37E9ckMDdTk',hash:'KEs5UyBJ39g',
 search:'MHf6awe89xw',string:'cSLNV2CZ8j4',list:'Nq7ok-OyEpg',rec:'yVdKa8dnKiE',bit:'qQd-ViW7bfk',
 stack:'tqQ5fTamIN4',window:'9kdHxplyl5I',heap:'Qf-TDPr0nYw',greedy:'DIX2p7vb9co',tree:'_ANrF3FJm7I',
 bst:'p7-9UvDQZ3w',graph:'M3_pLsDdeuU',dp:'tyB0ztf0DNY',trie:'dBGUmUQhjaM',advanced:'GTJr8OvyEVQ'
};
function studyTopic(i){
 const t=topics[i-1];
 $('modal').innerHTML=`<div class="between"><h2>${t.title}</h2>${ib('Close',"$('modal').close()",'close')}</div><p class="muted space">Hindi + English · Java examples & quick checks</p><div class="space">${t.lessons.map(dayLink).join('')}</div>`;
 $('modal').showModal()
}
const topics=[
 ['java','Learn the Basics of Java'],['math','Basic Maths & Number Theory'],['sort','Sorting Techniques'],['array','Arrays'],['hash','Hashing'],['search','Binary Search'],['string','Strings'],['list','Linked Lists'],['rec','Recursion & Backtracking'],['bit','Bit Manipulation'],['stack','Stacks & Queues'],['window','Sliding Window & Two Pointers'],['heap','Heaps & Priority Queues'],['greedy','Greedy Algorithms'],['tree','Binary Trees'],['bst','Binary Search Trees'],['graph','Graphs'],['dp','Dynamic Programming'],['trie','Tries'],['advanced','Advanced Strings']
].map(([id,title],i)=>{let mod=id==='advanced'?'trie':id;return {id,title,index:i+1,lessons:LESSONS.filter(l=>l.module===mod),ps:PROBLEMS.filter(p=>(['p507','p547'].includes(p.id)?'advanced':p.module)===id)}});
const activeSheet=()=>topics.flatMap(t=>t.ps);
const sheetUI={text:'',difficulty:'',status:'',type:'',open:new Set(['java']),y:0};
const sheetFilters=[['difficulty','Difficulty',['Easy','Medium','Hard']],['status','Status',['Unsolved','Solved','Bookmarked','With notes']],['type','Type',['Core','Combo']]];
function matchTopics(){
 const {text,difficulty,status,type}=sheetUI,term=text.trim().toLowerCase();
 return topics.map(t=>({...t,show:t.ps.filter(p=>
 (!term||(p.title+' '+t.title+' '+modules[p.module]).toLowerCase().includes(term))&&
 (!difficulty||p.level===difficulty)&&(!type||p.kind===(type==='Core'?'Pattern':'Combo'))&&
 (!status||(status==='Solved'?s.done[p.id]:status==='Unsolved'?!s.done[p.id]:status==='With notes'?s.notes[p.id]:s.stars[p.id])))})).filter(t=>t.show.length)
}
function stats(){
 const n=count(PROBLEMS),total=PROBLEMS.length,ratio=Math.round(n/total*1000)/10;
 return `<section class="card progress"><div class="between"><h2>Your Progress</h2><span class="pct">${ratio}%</span></div>
 <div class="progressDetail"><div class="wheel" style="--ratio:${ratio}%"><div><b>${n}<em>/${total}</em></b><small>Solved</small></div></div>
 <div class="breakdown">${['Easy','Medium','Hard'].map(level=>{let a=PROBLEMS.filter(p=>p.level===level);return `<div class="${level}"><i></i>${level}<b>${count(a)}<em>/${a.length}</em></b></div>`}).join('')}</div></div></section>`
}
function quickLinks(){return `<section class="card shortcuts"><h2>Quick Links</h2>${[['book','DSA Lessons','roadmap'],['test','Mock Tests','tests'],['save','My Bookmarks','saved']].map(([i,t,u])=>`<a href="#${u}">${icon(i)}<span class="grow">${t}</span>${icon('go')}</a>`).join('')}</section>`}
function sheet(){
 const today=new Date(),p=patterns[Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000)%patterns.length];
 const n=count(PROBLEMS),next=activeSheet().find(p=>!s.done[p.id])||PROBLEMS[0];
 return `<div class="sheetGrid">
 <section class="intro"><div class="row"><h1><span>A2Z</span> DSA Sheet</h1><a href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet" target="_blank" rel="noopener" class="source" title="View Striver’s original syllabus on TakeUForward" aria-label="View syllabus reference">${icon('upRight')}</a></div>
 <p>Master data structures and algorithms, one topic at a time.</p>
 <div class="actions"><a class="btn primary" href="#problem/${next.id}">${icon('play')}${n===0?'Start solving':n===PROBLEMS.length?'Review sheet':'Continue solving'}</a><button id="zen" onclick="zenMode()">${icon('expand')}${document.body.classList.contains('zen')?'Exit Zen':'Zen mode'}</button></div>
 </section>
 ${stats()}
 <div class="sheetBody">
 <div class="controls"><label class="query">${icon('search')}<input type="search" aria-label="Search sheet" placeholder="Search topics or problems" id="sheetSearch" value="${esc(sheetUI.text)}" oninput="sheetUI.text=this.value;refreshSheet(true)"></label>
 <button id="filters" onclick="openFilters()">${icon('settings')}Filters</button>
 ${ib('Random problem','randomPick()','shuffle')}
 <button id="expandAll" onclick="expandTopics()" aria-label="Expand all"></button></div>
 <div id="filterState"></div><div id="groups"></div>
 <footer>Independent Java practice set · ${patterns.length} core problems and ${PROBLEMS.length-patterns.length} two-step combinations.</footer>
 </div>
 <div class="resources">
 <section class="labCard">${playArt}<h2>Java Playground</h2><p>Run Java code and<br>check your test cases.</p><a href="#compiler" class="btn">Open IDE ${icon('upRight')}</a></section>
 <section class="card daily"><div class="row">${icon('zap')}<h2>Problem of the Day</h2></div><h3>${esc(p.title)}</h3><div class="row">${tag(p.level)}<small>${esc(modules[p.module])}</small></div><a class="btn" href="#problem/${p.id}">${s.done[p.id]?'Review problem':'Solve now'} ${icon('right')}</a></section>
 ${quickLinks()}</div></div>`
}
function openFilters(){
 $('modal').innerHTML=`<form id="filterForm"><div class="between"><h2>Filter problems</h2>${ib('Close', "$('modal').close();return false",'close')}</div>
 ${sheetFilters.map(([k,title,vals])=>`<label class="field space">${title}<select name="${k}"><option value="">All</option>${vals.map(v=>`<option ${sheetUI[k]===v?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}
 <div class="between space"><button type="button" class="link" onclick="clearSheet()">Reset filters</button><button class="primary">Apply filters</button></div></form>`;
 $('filterForm').onsubmit=e=>{e.preventDefault();Object.assign(sheetUI,Object.fromEntries(new FormData(e.target)));$('modal').close();refreshSheet(true)};
 $('modal').showModal()
}
function clearSheet(){$('modal').close();sheetUI.text=$('sheetSearch').value='';for(let [k] of sheetFilters)sheetUI[k]='';refreshSheet(true)}
function randomPick(){const all=matchTopics().flatMap(t=>t.show);if(!all.length)return toast('No matches. Clear the filters first.');location.hash='problem/'+all[Math.floor(Math.random()*all.length)].id}
function expandTopics(){
 const a=matchTopics();sheetUI.open=new Set(a.every(t=>sheetUI.open.has(t.id))?[]:a.map(t=>t.id));refreshSheet()
}
function topicToggle(id){
 const a=sheetUI.open;if(a.has(id))a.delete(id);else a.add(id);
 const current=matchTopics(),t=current.find(t=>t.id===id);
 $('group-'+id).innerHTML=group(t);updateExpand(current)
}
function updateExpand(a){
 const all=a.length&&a.every(t=>sheetUI.open.has(t.id)),desc=all?'Collapse all':'Expand all',el=$('expandAll');
 el.setAttribute('aria-label',desc);el.title=desc;el.disabled=!a.length;
 el.innerHTML=icon(all?'fold':'unfold')+`<span>${desc}</span>`
}
function refreshSheet(auto=false){
 const a=matchTopics(),matches=a.reduce((n,t)=>n+t.show.length,0),f=sheetFilters.map(([k])=>sheetUI[k]).filter(Boolean),filtered=!!(f.length||sheetUI.text.trim());
 if(auto)sheetUI.open=new Set(filtered?a.map(t=>t.id):['java']);
 $('filters').classList.toggle('on',f.length>0);
 $('filterState').innerHTML=filtered?`<div class="between"><small>${matches} ${matches===1?'match':'matches'} ${f.length?'· '+f.join(' · '):''}</small>${btn('Clear all','clearSheet()','link')}</div>`:'';
 $('groups').innerHTML=a.map(t=>`<section id="group-${t.id}" class="topic">${group(t)}</section>`).join('')||blank('No matching problems. Try another topic or clear the filters.');updateExpand(a)
}
function group(t){
 const active=sheetUI.open.has(t.id),n=count(t.show);
 return `<button class="groupBtn" onclick="topicToggle('${t.id}')" aria-expanded="${active}"><span class="index">${pad(t.index)}</span><span class="grow">${t.title}</span>${track(n,t.show.length)}<small>${n}/${t.show.length}</small>${icon('down')}</button>
 ${active?`<div class="tasks"><div class="learnBar"><button onclick="studyTopic(${t.index})">${icon('book')}Study material ${icon('go')}</button><small>${t.lessons.length} lesson${t.lessons.length>1?'s':''} · Hindi + English</small><a class="watch" title="Topic video on YouTube" href="https://www.youtube.com/watch?v=${videos[t.id]}" target="_blank" rel="noopener noreferrer">${icon('play')}Video ${icon('upRight')}</a></div>
 <div class="task cap"><span>Status</span><span>Problem</span><span>Difficulty</span><span>Solve</span><span>Editorial</span><span>Notes</span><span>Save</span></div>${t.show.map(task).join('')}</div>`:''}`
}
function task(p){
 let u='#problem/'+p.id;
 return `<div class="task">${mark(p.id,true)}<a class="problemName" href="${u}">${esc(p.title)}</a><span class="level ${p.level}">${p.level}</span><a class="taskLink solve" href="${u}" title="Solve in Java" aria-label="Solve ${esc(p.title)}">${icon('code')}</a>
 <a class="taskLink" href="${u}/editorial" title="View solution" aria-label="Editorial for ${esc(p.title)}">${icon('book')}</a>${ib('Notes for '+esc(p.title),`editNote('${p.id}')`,'note',s.notes[p.id]?'on':'')}${star(p.id)}</div>`
}
function editNote(id){
 $('modal').innerHTML=`<div class="between"><h2>${esc(itemMap[id].title)}</h2>${ib('Close',"$('modal').close()",'close')}</div><div class="space">${notes(id)}</div><div class="space">${btn('Done',"$('modal').close()",'primary')}</div>`;
 $('modal').onclose=()=>{if(route==='sheet')refreshSheet();$('modal').onclose=null};
 $('modal').showModal();$('modal').querySelector('textarea').focus()
}
window.addEventListener('scroll',()=>{if(route==='sheet'&&$('groups'))sheetUI.y=window.scrollY},{passive:true});
if('scrollRestoration' in history)history.scrollRestoration='manual';
function changeTab(key){
 if(!$('workspaceTabs'))return;
 const target=['editorial','notes'].includes(key)?key:'description';
 for(const b of $('workspaceTabs').children){b.setAttribute('aria-pressed',b.dataset.key===target);$('tab-'+b.dataset.key).hidden=b.dataset.key!==target}
}
function problem(){
 const p=activeProblem();if(!p)return;
 const ps=activeSheet(),next=ps[ps.indexOf(p)+1];
 return `<div class="stack"><div class="between wrap">${link('A2Z DSA Sheet','sheet','link','list')}<div id="itemactions" class="actions">${actions(p.id)}</div></div>
 <div class="columns codegrid"><div class="stack"><section class="card flat probView">
 <div id="workspaceTabs">${[['description','Problem','note'],['editorial','Editorial','book'],['notes','Notes','save']].map(([k,t,i])=>`<button data-key="${k}" onclick="changeTab('${k}')">${icon(i)}${t}</button>`).join('')}</div>
 <div class="inset text"><div class="wrap">${tag(p.level)}<small>${modules[p.module]} · ${p.kind==='Combo'?'Combo':'Core'}</small></div><h2 class="space">${esc(p.title)}</h2>
 <div id="tab-description"><p>${esc(p.task)}</p>
 <div class="between space"><h3 style="margin:0">Test cases</h3><select id="selectedCase" aria-label="Sample case" onchange="reportSample(+this.value)">${examplesFor(p).map((_,i)=>`<option value="${i}">Case ${i+1}</option>`).join('')}</select></div>
 <div id="sample">${sampleBlock(p)}</div>
 <div class="actions space"><input id="prediction" aria-label="Predicted output" placeholder="Predict the output" class="grow">${btn('Check prediction','prediction()')}</div><div id="comparison" role="status"></div>
 <details class="panel"><summary>Hint</summary><p>${esc(p.hint)}</p></details>
 ${p.url?`<p><a href="${p.url}" target="_blank" rel="noopener">Related LeetCode problem ↗</a></p>`:''}</div>
 <div id="tab-editorial" hidden><h3>Approach</h3><p>${esc(p.hint)}</p><p>${esc(p.complexity)}</p><h3>Java solution</h3><div class="actions space">${btn('Load in editor',"loadDraft('answer')",'primary')}${btn('Copy code',"copyCode()")}</div><pre id="reference">${esc(format(p.code))}</pre></div>
 <div id="tab-notes" class="space" hidden>${notes(p.id)}</div></div></section>
 <div class="card flat"><h2 class="inset">Related lessons</h2>${LESSONS.filter(l=>l.module===p.module).map(dayLink).join('')}</div>${next?link('Next problem','problem/'+next.id,'primary'):''}</div>${codePanel(p)}</div></div>`
}

const sqlTasks=[
 ['List all names in alphabetical order.','SELECT name|FROM candidates|ORDER BY name ASC','WHERE score > 80','name\nAsha\nKabir\nNeha\nRavi','ASC में नाम A से Z की ओर आते हैं।'],
 ['Show the names of candidates scoring at least 80 in alphabetical order.','SELECT name|FROM candidates|WHERE score >= 80|ORDER BY name ASC','WHERE score > 80','name\nAsha\nKabir\nNeha','At least में 80 भी शामिल है, इसलिए >= इस्तेमाल करें।'],
 ['Find the average score for the MCA group.','SELECT AVG(score)|FROM candidates|WHERE course = \'MCA\'','GROUP BY name','AVG(score)\n85','पहले MCA की दोनों rows चुनो, फिर 90 और 80 का average लो।'],
 ['Return the name and score of the top scorer.','SELECT name, score|FROM candidates|ORDER BY score DESC|LIMIT 1','ORDER BY score ASC','name | score\nAsha | 90','DESC बड़े score को पहले रखता है। LIMIT 1 पहली row देता है।'],
 ['Count candidates by course. Show courses in alphabetical order.','SELECT course, COUNT(*)|FROM candidates|GROUP BY course|ORDER BY course ASC','GROUP BY name','course | COUNT(*)\nBCA    | 2\nMCA    | 2','हर course के लिए एक group बनता है। COUNT(*) सभी rows गिनता है।'],
 ['List courses whose average score is greater than 80.','SELECT course|FROM candidates|GROUP BY course|HAVING AVG(score) > 80','WHERE AVG(score) > 80','course\nMCA','Aggregate पर condition के लिए HAVING लिखते हैं। BCA का average 75 है।']
];
let assembled=[],choices=[];
function sql(){
 const idx=Number(arg||0);if(!Number.isInteger(idx)||!sqlTasks[idx])return;
 const [task,src,extra]=sqlTasks[idx];assembled=[];choices=shuffle([...src.split('|'),extra]);
 return `<div class="columns"><section class="card text"><div class="between"><h2>Query builder</h2><small>${idx+1} / ${sqlTasks.length}</small></div><p>${task}</p><p class="muted small">Tap clauses in order. One clause is extra. This exercise checks the sequence against a sample query.</p><div class="actions space">${choices.map((v,i)=>`<button id="clause${i}" onclick="assembled.push(${i});drawSQL()"><code>${esc(v)}</code></button>`).join('')}</div><pre id="queryText">Select a clause…</pre><div class="actions space">${btn('Check query','checkSQL('+idx+')','primary')}${btn('Undo','assembled.pop();drawSQL()')}${btn('Clear','assembled=[];drawSQL()')}</div><div role="status" id="sqlFeedback"></div></section>
 <div class="stack"><div class="card text"><h2>candidates</h2><pre>name  | course | score\nAsha  | MCA    | 90\nRavi  | BCA    | 65\nNeha  | MCA    | 80\nKabir | BCA    | 85</pre></div><div class="card"><h2>Exercises</h2><div class="pills space">${sqlTasks.map((_,i)=>btn(i+1,`location.hash='sql/${i}'`,idx===i?'selected':s.sqlDone?.[i]?'good':'')).join('')}</div></div></div></div>`
}
function drawSQL(){
 $('queryText').textContent=assembled.length?assembled.map(i=>choices[i]).join('\n')+';':'Select a clause…';
 choices.forEach((v,i)=>$('clause'+i).disabled=assembled.includes(i));$('sqlFeedback').textContent=''
}
function checkSQL(idx){
 const [,src,,out,hint]=sqlTasks[idx],ok=assembled.map(i=>choices[i]).join('|')===src;
 if(ok){s.sqlDone??={};s.sqlDone[idx]=true;save(true)}
 $('sqlFeedback').innerHTML=`<div class="panel ${ok?'good':'wrong'}"><b>${ok?'Correct query':'Try again'}</b><p>${hint}</p>${ok?`<pre>${esc(out)}</pre>${idx+1<sqlTasks.length?link('Next exercise','sql/'+(idx+1)):'Final exercise complete.'}`:''}</div>`
}

function search(){
 $('modal').innerHTML=`<div class="between"><h2>Search Quantum Vikas</h2>${ib('Close',"$('modal').close()",'close')}</div><input type="search" id="lookup" aria-label="Search library" placeholder="Try binary search or SQL" oninput="showMatches(this.value)"><div id="matches"></div>`;
 $('modal').showModal();$('lookup').focus();showMatches('')
}
function showMatches(v){$('matches').innerHTML=items.filter(i=>(i.title+' '+i.group).toLowerCase().includes(v.trim().toLowerCase())).slice(0,30).map(i=>`<a class="tile" onclick="$('modal').close()" href="#${i.href}"><span class="grow"><b>${i.title}</b><small>${i.group}</small></span>${icon('go')}</a>`).join('')||blank('No matching topics.')}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!$('modal').open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();search()}if(e.key==='Escape')menu(false)});
function showQuiz(q,idx){
 const o=order(q,idx);
 return `<div class="card text"><h2>Quick check</h2><p>${esc(q.q)}</p>${o.map(j=>`<label class="option"><input type="radio" name="quick" value="${j}">${esc(q.options[j])}</label>`).join('')}<div class="actions space">${btn('Check answer','quick('+idx+')','primary')}<span id="feedback" role="status"></span></div></div>`
}
function order(q,seed){let n=q.options.length;return q.options.map((_,i)=>(i+seed*7+2)%n)}
function quick(i){let el=document.querySelector('input[name=quick]:checked'),q=ALL_QUIZ[i];if(!el)return toast('Select an answer first.');let ok=+el.value===q.answer;$('feedback').innerHTML=`<div class="panel ${ok?'good':'wrong'}">${ok?'Correct. ':'Review this. '+esc(q.options[q.answer])+'. '}${esc(q.why)}</div>`;save(true)}
function lesson(){
 const l=LESSONS[+arg-1];if(!l)return;let id='d'+l.day;s.last=l.day;save();
 const extra=GUIDE[l.day-1], ps=patterns.filter(p=>l.module==='all'||p.module===l.module);
 return `<div class="stack"><div class="between wrap">${link('All lessons','roadmap','link','book')}<div id="itemactions" class="actions">${actions(id)}</div></div>
 <div class="columns"><div class="stack"><article class="card text"><span class="tag">${modules[l.module]||"Revision"} · ${l.minutes} min</span><h2 class="space">${l.title}</h2><p lang="hi">${esc(l.hindi)}</p><p>${esc(l.english)}</p>
 <h3>Worked example</h3><p>${esc(extra[0])}</p><div class="panel" id="trace">${traceCard(l.day)}</div><h3>Java snippet</h3><pre>${esc(format(l.code))}</pre><small>Lesson snippets may assume surrounding methods or variables. Practice contains complete programs.</small>
 <div class="panel"><b>Watch for this</b><p>${esc(extra[1])}</p></div><h3>Try it yourself</h3><p>${esc(l.task)}</p></article>${showQuiz(ALL_QUIZ[l.day-1],l.day-1)}
 <div class="between">${l.day>1?link('Previous lesson','lesson/'+(l.day-1)):'<span></span>'}${link(l.day<30?'Next lesson':'Take a mock',l.day<30?'lesson/'+(l.day+1):'tests','primary')}</div></div>
 <div class="stack"><div class="card flat"><div class="inset"><h2>Practice this topic</h2></div>${ps.slice(0,5).map(p=>`<a class="tile" href="#problem/${p.id}"><div class="grow"><b>${p.title}</b><small>${p.level} · Java</small></div>${icon('go')}</a>`).join('')}<div class="inset">${link('All problems','practice/'+l.module)}</div></div>${notes(id)}</div></div></div>`
}
let filter={text:'',topic:'',level:'',kind:'',status:'',page:1};
function select(k,title,options){return `<label class="field">${title}<select id="f${k}" onchange="filter.${k}=this.value;filter.page=1;filterProblems()"><option value="">All</option>${Object.entries(options).map(([v,t])=>`<option value="${v}" ${filter[k]===v?'selected':''}>${t}</option>`).join('')}</select></label>`}
function practice(){
 if(arg&&filter.from!==arg)filter={text:'',topic:Object.hasOwn(modules,arg)?arg:'',level:'',kind:'',status:'',page:1,from:arg};
 if(!arg&&filter.from)filter={text:'',topic:'',level:'',kind:'',status:'',page:1};
 return `<div class="stack"><section class="card"><div class="between"><h2>Java problem bank</h2>${btn('Reset filters',"filter={text:'',topic:'',level:'',kind:'',status:'',page:1,from:arg};render(false)",'link')}</div><p class="small muted" style="margin:10px 0 19px">${patterns.length} core problems and ${PROBLEMS.length-patterns.length} two-step combinations. Each includes a Java solution.</p>
 <div class="filters"><label class="field">Find a problem<input type="search" placeholder="Search problem titles" value="${esc(filter.text)}" oninput="filter.text=this.value;filter.page=1;filterProblems()"></label>${select('topic','Topic',modules)}${select('level','Difficulty',{Easy:'Easy',Medium:'Medium',Hard:'Hard'})}${select('kind','Type',{Pattern:'Core',Combo:'Combo'})}${select('status','Status',{todo:'Unsolved',done:'Solved',saved:'Saved'})}</div></section>
 <div class="card flat" id="rows"></div></div>`
}
function problemRow(p){return `<div class="listitem">${mark(p.id,true)}<a class="grow titlelink" href="#problem/${p.id}"><b>${esc(p.title)}</b><small class="muted" style="font-weight:400">${modules[p.module]} · ${p.kind==='Combo'?'Combo':'Core'}</small></a>${tag(p.level)}${star(p.id)}</div>`}
function filterProblems(){
 const f=filter,arr=PROBLEMS.filter(p=>(!f.topic||f.topic===p.module)&&(!f.level||f.level===p.level)&&(!f.kind||f.kind===p.kind)&&(!f.status||(f.status==='todo'?!s.done[p.id]:f.status==='done'?s.done[p.id]:s.stars[p.id]))&&(p.title+' '+modules[p.module]).toLowerCase().includes(f.text.trim().toLowerCase()));
 const pages=Math.ceil(arr.length/15)||1;f.page=Math.min(f.page,pages);
 $('rows').innerHTML=`<div class="between inset"><h2>${arr.length} result${arr.length===1?'':'s'}</h2><small>${count(arr)} solved</small></div>${arr.slice(15*(f.page-1),15*f.page).map(problemRow).join('')||blank('No matching problems. Try clearing a filter.')}
 <div class="between inset"><button ${f.page<=1?'disabled':''} onclick="filter.page--;filterProblems();scrollTo(0,0)">Previous</button><small>${f.page} of ${pages}</small><button ${f.page>=pages?'disabled':''} onclick="filter.page++;filterProblems();scrollTo(0,0)">Next</button></div>`
}
function format(code){
 // Insert whitespace only between Java tokens, preserving literals, comments and for headers.
 let out='',depth=0,line='',quote='',paren=0;
 const flush=()=>{if(line.trim())out+='  '.repeat(depth)+line.trim()+'\n';line=''};
 for(let i=0;i<code.length;i++){
  let c=code[i];
  if(quote){line+=c;if(c==='\\')line+=code[++i];else if(c===quote)quote='';continue}
  if(c==='"'||c==="'"){quote=c;line+=c;continue}
  if(c==='/'&&code[i+1]==='/'){let end=code.indexOf('\n',i);if(end<0)end=code.length;line+=code.slice(i,end);i=end-1;flush();continue}
  if(c==='(')paren++;if(c===')')paren--;
  if(c==='{'&&/new (int|long|boolean|String)\[\]$/.test(line)&&!code.slice(i,code.indexOf('}',i)).includes('\n')){let end=code.indexOf('}',i);if(end>i){line+=code.slice(i,end+1);i=end;continue}}
  if(c==='{'){line+=' {';flush();depth++}
  else if(c==='}'){flush();depth=Math.max(0,depth-1);line='}';if(!/[,;)}]/.test(code[i+1]||''))flush()}
  else if(c==='\n')flush();
  else{line+=c;if(c===';'&&paren===0)flush()}
 }flush();return out.trim()
}
const activeProblem=()=>PROBLEMS.find(p=>p.id===arg);
function reportSample(i){
 let p=activeProblem(),a=[p,...p.cases||[]][i];if(!a)return;
 $('runOne').textContent='Test case '+(i+1);$('sample').innerHTML=sampleBlock(a);$('reference').textContent=format(a.code);$('prediction').value='';$('comparison').textContent='';
}
const sampleBlock=p=>`<p><b>Input / setup</b></p><pre>${esc(p.input)}</pre>${p.trace?`<details><summary>Intermediate sequence</summary><code>${esc(p.trace)}</code></details>`:''}<details><summary>Expected output</summary><pre id="output">${esc(p.output===''?'(empty)':p.output)}</pre></details>`;
function prediction(){let t=$('prediction').value.trim();let out=$('output').textContent;if(!t&&out!=='(empty)')return toast('Enter your prediction.');let ok=t===out||(!t&&out==='(empty)');$('comparison').innerHTML=`<div class="panel ${ok?'good':'wrong'}">${ok?'Correct output.':'Try another trace. Expected '+esc(out)}</div>`;save(true)}
async function copyCode(){try{await navigator.clipboard.writeText($('reference').textContent);toast('Code copied')}catch{let r=document.createRange();r.selectNodeContents($('reference'));let sel=getSelection();sel.removeAllRanges();sel.addRange(r);toast('Code selected. Use Copy on your device.')}}
function download(name,body){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
function library(){
 const arr=CORE.filter(x=>x.topic.includes('Interview')===(route==='interview'));
 return `<div class="stack">${[...new Set(arr.map(x=>x.topic))].map(t=>`<section class="card flat"><div class="between inset"><h2>${t}</h2>${link('Topic quiz','tests/'+CORE.find(x=>x.topic===t).id)}</div>${arr.filter(x=>x.topic===t).map(x=>savedRow(itemMap[x.id])).join('')}</section>`).join('')}</div>`
}
function read(){let n=CORE.findIndex(x=>x.id===arg),c=CORE[n];if(!c)return;
 return `<div class="stack"><div class="between wrap">${link(c.topic,c.topic.includes('Interview')?'interview':'core','link','book')}<div id="itemactions" class="actions">${actions(c.id)}</div></div><div class="columns"><div class="stack"><section class="card text"><h2>${esc(c.title)}</h2><p>${esc(c.notes)}</p><div class="panel"><b>Interview practice</b><p>${esc(REVIEW[n][1])}</p></div></section>${showQuiz(ALL_QUIZ[30+n],30+n)}${CORE[n+1]?link('Next topic','read/'+CORE[n+1].id):''}</div>${notes(c.id)}</div></div>`
}
function aptitude(){return `<div class="stack"><div class="between"><h2>Quantitative & logical reasoning</h2>${link('Timed quiz','tests/apt','primary')}</div><div class="grid">${APTGUIDE.map((x,i)=>`<div class="card text"><h2>${x[0]}</h2><p>${x[1]}</p><div class="panel">${x[2]}</div></div>`).join('')}</div>${showQuiz(ALL_QUIZ[30+CORE.length+1],30+CORE.length+1)}</div>`}
function savedRow(i){return `<div class="listitem">${mark(i.id,true)}<a class="grow titlelink" href="#${i.href}"><b>${esc(i.title)}</b><small class="muted" style="font-weight:400">${esc(i.group)}</small>${s.notes[i.id]?`<small style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(s.notes[i.id].slice(0,130))}</small>`:''}</a>${star(i.id)}</div>`}
const groupList=()=>[...new Set(CORE.map(x=>x.topic))];
function sets(){
 const mixed=ALL_QUIZ.map((q,i)=>i);
 return [['mixed','Placement mock',20,20,mixed],['java','Java & DSA',15,15,mixed.slice(0,30)],['cs','Core CS',12,12,mixed.filter(i=>groupList().slice(0,4).includes(ALL_QUIZ[i].topic))],['apt','Aptitude',12,15,mixed.filter(i=>ALL_QUIZ[i].topic==='Aptitude')],...groupList().map(t=>[CORE.find(x=>x.topic===t).id,t,5,5,mixed.filter(i=>ALL_QUIZ[i].topic===t)])];
}
function tests(){
 let cards=sets();if(arg)cards.sort((a,b)=>Number(b[0]===arg)-Number(a[0]===arg));
 return `<div class="stack">${s.active?`<div class="card between wrap"><b>${esc(s.active.title)} in progress</b>${link('Resume test','quiz','primary')}</div>`:''}
 <div class="grid">${cards.map(([id,title,n,m,list],i)=>`<section class="card ${id===arg?'activebox':''}"><div class="row">${square('test',i)}<div><h3>${title}</h3><small>${Math.min(n,list.length)} questions · ${m} min</small></div></div><div class="space">${btn('Start test',`startTest('${id}')`,'primary')}</div></section>`).join('')}</div>
 <section class="card flat"><div class="inset"><h2>Attempt history</h2></div>${s.tests.map((t,i)=>`<a class="tile" href="#result/${i}"><div class="grow"><b>${esc(t.title)}</b><small>${esc(t.date)} · Review answers</small></div>${tag(t.score+' / '+t.ids.length)}${icon('go')}</a>`).join('')||blank('Submit a test to see your scores and answer explanations here.')}</section></div>`
}
function shuffle(list){let a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startTest(id){
 if(s.active&&!confirm('Replace the current unfinished test?'))return;
 let [,title,n,mins,pool]=sets().find(x=>x[0]===id);
 let ids=shuffle(pool).slice(0,n);
 if(id==='mixed'){let groups=sets();ids=shuffle([...shuffle(groups[1][4]).slice(0,7),...shuffle(groups[2][4]).slice(0,6),...shuffle(groups[3][4]).slice(0,5),...shuffle(groups.at(-1)[4]).slice(0,2)])}
 s.active={title,ids,ans:{},pos:0,deadline:Date.now()+mins*60000,seed:Math.floor(Math.random()*100)};save();location.hash='quiz'
}
function move(n){s.active.pos=n;save();render(false)}
function tick(){if(!s.active||!$('clock'))return;let left=Math.max(0,Math.ceil((s.active.deadline-Date.now())/1000));$('clock').textContent=pad(Math.floor(left/60))+':'+pad(left%60);if(!left)finish(true)}
function quiz(){
 let a=s.active;if(!a)return blank('No active test. '+link('Choose a test','tests'));
 let q=ALL_QUIZ[a.ids[a.pos]];
 return `<div class="stack"><div class="card"><div class="between"><h2>${esc(a.title)}</h2><strong id="clock" class="tag"></strong></div>
 <div class="pills space">${a.ids.map((_,i)=>btn(i+1,'move('+i+')',(i===a.pos?'selected ':'')+(i in a.ans?'good':''))).join('')}</div></div>
 <div class="card text"><small>Question ${a.pos+1} / ${a.ids.length} · ${esc(q.topic)}</small><h2 class="space">${esc(q.q)}</h2>
 ${order(q,a.pos+a.seed).map(j=>`<label class="option"><input type="radio" name="answer" ${a.ans[a.pos]===j?'checked':''} onchange="s.active.ans[${a.pos}]=${j};save();render(false)">${esc(q.options[j])}</label>`).join('')}
 <div class="between wrap space"><div class="actions">${a.pos?btn('Previous','move('+(a.pos-1)+')'):''}${a.pos<a.ids.length-1?btn('Next','move('+(a.pos+1)+')','primary'):''}</div>${btn('Submit test','finish(false)',a.pos===a.ids.length-1?'primary':'')}</div></div></div>`
}
function finish(expired){
 let a=s.active;if(!a)return;
 let skipped=a.ids.length-Object.keys(a.ans).length;
 if(!expired&&skipped&&!confirm('Submit with '+skipped+' unanswered?'))return;
 clearInterval(timer);a.score=a.ids.filter((v,i)=>ALL_QUIZ[v].answer===a.ans[i]).length;a.date=localDay();a.expired=expired;
 s.tests.unshift(a);s.active=null;save(true);location.hash='result/0'
}
function result(){
 let a=s.tests[Number(arg)];if(!a)return;
 let wrong=[...new Set(a.ids.filter((v,i)=>ALL_QUIZ[v].answer!==a.ans[i]).map(v=>ALL_QUIZ[v].topic))];
 return `<div class="stack"><section class="card text"><div class="between"><h2>${esc(a.title)}</h2>${link('All tests','tests')}</div><h2 class="space">${a.score} / ${a.ids.length} · ${Math.round(a.score*100/a.ids.length)}%</h2><p>${a.expired?'Time expired. ':''}${wrong.length?'Review '+esc(wrong.join(', ')):'Every answer is correct.'}</p></section>
 ${a.ids.map((v,i)=>{let q=ALL_QUIZ[v],j=a.ans[i],ok=j===q.answer;return `<article class="card text"><small>${esc(q.topic)}</small><h3>${i+1}. ${esc(q.q)}</h3><div class="panel ${ok?'good':'wrong'}">Your answer · ${esc(q.options[j]??'Skipped')}</div>${ok?'':`<p>Correct answer · ${esc(q.options[q.answer])}</p>`}<p>${esc(q.why)}</p></article>`}).join('')}</div>`
}
function settings(){return `<div class="stack"><section class="card text"><h2>Profile</h2><div class="actions space"><input id="name" maxlength="24" class="grow" aria-label="Display name" value="${esc(s.name)}">${btn('Save name',"s.name=$('name').value.trim()||'Student';save();render(false);toast('Profile updated')",'primary')}</div></section>
 <section class="card text"><h2>Progress backup</h2><p>Activity, notes, drafts and scores stay in this browser on this site. Export before clearing browser data or moving to GitHub Pages. Keep the backup private.</p>
 <div class="actions space">${btn('Export JSON',`download('quantum-vikas-backup.json',JSON.stringify(s,null,2))`,'primary')}${btn('Import JSON',`$('backup').click()`)}<input type="file" id="backup" accept="application/json" hidden onchange="restore(this.files[0])"></div></section>
 <section class="card text"><h2>About Quantum Vikas</h2><p>Independent bilingual preparation for Java interviews. All original lessons and exercises are open. The A2Z sheet is a topic reference. Related problem links are optional and can have their own account requirements.</p><p>Daily activity counts when you complete an item, check an answer or finish a test. Completion is self-reported.</p></section></div>`}
async function restore(f){
 if(!f)return;
 try{
  const b=JSON.parse(await f.text());
  if(!b||typeof b.name!=='string'||!b.name.trim()||!Number.isInteger(b.minutes)||b.minutes<30||b.minutes>240||!Array.isArray(b.tests))throw Error();
  const n=initial();n.sqlDone=Object.fromEntries(sqlTasks.map((_,i)=>[i,!!b.sqlDone?.[i]]));n.name=b.name.trim().slice(0,24);n.minutes=b.minutes;n.theme=b.theme==='dark'?'dark':'light';
  if(Array.isArray(b.labCases)&&b.labCases.length&&b.labCases.length<=20&&b.labCases.every(t=>typeof t.input==='string'&&typeof t.output==='string'))n.labCases=b.labCases.map(t=>({input:t.input,output:t.output}));
  n.stdin={};for(const [id,v] of Object.entries(b.stdin||{}))if(id==='lab'||Object.hasOwn(itemMap,id))n.stdin[id]=String(v);
  for(const k of ['stars','done','drafts','notes','logs']){
   if(!b[k]||typeof b[k]!=='object')throw Error();
   for(const [id,v] of Object.entries(b[k]))if(k==='logs'?/^\d{4}-\d\d-\d\d$/.test(id):(Object.hasOwn(itemMap,id)||(k==='drafts'&&id==='lab')))n[k][id]=['notes','drafts'].includes(k)?String(v):!!v;
  }
  for(const t of b.tests){
   if(!Array.isArray(t.ids)||!t.ids.length||!t.ids.every(i=>Number.isInteger(i)&&ALL_QUIZ[i])||!t.ans||!Number.isInteger(t.score)||typeof t.title!=='string')throw Error();
   n.tests.push(t)
  }
  if(confirm('Replace local progress with this backup? Unfinished tests will close.')){s=n;save();render(false);toast('Progress imported')}
 }catch{toast('Choose a valid Quantum Vikas JSON backup.')}
}
function router(){
 if(s.active&&s.active.deadline<=Date.now()){finish(true);if(location.hash!=='#result/0')return}
 render()
}
window.addEventListener('hashchange',router);
router();

function traceCard(day,i=0){
 const steps=TRACES[day-1],[current,reason]=steps[i].split('|');
 return '<div class="between"><b>Step-by-step dry run</b><small>'+ (i+1)+' / '+steps.length+'</small></div>'+
 '<pre style="margin:14px 0">'+esc(current)+'</pre><div lang="hi" aria-live="polite">'+esc(reason)+'</div><div class="between space">'+
 '<button '+(i===0?'disabled':'')+' onclick="stepTrace('+day+','+(i-1)+')">Previous</button>'+
 btn(i===steps.length-1?'Restart':'Next step','stepTrace('+day+','+((i+1)%steps.length)+')','primary')+'</div>';
}
function stepTrace(d,i){$('trace').innerHTML=traceCard(d,i)}

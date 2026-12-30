'use strict';
// Loaded once, the compiler stays warm until the user closes the tab or stops a run.
const starterLab = `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(a + b);
    }
}`;
const labDefaults = () => [{input:'2 3',output:'5'},{input:'-7 4',output:'-3'},{input:'0 0',output:'0'}];
let engine=null,ready=false,busy=null,alarm=null,jobId=0;
const panelId=()=>route==='problem'?activeProblem()?.id:'lab';
function compilerPage(){
 return `<div class="stack"><div class="between wrap"><div><h2>Java playground</h2><small>Run a Java program or check multiple inputs on this device.</small></div>${link('Practice problems','practice','link','code')}</div>
 <div class="columns workbench">${codePanel()}<div class="stack"><section class="card"><div class="between"><h2>Custom tests</h2>${btn('Add case','addLabCase()','link')}</div>
 <p class="muted small" style="margin:10px 0">One input and expected output per test. Use Test all to compare your program against every pair.</p>
 <div id="labtests">${customRows()}</div></section><section class="card text"><h2>Running Java</h2>
 <p>Use <code>public class Main</code> and <code>public static void main(String[] args)</code>. Enter input before running. Scanner reads from the input box.</p>
 <p lang="hi">पहले Run code दबाकर example देखो। फिर अपना code और input बदलो। Test all चलाने से पहले अपने expected outputs भी भरना।</p>
 <p class="small muted">Java runs through javac and TeaVM in a worker. Some JVM APIs are unavailable. No installations or API keys.</p></section></div></div></div>`
}
const labCases=()=>s.labCases??(s.labCases=labDefaults());
function customRows(){return labCases().map((tc,i)=>`<section class="customcase"><div class="between"><b>Case ${i+1}</b>${labCases().length>1?ib('Remove case '+(i+1),'removeLabCase('+i+')','close'):''}</div>
 <label class="field">Input<textarea rows="2" spellcheck="false" oninput="editLabCase(${i},'input',this.value)">${esc(tc.input)}</textarea></label>
 <label class="field">Expected output<textarea rows="1" spellcheck="false" oninput="editLabCase(${i},'output',this.value)">${esc(tc.output)}</textarea></label></section>`).join('')}
function addLabCase(){if(busy)return toast('Stop the active run before editing tests.');if(labCases().length>=20)return toast('Up to 20 custom cases at once.');labCases().push({input:'',output:''});refreshLab();$('labtests').lastElementChild.querySelector('textarea').focus()}
function removeLabCase(i){if(busy)return toast('Stop the active run before editing tests.');labCases().splice(i,1);refreshLab()}
function editLabCase(i,k,v){if(busy)stopJob();labCases()[i][k]=v;save();invalidateOutput()}
function refreshLab(){save();$('labtests').innerHTML=customRows();$('testCount').textContent=labCases().length;invalidateOutput()}
function codePanel(p){
 const id=p?.id||'lab',src=s.drafts[id]??(p?blankSolution(p):starterLab),n=p?examplesFor(p).length:labCases().length;
 const input=s.stdin?.[id]??(p?'':'2 3');
 return `<section class="card flat bench">
 <div class="between toolbar wrap"><div class="row">${icon('code')}<b>Main.java</b></div>
 <div class="actions">${p?btn('Load solution',"loadDraft('answer')",'link'):''}${btn('Reset',"loadDraft('starter')",'link')}${btn('Download',"download('Main.java',$('editor').value)",'link')}</div></div>
 <div class="editwrap"><div id="lineNumbers" aria-hidden="true"></div>
 <textarea id="editor" wrap="off" aria-label="Java code" spellcheck="false" autocorrect="off" autocapitalize="off" oninput="saveCode()" onscroll="syncNumbers()" onkeydown="editKeys(event)">${esc(src)}</textarea></div>
 <div class="benchbody">
 ${p?'<p class="small muted" lang="hi">Starter के methods पूरे करें। Run code आपका main चलाता है। Test all आपके methods को हर दिए गए case पर जाँचता है और main को छोड़ देता है।</p>':''}
 <label class="field stdin">Standard input for Run code<textarea id="stdin" rows="2" placeholder="Optional input for System.in" oninput="saveInput()" spellcheck="false">${esc(input)}</textarea></label>
 <div class="actions runbar"><button class="primary" id="runCode" onclick="launchJava(false)">${icon('play')}Run code</button>
 ${p?'<button id="runOne" onclick="launchJava(true,true)">Test case 1</button>':''}<button class="suite" id="runSuite" onclick="launchJava(true)">${icon('test')}Test all <span id="testCount">${n}</span></button>
 <button id="stopJava" hidden onclick="stopJob()">Stop</button><small class="shortcut">Ctrl + Enter</small></div>
 <div class="console"><div class="between"><b>Results</b><small id="elapsed"></small></div>
 <div role="status" aria-live="polite" id="runState">${location.protocol==='file:'?'Open this project on GitHub Pages or localhost to enable the compiler.':'Ready · Compiler loads on first run (about 8 MB).'}</div>
 <div id="runOutput"></div></div></div></section>`
}
function syncNumbers(){if($('editor'))$('lineNumbers').scrollTop=$('editor').scrollTop}
function numberLines(){
 if(!$('editor'))return;
 const n=$('editor').value.split('\n').length;
 if($('lineNumbers').dataset.count!==String(n)){
  $('lineNumbers').textContent=Array.from({length:n},(_,i)=>i+1).join('\n');$('lineNumbers').dataset.count=n;
 }
 syncNumbers()
}
function invalidateOutput(){
 if(!$('runOutput'))return;
 $('runOutput').replaceChildren();$('elapsed').textContent='';
 setRunStatus('Ready to run the edited code and inputs.');
}
function saveCode(){if(busy)stopJob();s.drafts[panelId()]=$('editor').value;save();numberLines();invalidateOutput()}
function saveInput(){if(busy)stopJob();(s.stdin??={})[panelId()]=$('stdin').value;save();invalidateOutput()}
function loadDraft(kind){
 const p=route==='problem'?activeProblem():null;
 const code=kind==='answer'?$('reference').textContent:p?blankSolution(p):starterLab;
 if(busy)stopJob();
 if($('editor').value!==code&&s.drafts[panelId()]!==undefined&&!confirm('Replace the editor contents? Download first to keep your draft.'))return;
 $('editor').value=code;$('editor').scrollTop=0;saveCode();$('editor').focus();
}
function editKeys(e){
 if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();launchJava(e.shiftKey);return}
 if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();let el=e.currentTarget;el.setRangeText('    ',el.selectionStart,el.selectionEnd,'end');saveCode()}
}
function setRunStatus(message,style=''){
 if(!$('runState'))return;
 $('runState').className=style;$('runState').textContent=message;
}
function lockCode(locked){
 if(!$('editor'))return;
 if($('runOne'))$('runOne').disabled=locked;
 if($('selectedCase'))$('selectedCase').disabled=locked;
 $('runCode').disabled=$('runSuite').disabled=locked;$('stopJava').hidden=!locked;
}
function killEngine(){
 clearTimeout(alarm);
 if(engine)engine.terminate();
 engine=null;ready=false;
}
function stopJob(note='Stopped. Your code is still in the editor.'){
 if(!busy)return;
 killEngine();busy=null;lockCode(false);setRunStatus(note,'errorText');
}
function timeoutFor(ms,note){
 clearTimeout(alarm);alarm=setTimeout(()=>stopJob(note),ms);
}
function failJob(message){
 const text=String(message||'The runtime returned no diagnostic.').slice(0,5500);
 setRunStatus('Run failed','errorText');
 $('runOutput').innerHTML=`<pre>${esc(text)}</pre>`;clearTimeout(alarm);lockCode(false);busy=null
}
function resultRow(test,r,i){
 const ok=verdict(r,test.output);
 return `<details class="caseResult ${ok?'accepted':'rejected'}" ${!ok&&busy.firstError===i?'open':''}>
 <summary>Case ${i+1+busy.index} · ${ok?'Passed':!r.ok?'Runtime error':'Wrong answer'}</summary>
 <small>Input / setup</small><pre>${esc(test.input||'(empty)')}</pre>
 <div class="compare"><div><small>Expected</small><pre>${esc(test.output===''?'(empty)':test.output)}</pre></div><div><small>Actual</small><pre>${esc(normalizeOutput(r.stdout)||'(empty)')}</pre></div></div>
 ${r.stderr?'<pre>'+esc(r.stderr)+'</pre>':''}</details>`
}
function addResult(index,r){
 const q=busy.cases[index];if(!q)return;
 if(!verdict(r,q.output)&&busy.firstError==null)busy.firstError=index;
 $('runOutput').insertAdjacentHTML('beforeend',resultRow(q,r,index))
}
function handleCompiler(e){
 if(!busy||e.target!==engine)return;
 const m=e.data;
 switch(m.type){
  case 'initialized':ready=true;sendJob();return;
  case 'init-error':killEngine();failJob('Cannot load the Java compiler. Open via HTTPS or localhost using a recent Chrome, Edge or Firefox.\n'+m.error);return;
  case 'generating':setRunStatus('Building WebAssembly…','running');return;
  case 'case-start':
   setRunStatus('Testing case '+(m.index+1)+' of '+busy.cases.length+'…','running');
   timeoutFor(10000,'Time limit on case '+(m.index+1)+'. Check your loops and recursion.');return;
  case 'case-result':addResult(m.index,m.result);return;
  case 'run-start':setRunStatus('Running Main.java…','running');timeoutFor(12000,'Time limit reached. Check for a loop or too much work.');return;
  case 'result':break;
  default:return;
 }
 clearTimeout(alarm);const job=busy;
 $('elapsed').textContent=((performance.now()-job.start)/1000).toFixed(1)+' s total';
 if(!m.ok){
  let msg=m.stderr||m.error||'Could not run Main.java.';
  if(!m.diagnostics?.length)killEngine();
  return failJob(msg+(job.all&&job.problem?'\n\nKeep the starter method names and arguments. Errors beyond your last line may refer to the test driver.':''));
 }
 if(job.all){
  if(!Array.isArray(m.runs)||m.runs.length!==job.cases.length)return failJob('Some cases did not return a result. Run again.');
  let n=m.runs.filter((r,i)=>verdict(r,job.cases[i].output)).length;
  setRunStatus((job.single?'Case '+(job.index+1)+(n?' passed':' failed'):n+' / '+job.cases.length+' passed'+(n===job.cases.length?' · All tests passed':' · Review the failed cases')),n===job.cases.length?'okText':'errorText');
  if(!job.single&&n===job.cases.length&&job.problem&&!s.done[job.problem.id])$('runOutput').insertAdjacentHTML('afterbegin','<div class="space">'+btn('Mark problem complete',"finishProblem()",'primary','check')+'</div>');
 }else{
  setRunStatus('Run complete','okText');
  $('runOutput').innerHTML='<pre>'+esc(m.stdout||'(no output)')+'</pre>'+(m.stderr?'<small>Standard error</small><pre>'+esc(m.stderr)+'</pre>':'');
 }
 busy=null;lockCode(false);save(true);
}
function finishProblem(){const id=activeProblem()?.id;if(id&&!s.done[id])toggle('done',id);$('runOutput').querySelector('button')?.parentElement.remove()}
function sendJob(){
 setRunStatus('Compiling Main.java…','running');
 timeoutFor(90000,'Compilation took too long. Try a smaller program.');
 engine.postMessage({cmd:'run',...busy.payload})
}
function launchJava(all,single=false){
 if(busy||!$('editor'))return;
 if(location.protocol==='file:')return failJob('Browsers block workers on file://. Use your GitHub Pages address, or run python -m http.server 8000 in this folder and open http://localhost:8000.');
 const src=$('editor').value,p=route==='problem'?activeProblem():null;
 if(!src.trim())return failJob('Write a Main class or use Reset to restore the starter.');
 if(src.length>80000)return failJob('Keep the program below 80,000 characters.');
 let cases=[],payload;
 try{
   if(all&&p){
     cases=examplesFor(p);payload=buildSuite(src,p);
     if(single){let index=Number($('selectedCase').value);cases=[cases[index]];payload.input=[payload.input[index]]}
   }
   else if(all){cases=labCases().map(x=>({...x}));payload={source:src,mainClass:'Main',input:cases.map(x=>x.input)}}
   else payload={source:src,input:$('stdin').value,mainClass:'Main'};
   if([payload.input].flat().some(i=>i.length>65536))return failJob('Limit each input to 65,536 characters.');
   busy={id:++jobId,all,single,index:single?Number($('selectedCase').value):0,problem:p,payload,cases,start:performance.now()};
   $('elapsed').textContent='';$('runOutput').innerHTML='';lockCode(true);
   if(ready)sendJob();
   else{
    setRunStatus('Starting the Java compiler on this device…','running');
    timeoutFor(90000,'Compiler download timed out. Check your connection and try again.');
    engine=new Worker(new URL('./java-runtime/worker-java.js',document.baseURI));
    engine.onmessage=handleCompiler;
    engine.onerror=e=>{if(engine===e.target){killEngine();failJob(e.message||'Could not load the Java worker. Use HTTPS or localhost and verify java-runtime is present.')}};
    engine.postMessage({cmd:'init',baseUrl:new URL('./java-runtime/teavm/',document.baseURI).href,persistFiles:false})
   }
 }catch(err){killEngine();failJob(err.message)}
}


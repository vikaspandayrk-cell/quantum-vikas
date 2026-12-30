const {data,buildSuite,format,examplesFor,blankSolution,verdict}=require('./testdata.cjs');
const open=require('./bridge.cjs');
let pass=0,fail=0
async function run(){
 const send=await open()
 for(const [from,to,sz] of [[0,32,16],[32,100,17],[100,500,40]]){
  for(let start=from;start<to;start+=sz){
   const ps=data.slice(start,Math.min(to,start+sz));
   let classes=ps.map((p,i)=>buildSuite(format(p.code),p).source.split('class LooplaneSuite')[0].replace('import java.util.*;','').replace('public class Main','static class Part'+i)).join('\n');
   const source='import java.util.*; public class Main {\n'+classes+'\npublic static void main(String[] args)throws Exception{int test=System.in.read()-65;\n'+ps.map((p,i)=>'Part'+i+'.looplaneTest(test);System.out.print("####");').join('\n')+'\n}}'
   let res=await send({cmd:'run',source,input:buildSuite(ps[0].code,ps[0]).input,mainClass:'Main'})
   if(!res.runs){console.log('BATCH FAILURE',start,JSON.stringify(res).slice(0,1200));fail+=ps.length;continue}
   for(const [j,r] of res.runs.entries()){
    if(!r.ok){console.log('RUNTIME',start,j,r.stderr?.slice(0,300));fail++;continue}
    let parts=r.stdout.split('####');
    for(let i=0;i<ps.length;i++){let p=ps[i];let e=examplesFor(p)[j].output;if(verdict({ok:true,stdout:parts[i]},e))pass++;else{console.log('MISMATCH',p.id,j,parts[i],e);fail++}}
   }
   console.log('Through',start+ps.length,'passed',pass,'failed',fail)
  }
 }
 console.log('END',pass,fail)
 if(pass!==2284||fail)process.exitCode=1
}
run()

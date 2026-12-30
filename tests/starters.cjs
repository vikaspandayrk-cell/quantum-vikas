// Compile each editable scaffold together with its generated runner. Never run a learner draft.
const {data,buildSuite,blankSolution,examplesFor}=require('./testdata.cjs');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'looplane-scaffolds-'));
try{
 for(let i=0;i<data.length;i+=100){
  const batch=data.slice(i,i+100)
  let programs=batch.map((p,j)=>{
   const blank=blankSolution(p);
   assert.ok(blank.includes('TODO')&&examplesFor(p).length>=3);
   let src=buildSuite(blank,p).source;
   return src.replace('import java.util.*;','').replace('public class Main','class Solution'+j).replace('Main.looplaneTest','Solution'+j+'.looplaneTest').replace('class LooplaneSuite','class Runner'+j);
  });
  fs.writeFileSync(path.join(dir,'Starters.java'),'import java.util.*;\n'+programs.join('\n'));
  cp.execFileSync('java',['-m','jdk.compiler/com.sun.tools.javac.Main','Starters.java'],{cwd:dir});
 }
 console.log(data.length,'starter programs and test drivers compiled.');
}finally{fs.rmSync(dir,{recursive:true,force:true})}

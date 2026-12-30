// Run with Node and JDK 17+ from the project root. Tests only the shipped reference programs.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),vm=require('node:vm'),assert=require('node:assert/strict')
const state={};vm.runInNewContext(['content.js','challenges.js','cases.js','learning.js'].filter(fs.existsSync).map(f=>fs.readFileSync(f,'utf8')).join('\n')+';Object.assign(this,{PROBLEMS,LESSONS,ALL_QUIZ,MODULES})',state)
const {PROBLEMS:P,LESSONS:L,ALL_QUIZ:Q,MODULES:M}=state
assert.equal(L.length,30);assert.ok(P.length>=450)
for(const q of Q){assert.ok(q.options[q.answer]&&q.why);assert.equal(new Set(q.options).size,q.options.length)}
for(const p of P)assert.ok(M.some(m=>m[0]===p.module)&&p.code&&p.task&&p.output!==undefined)
console.log(P.length,'problems,',Q.length,'questions')
let dir=fs.mkdtempSync(path.join(os.tmpdir(),'looplane-test-'))
try{
const fmt=fs.readFileSync('app.js','utf8').split('function format(code)')[1].split('const activeProblem')[0];const pretty=vm.runInNewContext('(function format(code)'+fmt+')');const programs=P.flatMap(p=>[p,...(p.cases||[])]).map(p=>({...p,code:pretty(p.code)}))
for(let k=0;k<programs.length;k+=120){
 const batch=programs.slice(k,k+120)
 let code='import java.util.*;\nimport java.io.*;\n'+batch.map((p,i)=>p.code.replace('import java.util.*;','').replace('public class Main','class Program'+i)).join('\n')
 code+='\nclass Check{public static void main(String[]args)throws Exception{ PrintStream out=System.out;ByteArrayOutputStream b=new ByteArrayOutputStream(); System.setOut(new PrintStream(b));\n'+batch.map((p,i)=>'b.reset(); Program'+i+'.main(args); if(!b.toString().trim().equals('+JSON.stringify(p.output)+'))throw new AssertionError("Program '+(k+i)+' '+p.id+' got "+b.toString());').join('\n')+'}}'
 fs.writeFileSync(dir+'/Check.java',code)
 cp.execFileSync('java',['-m','jdk.compiler/com.sun.tools.javac.Main','Check.java'],{cwd:dir})
 cp.execFileSync('java',['Check'],{cwd:dir})
}
console.log(programs.length,'Java examples compiled and matched expected output.')
}finally{fs.rmSync(dir,{recursive:true,force:true})}

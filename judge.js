// The judge calls the learner's functions using only the exercise's supplied input setups.
// main remains untouched for custom runs. No reference method bodies enter a submission.
function examplesFor(p){return [p,...(p.cases||[])]}
function sampleBody(p){
 const start=/public\s+static\s+void\s+main\s*\([^)]*\)\s*\{/.exec(p.code);
 if(!start)throw Error('This problem has no sample invocation.');
 return p.code.slice(start.index+start[0].length).replace(/\}\s*\}\s*$/,'').trim()
}
function maskSource(src){
 return src.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,token=>token.replace(/[^\n]/g,' '));
}
function closingBrace(mask,open){
 let level=0;
 for(let i=open;i<mask.length;i++){
   if(mask[i]==='{')level++;
   else if(mask[i]==='}'&&--level===0)return i;
 }
 throw Error('Close the missing } in Main.java and try again.')
}
function buildSuite(src,p){
 const mask=maskSource(src),head=/\bclass\s+Main\b[^{]*\{/.exec(mask);
 if(!head)throw Error('Keep the Main class and the starter method names. Use Run code for a custom program.');
 const at=closingBrace(mask,head.index+head[0].length-1);
 const cases=examplesFor(p);
 const driver='\n  static void looplaneTest(int index) throws Exception {\n    switch(index) {\n'+
 cases.map((x,i)=>'      case '+i+': { '+sampleBody(x)+' break; }').join('\n')+
 '\n    }\n  }\n';
 const program=src.slice(0,at)+driver+src.slice(at)+'\nclass LooplaneSuite { public static void main(String[] args) throws Exception { Main.looplaneTest(System.in.read()-65); } }\n';
 return {source:program,mainClass:'LooplaneSuite',input:cases.map((_,i)=>String.fromCharCode(65+i))};
}
function blankSolution(p){
 const src=p.code,mask=maskSource(src);
 const regex=/\bstatic\s+(?!class\b|void\s+main\b)[\w<>,? \[\]]+?\s+\w+\s*\([^)]*\)\s*\{/g;
 let output='',pos=0;
 for(let m;(m=regex.exec(mask));){
   const o=regex.lastIndex-1,c=closingBrace(mask,o);
   output+=src.slice(pos,o+1)+'\n    // TODO: Write your logic here.\n    throw new UnsupportedOperationException("Complete this method first.");\n  }';
   pos=c+1;regex.lastIndex=pos;
 }
 if(!pos&&p.id==='p533'){
   return 'import java.util.*;\npublic class Main {\n  static class Q {\n    void add(int x){ /* TODO */ }\n    int remove(){ throw new UnsupportedOperationException("Complete remove"); }\n  }\n  public static void main(String[] args){\n    '+sampleBody(p)+'\n  }\n}';
 }
 if(!pos)throw Error('Starter unavailable for '+p.id)
 return format(output+src.slice(pos))
}
function normalizeOutput(x){return String(x??'').replace(/\r\n?/g,'\n').trim()}
function verdict(actual,expected){return !!actual.ok&&normalizeOutput(actual.stdout)===normalizeOutput(expected)}


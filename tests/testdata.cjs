const fs=require('fs'),vm=require('vm'),path=require('path'),read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8')
const context={};vm.createContext(context);
const fmt='function format(code)'+read('app.js').split('function format(code)')[1].split('const activeProblem')[0];
vm.runInContext(['content.js','challenges.js','cases.js','judge.js'].map(read).join('\n')+'\n'+fmt+'\nthis.data=PROBLEMS',context);module.exports=context;

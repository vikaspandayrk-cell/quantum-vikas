const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const base=path.resolve(__dirname,'../java-runtime')+'/'
module.exports=async function open(){
 let output;
 const scope={self:null,postMessage:m=>output=m,console,performance,WebAssembly,Response,TextEncoder,TextDecoder,setTimeout,clearTimeout,setInterval,clearInterval,URL,Blob,crypto:global.crypto,fetch: async f=>new Response(fs.readFileSync(f),{headers:{'Content-Type':'application/wasm'}})}
 scope.self=scope;vm.createContext(scope);vm.runInContext(fs.readFileSync(base+'worker-java.js','utf8'),scope)
 async function send(data){output=null;await scope.onmessage({data});return output}
 let result=await send({cmd:'init',baseUrl:base+'teavm/'})
 if(result.type!=='initialized')throw Error(result.error)
 return send
}

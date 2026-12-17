const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
test('service worker installs assets, removes only old ChordLab caches and serves offline navigation',async()=>{
 const events={},removed=[],stored=new Map(),assets=[];const caches={open:async()=>({addAll:async urls=>assets.push(...urls)}),keys:async()=>['chordlab-v1','another-app','chordlab-v4-1'],delete:async k=>removed.push(k),match:async req=>stored.get(typeof req==='string'?req:req.url)};
 let claimed=false;const box={URL,Response,caches,fetch:async()=>{throw Error('offline')},self:{location:{origin:'https://test.example'},clients:{claim(){claimed=true}},addEventListener:(n,fn)=>events[n]=fn}};vm.createContext(box);vm.runInContext(fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8'),box);
 let pending;events.install({waitUntil:p=>pending=p});await pending;assert.ok(assets.includes('./songs.js'));assert.ok(assets.includes('./app.js'));assert.ok(assets.includes('./icon-512.png'));
 events.activate({waitUntil:p=>pending=p});await pending;assert.deepEqual(removed,['chordlab-v1']);assert.ok(claimed);
 stored.set('./index.html',new Response('offline app'));let response;events.fetch({request:{method:'GET',url:'https://test.example/',mode:'navigate'},respondWith:p=>response=p});assert.equal(await (await response).text(),'offline app');
 stored.set('https://test.example/app.js',new Response('cached script'));events.fetch({request:{method:'GET',url:'https://test.example/app.js',mode:'same-origin'},respondWith:p=>response=p});assert.equal(await (await response).text(),'cached script');
 let called=false;events.fetch({request:{method:'POST',url:'https://test.example/save'},respondWith:()=>called=true});assert.equal(called,false);
});

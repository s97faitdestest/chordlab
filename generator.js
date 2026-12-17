'use strict';
// Pure progression generator. No network, samples, or external services.
window.ChordLabGenerator=(()=>{
 const themes=[
  {id:'melancolique',label:'Mélancolique',description:'Couleurs mineures et retours doux.',minor:true,mood:'melancolique',color:.12,patterns:[[0,8,3,10],[0,5,8,7],[0,10,8,7]]},
  {id:'rap',label:'Rap sombre',description:'Boucles mineures, tension et contrastes.',minor:true,mood:'tendu',color:.02,patterns:[[0,8,5,7],[0,10,8,7],[0,8,0,7]]},
  {id:'pop',label:'Pop lumineuse',description:'Élan majeur et cadences familières.',minor:false,mood:'lumineux',color:.02,patterns:[[0,7,9,5],[0,5,9,7],[9,5,0,7]]},
  {id:'soul',label:'Soul / R&B',description:'Septièmes, notes communes et mouvements souples.',minor:false,mood:'doux',color:.30,patterns:[[2,7,0,9],[0,9,2,7],[5,4,2,7]]},
  {id:'folk',label:'Acoustique / folk',description:'Accords ouverts et enchaînements simples.',minor:false,mood:'lumineux',color:-.07,patterns:[[0,5,0,7],[0,9,5,7],[0,7,5,0]]},
  {id:'cinema',label:'Cinématique',description:'Contrastes amples et accords suspendus.',minor:true,mood:'melancolique',color:.16,patterns:[[0,8,3,7],[0,3,10,5],[0,5,8,10]]}
 ];
 function generate(options){
  const e=window.ChordLabEngine,theme=themes.find(t=>t.id===options.theme)||themes[0];
  const seed=Array.isArray(options.seed)?options.seed.filter(e.validChord).slice(0,8):[];
  const length=Math.max(seed.length,Math.min(8,Math.max(2,Math.floor(Number(options.length)||4))));
  const count=Math.min(100,Math.max(1,Math.floor(Number(options.count)||20)));
  const level=[1,2,3].includes(options.level)?options.level:1;
  const known=Array.isArray(options.known)?options.known:[];
  const pool=Array.isArray(options.pool)?options.pool.filter(c=>e.validChord(c)&&e.difficulty(c)<=level):[];
  const unique=[...new Map(pool.map(c=>[c.id,c])).values()];
  let number=(options.randomSeed===undefined?Math.floor(Math.random()*4294967296):options.randomSeed)>>>0;
  const random=()=>{number=(Math.imul(number,1664525)+1013904223)>>>0;return number/4294967296};
  const fits=(c,k)=>{const outside=e.pitchSet(c.f).filter(n=>!k.p.includes(n)).length;return outside===0||(k.minor&&c.root===(k.root+7)%12&&['','7'].includes(c.type)&&outside===1)};
  const forced=e.keys.find(k=>k.name===options.key);
  const inferred=seed.length?e.infer(seed):e.keys.map(k=>({k,score:1}));
  let contexts=forced?[forced]:inferred.filter(x=>!seed.length||x.score>=inferred[0].score-.13).map(x=>x.k);
  contexts.sort((a,b)=>(a.minor===theme.minor?0:1)-(b.minor===theme.minor?0:1));
  contexts=contexts.slice(0,6);
  const sets=contexts.map(k=>({k,pool:unique.filter(c=>fits(c,k))})).filter(x=>x.pool.length||seed.length===length);
  const result=[],seen=new Set();let visits=0;
  const add= (seq,k,score)=>{
   // Voicing variants do not count as different progressions.
   const signature=seq.map(c=>c.name).join('|');if(seen.has(signature))return;
   seen.add(signature);result.push({id:'idea-'+result.length,seq:seq.slice(),key:k.name,theme:theme.id,score,signature,
    seedOutside:seed.some(c=>!fits(c,k)),seedAboveLevel:seed.some(c=>e.difficulty(c)>level),
    movement:seq.slice(1).reduce((sum,c,i)=>sum+e.transition(seq[i],c),0)});
  };
  if(seed.length===length){if(sets[0])add(seed,sets[0].k,0);return result;}
  if(!sets.length)return result;
  // Bounded depth-first exploration, shuffled and weighted per musical context.
  // Each branch uses a coherent scale, not a fresh inferred key at every chord.
  // Round-robin batches avoid filling 100 rows from a single common prefix.
  let quota=0;
  for(let turn=0;turn<90&&result.length<count&&visits<=36000;turn++){
   const context=sets[turn%sets.length],pattern=theme.patterns[turn%theme.patterns.length];
   const target=Math.min(count,result.length+Math.max(2,Math.ceil(count/12)));
   quota=target;
   // A local result limit allows moving on to another scale/pattern quickly.
   const oldCount=result.length;
   const remaining=count;
   // Walk a small randomized batch using a bounded child collector.
   const before=visits;
   const batch=[];
   function batchWalk(seq,score){
    if(visits++>36000||batch.length>=quota-oldCount)return;
    if(seq.length===length){const sig=seq.map(c=>c.name).join('|');if(!seen.has(sig)){add(seq,context.k,score);batch.push(sig)}return;}
    const ranked=e.rank(seq,context.pool,level,theme.mood,known,context.k.name).map(r=>{
     const color=['maj7','m7','add9','madd9','sus2','sus4'].includes(r.c.type);
     return {...r,w:r.score+(((r.c.root-context.k.root+12)%12)===pattern[seq.length%4]?.8:0)+(color?theme.color:0)+random()*.9};
    }).sort((a,b)=>b.w-a.w);
    for(const r of ranked.slice(0,14)){batchWalk([...seq,r.c],score+r.w);if(batch.length>=quota-oldCount||result.length>=remaining||visits>36000)break;}
   }
   batchWalk(seed.slice(),0);
   if(visits===before)break;
  }
  return result.slice(0,count).map((r,i)=>({...r,id:'idea-'+i}));
 }
 return{themes,generate};
})();

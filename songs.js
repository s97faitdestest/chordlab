'use strict';
// Short harmonic study motifs, not full arrangements or original recordings.
window.ChordLabSongs=(()=>{
 const fender='https://www.fender.com/articles/chords/guitar-chords-that-sound-good-together';
 const items=[
  {id:'stand',title:'Stand by Me',artist:'Ben E. King',genre:'Soul / R&B',family:'I–vi–IV–V',theme:'soul',bpm:88,beats:4,source:fender,
   note:'Repère doo-wop transposé en Sol. Rythme uniforme pour travailler les changements.',versions:[{label:'Accords ouverts · Sol majeur',key:'G majeur',names:['G','Em','C','D']}]},
  {id:'u2',title:'With or Without You',artist:'U2',genre:'Pop / rock',family:'I–V–vi–IV',theme:'pop',bpm:96,beats:4,source:'https://www.jonmaclennan.com/blog/with-or-without-you-chords',
   note:'Même famille harmonique dans deux tonalités. La version en Sol évite le barré de Bm.',versions:[{label:'Accords ouverts · Sol majeur',key:'G majeur',names:['G','D','Em','C']},{label:'Repère en Ré majeur · avec Bm',key:'D majeur',names:['D','A','Bm','G']}]},
  {id:'knockin',title:'Knockin’ on Heaven’s Door',artist:'Bob Dylan',genre:'Folk / blues',family:'I–V–ii / I–V–IV',theme:'folk',bpm:76,beats:2,source:'https://www.fender.com/articles/chords/learn-to-play-knockin-on-heavens-door',
   note:'Deux cellules alternées. Am et C sont répétés pour les tenir deux fois plus longtemps.',versions:[{label:'Accords ouverts · Sol majeur',key:'G majeur',names:['G','D','Am','Am','G','D','C','C']}]},
  {id:'gangsta',title:'Gangsta’s Paradise',artist:'Coolio feat. L.V.',genre:'Rap / hip-hop',family:'VI–iv–V–i',theme:'rap',bpm:80,beats:4,source:'https://bach.oktav.com/en/81dde7d7.pdf',
   note:'Boucle mineure. Adaptation ouverte en Mi mineur : B7 remplace la dominante B ; la version en Do mineur conserve le repère Ab–Fm–G–Cm.',versions:[{label:'Adaptation ouverte · Mi mineur (B7)',key:'E mineur',names:['C','Am','B7','Em']},{label:'Repère en Do mineur · avec barrés',key:'C mineur',names:['Ab','Fm','G','Cm']}]},
  {id:'lose',title:'Lose Yourself',artist:'Eminem',genre:'Rap / hip-hop',family:'i–VII–VImaj7',theme:'rap',bpm:84,beats:4,source:'https://www.pianote.com/blog/?p=7370',
   note:'Repère de l’introduction au piano, transposé de Ré à Mi mineur et joué en accords tenus. Le riff de guitare et la mélodie ne sont pas inclus.',versions:[{label:'Intro adaptée · Mi mineur',key:'E mineur',names:['Em','D','Cmaj7']}]},
  {id:'bamba',title:'La Bamba',artist:'Traditionnel · repère Ritchie Valens',genre:'Rock latin',family:'I–IV–V',theme:'pop',bpm:108,beats:2,source:'https://www.fender.com/play/courses/la-bamba',
   note:'Boucle I–IV–V. Version en Sol pour éviter F ; deux cases D ou G prolongent la dominante.',versions:[{label:'Accords ouverts · Sol majeur',key:'G majeur',names:['G','C','D','D']},{label:'Repère en Do majeur · avec F',key:'C majeur',names:['C','F','G','G']}]},
  {id:'house',title:'House of the Rising Sun',artist:'Traditionnel · repère The Animals',genre:'Folk / blues',family:'i–III–IV–VI',theme:'melancolique',bpm:72,beats:3,source:'https://www.guitarlessons.com/guitar-lessons/guitar-lessons-for-beginners/learn-to-play-house-of-the-rising-sun/',
   note:'Début de la grille, transposé pour la version ouverte. Pulsation d’étude à trois temps : l’arpège original en 6/8 n’est pas reproduit.',versions:[{label:'Accords ouverts · Mi mineur',key:'E mineur',names:['Em','G','A','C']},{label:'Repère en La mineur · avec F',key:'A mineur',names:['Am','C','D','F']}]},
  {id:'blue',title:'Blue Moon',artist:'Rodgers & Hart',genre:'Jazz / doo-wop',family:'I–vi–IV–V',theme:'soul',bpm:88,beats:4,source:fender,
   note:'Repère doo-wop simplifié I–vi–IV–V. Les autres harmonies de la chanson ne sont pas présentées.',versions:[{label:'Repère simplifié · Sol majeur',key:'G majeur',names:['G','Em','C','D']}]},
  {id:'duke',title:'Duke of Earl',artist:'Gene Chandler',genre:'Soul / R&B',family:'I–vi–IV–V',theme:'soul',bpm:92,beats:4,source:fender,
   note:'Repère simplifié en Sol. Compare avec Stand by Me : les mêmes accords peuvent accompagner des mélodies différentes.',versions:[{label:'Accords ouverts · Sol majeur',key:'G majeur',names:['G','Em','C','D']}]},
  {id:'ode',title:'Hymne à la joie',artist:'Ludwig van Beethoven',genre:'Classique',family:'I–V7',theme:'pop',bpm:96,beats:4,source:'https://www.carnegiehall.org/Education/Programs/Link-Up/National-Program/The-Orchestra-Sings/Ode-to-Joy',
   note:'Première phrase du thème, transposée en Do. Mélodie traditionnelle du thème de Beethoven ; harmonisation simple créée pour cet exercice.',versions:[{label:'Phrase en Do majeur',key:'C majeur',names:['C','G7','C','G7']}],
   melody:[[76,1],[76,1],[77,1],[79,1],[79,1],[77,1],[76,1],[74,1],[72,1],[72,1],[74,1],[76,1],[76,1.5],[74,.5],[74,2]]}
 ];
 function resolve(song,version=0){
  const e=window.ChordLabEngine,v=song.versions[version]||song.versions[0];let previous=null;
  return v.names.map(name=>{const options=e.catalog.filter(c=>c.name===name).sort((a,b)=>e.difficulty(a)-e.difficulty(b)||e.transition(previous,a)-e.transition(previous,b));if(!options.length)throw Error('Accord absent : '+name);previous=options[0];return previous});
 }
 function level(song,version=0){return Math.max(...resolve(song,version).map(window.ChordLabEngine.difficulty));}
 function list(filters={},known=[],versions={}){
  const ids=new Set(known.map(c=>c.id)),q=String(filters.query||'').trim().toLocaleLowerCase('fr');
  return items.filter(s=>{
   if(filters.genre&&filters.genre!=='all'&&s.genre!==filters.genre)return false;
   if(q&&!`${s.title} ${s.artist} ${s.genre}`.toLocaleLowerCase('fr').includes(q))return false;
   const seq=resolve(s,versions[s.id]||0);
   if(filters.level&&level(s,versions[s.id]||0)>filters.level)return false;
   return !filters.onlyKnown||seq.every(c=>ids.has(c.id));
  });
 }
 return{items,resolve,level,list};
})();

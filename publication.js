/* Shared rendering for the public site and the isolated editor preview. */
window.Publication=(()=>{
 const ids=['robotics','laparoscopy','catheter','biopsy','surgical-robotics'];
 const langs=['en','de'],keys=['name','tag','desc','why','setup','reflect'];
 const copy=x=>structuredClone(x);
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
 const frame=parent!==window && new URLSearchParams(location.search).has('studio-preview');
 const home={
  hero:[
   ['heroLabel','.hero .eyebrow','Section label','Rubrik'],['headline','.hero h1','Headline','Überschrift'],
   ['accent','.hero h1 em','Second line','Zweite Zeile'],['heroIntro','.hero p','Introduction','Einleitung'],
   ['cta','.hero .actions a:first-child','Primary button','Erste Schaltfläche'],['how','.hero .actions a:last-child','Second button','Zweite Schaltfläche'],
   ['art','.art-label','Illustration label','Bildtitel'],['caption','.art-bottom span:first-child','Caption','Bildunterschrift'],['credit','.art-bottom span:last-child','Illustration note','Bildhinweis']],
  collection:[
   ['collectionLabel','#stations .eyebrow','Section label','Rubrik'],['collectionTitle','#stations h2','Heading','Überschrift'],['collectionIntro','#stations .section-head p','Introduction','Einleitung'],
   ['stations','.strip span:first-child','Station count label','Stationen'],['curiosity','.strip span:nth-child(2)','Second statistic','Zweite Kennzahl'],['pace','.strip span:last-child','Invitation','Einladung']],
  visit:[['visitLabel','.visit .eyebrow','Section label','Rubrik'],['visitTitle','.visit h2','Heading','Überschrift'],['second','.visit h2','Second line','Zweite Zeile',1],['visitIntro','.visit > div p','Introduction','Einleitung'],
    ...[1,2,3].flatMap(i=>['span','b','p'].map((tag,j)=>['step'+i+tag,'.visit li:nth-child('+i+') '+tag,i+' · '+['Label','Title','Instructions'][j],i+' · '+['Rubrik','Titel','Anleitung'][j]]))],
  footer:[['nav1','nav a[href="#stations"]','Stations link','Stationslink'],['nav2','nav a[href="#visit"]','Visit link','Besuchslink'],...[1,2,3,4].map((n,i)=>['foot'+n,'footer span:nth-child('+n+')',['Site name','Institution','Edition','Usage notice'][i],['Projekt','Einrichtung','Ausgabe','Nutzungshinweis'][i]])]
 };
 const station={
  basics:keys.slice(0,3).map((k,i)=>[k,'',['Station name','Category','Short description'][i],['Stationsname','Kategorie','Kurzbeschreibung'][i]]),
  lesson:[['ideaHeading','.station-idea h3','Section heading','Überschrift'],['why','','The idea','Die Idee'],['setupHeading','.detail-layout .info:first-child h3','Setup heading','Überschrift zum Aufbau'],['setup','','Meet the setup','Aufbau'],['reflectHeading','.detail-layout .info:nth-child(2) h3','Reflection heading','Überschrift zur Reflexion'],['reflect','','Reflection','Reflexion']],
  film:[['filmLabel','.story-kicker','Label','Rubrik'],['filmTitle','.story-video-head h2','Video title','Videotitel'],['filmIntro','.story-video-head p','Description','Beschreibung']]
 };
 const extra={
  laparoscopy:[['anatTitle','.organ-intro h2','Anatomy heading','Anatomie'],['anatIntro','.organ-intro p','Instructions','Anleitung']],
  catheter:[['vTitle','.vascular-copy h2','Title','Titel'],['vIntro','.vascular-copy > p','Introduction','Einleitung'],['sub','.vascular-inside h3','Heading','Überschrift'],['meaning','.vascular-inside p:first-of-type','Explanation','Erklärung'],['route','.vascular-inside p:last-of-type','Route','Weg']],
  biopsy:[['bTitle','.biopsy-feature-copy h2','Title','Titel'],['bIntro','.biopsy-feature-copy p','Introduction','Einleitung'],...[1,2,3,4].flatMap(i=>[['h'+i,'.biopsy-feature-copy h3:nth-of-type('+i+')','Heading '+i,'Überschrift '+i],['b'+i,'.biopsy-feature-copy p:nth-of-type('+(i+1)+')','Paragraph '+i,'Absatz '+i]])],
  'surgical-robotics':[['challenge','#why-title','Challenge title','Aufgabe'],['challengeText','.why-experiment > p','Instructions','Anleitung'],['bodyTitle','#surgical-heading','Body explorer title','Körperkarte'],['bodyText','.body-instruction','Instructions','Anleitung']]
 };
 const allHome=Object.values(home).flat();
 const fifthCard={
   en:{cardName:'Where do the robots help?',cardTag:'NEW · INTERACTIVE BODY EXPLORER',cardDesc:'Tap body parts to discover nine robots and try a mini challenge about why we use them.'},
   de:{cardName:'Wo helfen die Roboter?',cardTag:'NEU · INTERAKTIVE KÖRPERKARTE',cardDesc:'Tippe auf Körperteile, entdecke alle neun Roboter und probiere aus, warum wir sie nutzen.'}
 };
 const cardKeys=['cardName','cardTag','cardDesc'];
 const groups=id=>id==='home'?home:{basics:station.basics,lesson:station.lesson,...(extra[id]?{feature:extra[id]}:{}),...(id!==ids[4]?{film:station.film}:{})};
 const node=(root,[,selector,,,i=0])=>Array.from(root.querySelector(selector)?.childNodes||[]).filter(n=>n.nodeType===3&&n.data.trim())[i];
 function patch(n,v){
   if(!n||typeof v!=='string')return;
   const o=n.data;n.data=o.slice(0,o.length-o.trimStart().length)+v+o.slice(o.trimEnd().length)
 }
 let content={},base={},builtQuiz,stations,ready,previewFiles={};
 const isFifth=location.pathname.endsWith('station-7.html');
 function normalize(raw={}){
   const result=copy(raw||{});
   for(const l of langs){
     result[l]??={};
     for(const [i,id] of ids.entries()){
       const dest=result[l][id]??={};
       for(const k of keys)if(typeof dest[k]!=='string')dest[k]=base[l]?.[id]?.[k]??stations[l][i][k];
     }
   }
   return result
 }
 function apply(raw){
   content=normalize(raw);
   if(!frame&&raw&&raw!==base&&window.stationAuth?.url&&raw.en&&raw.de){
     // The refresh path is also used after a successful publish in the editor.
     try{localStorage.setItem('public-stations-v1:'+window.stationAuth.url,JSON.stringify(raw))}catch{}
   }
   for(const l of langs)for(const d of l==='de'?germanData:englishData)
     for(const k of keys)d[k]=esc(content[l][d.id][k]);
   for(const [id,initial] of Object.entries(builtQuiz)){
     const q=content.quiz?.[id]||initial;
     if(!q.length||JSON.stringify(q)===JSON.stringify(stationLumiQuestions[id]))continue;
     stationLumiQuestions[id]=copy(q);delete stationLumiStates[id];
     if(!frame)try{sessionStorage.removeItem('lumi-station-'+id)}catch{}
   }
 }
 async function fetchJSON(url,options={},ms=5500){
   const r=await fetch(url,{cache:'no-store',...options,signal:AbortSignal.timeout(ms)});
   if(!r.ok)throw Error('Unavailable');
   return r.json()
 }
 function init(){
   builtQuiz=copy(stationLumiQuestions);stations={en:copy(englishData),de:copy(germanData)};
   ready=(async()=>{
     if(frame){
       try{const p=parent.Publication.getPreview();lang=p.locale;previewFiles=p.files;apply(p.draft);
         if(p.question!=null&&stationLumiQuestions[p.id]){
           const s=stationLumiNewState(p.id);
           s.order=s.order.map((_,i)=>i);s.current=p.question;stationLumiStates[p.id]=s
         }
         return}catch{}
     }
     const cfg=window.stationAuth;
     const local=fetchJSON('station-content.json',{cache:'no-cache'}).catch(()=>({}));
     const remote=cfg?.url&&cfg.publicKey?fetchJSON(cfg.url+'/rest/v1/station_publication?id=eq.1&select=content',{headers:{apikey:cfg.publicKey}}).catch(()=>null):null;
     base=await local;const rows=await remote;
     const cacheKey='public-stations-v1:'+cfg?.url;
     let published=rows?.[0]?.content;
     try{
       if(rows?.length){
         if(!published)localStorage.removeItem(cacheKey)
       }else published=JSON.parse(localStorage.getItem(cacheKey));
     }catch{}
     try{apply(published||base)}catch{apply(base)}
   })();return ready;
 }
 function oldText(root,id){
   const old=content.articles?.[id]?.[lang];if(!old)return;
   for(const n of root.querySelectorAll('section h2,section h3,section p')){
     if(n.children.length||n.hidden||n.closest('[data-edit-field],[data-station-quiz],board-guide,[aria-live],button'))continue;
     let path='',cur=n;
     while(cur!==root){const siblings=Array.from(cur.parentElement.children).filter(x=>x.tagName===cur.tagName);path=cur.tagName+siblings.indexOf(cur)+'/'+path;cur=cur.parentElement}
     if(typeof old[path]==='string')n.textContent=old[path]
   }
 }
 const mediaURL=path=>/^assets\/managed\/[a-zA-Z0-9-]+\.mp4$/.test(path||'')?(path.startsWith('assets/managed/cloud-')?window.stationAuth.url+'/storage/v1/object/public/station-films/'+path.split('/').pop():path):'';
 function decorate(){
   const root=document.querySelector('#detail'),id=location.hash.slice(9);
   if(!content[lang])return;
   for(const field of allHome)patch(node(document,field),content.home?.[lang]?.[field[0]]);
   const card=document.querySelector('#cards .card:last-child');
   if(card)for(const [k,s] of [['name','h3'],['tag','.card-copy .tag'],['desc','p']]){
     const v=content.home?.[lang]?.['card'+k[0].toUpperCase()+k.slice(1)];
     if(typeof v==='string')card.querySelector(s).textContent=v
   }
   if(root.hidden||!ids.includes(id))return;
   oldText(root,id);
   for(const f of Object.values(groups(id)).flat())if(f[1])patch(node(root,f),content[id+'Fields']?.[lang]?.[f[0]]);
   const video=root.querySelector('.story-video video'),url=previewFiles[id]||mediaURL(content.media?.[id]);
   if(video&&url){
      video.src=url;
      video.closest('section').querySelector('.study-film')?.remove();
      video.onloadedmetadata=()=>{
        const t=Math.round(video.duration);
        video.closest('section').querySelector('.story-video-head .tag').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
      }
   }
 }
 // Build defaults from inert templates so editing does not restart the student's activities.
 function defaults(){
   const initial=lang, result=normalize({});
   result.quiz=copy(builtQuiz);result.home={};
   try{
    for(const l of langs){
     lang=l;const box=document.createElement('template');
     box.innerHTML='<nav><a href="#stations">The stations</a><a href="#visit">Your visit</a></nav>'+homeHTML+'<footer>'+footerHTML+'</footer>';
     translateDOM(box.content);
     result.home[l]=Object.fromEntries(allHome.map(f=>[f[0],node(box.content,f)?.data.trim()||'']));
     Object.assign(result.home[l],fifthCard[l]);
     for(const [i,id] of ids.entries()){
       const special=[null,organExplorerHTML,vascularHTML,biopsyHTML][i];
       box.innerHTML=(special?special():'')+(i===4?'':i===2?catheterFilmHTML():educationFilmHTML(['robotics','lap','','bio'][i]));
       const d=(result[id+'Fields']??={})[l]={ideaHeading:t('The idea'),setupHeading:t('Meet the setup'),reflectHeading:t('Take a moment to reflect')};
       if(i===4)Object.assign(d,l==='en'?{bodyText:'Tap a body region and discover the robots that help there.',challenge:'Why use robots? Try a challenge!',challengeText:'Pick a challenging task and see how a robot can help.',bodyTitle:'Where do the robots help?'}:{bodyText:'Tippe auf einen Körperbereich und entdecke die Roboter dahinter.',challenge:'Warum nutzen wir Roboter? Probiere es aus!',challengeText:'Wähle eine schwierige Aufgabe und entdecke, wie ein Roboter helfen kann.',bodyTitle:'Wo helfen die Roboter?'});
       for(const f of Object.values(groups(id)).flat())if(f[1]&&!d[f[0]])d[f[0]]=node(box.content,f)?.data.trim()||''
     }
    }
   }finally{lang=initial}
   return result
 }
 return {init,decorate,groups,ids,cardKeys,defaults,normalize,mediaURL,frame,apply,get ready(){return ready}}
})();

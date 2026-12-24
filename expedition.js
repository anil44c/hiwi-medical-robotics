/* Study activities shared by the five stations. No student accounts or identifiers. */
window.Expedition=(()=>{
 const T=(en,de)=>document.documentElement.lang==='de'?de:en;
 const names={
  robotics:['Robotics','Robotik'],laparoscopy:['Laparoscopy','Laparoskopie'],catheter:['Catheter navigation','Katheternavigation'],
  biopsy:['Biopsy','Biopsie'],'surgical-robotics':['Surgical robots','OP-Roboter']
 };
 const ids=Object.keys(names);
 const levels=()=>[T('Easy','Leicht'),T('Medium','Mittel'),T('Hard','Schwer')];
 const glyphs={
   robotics:'M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Zm7 0V4m-1 0h2M8 12v1m8-1v1m-6 3h4',
   laparoscopy:'M3 5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M7 7l12 12 3-1M5 14a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m4.5-2L18 4l4 1',
   catheter:'M12 21v-6c0-6-8-4-8-12m8 12c0-7 8-5 8-12M9 21h6M4 3l-2 3m2-3 3 2',
   biopsy:'M5 19 14 10m-3 0 3 3 6-6-3-3-6 6Zm6-3 4-4M3 21l2-2m10-4 3-3',
   'surgical-robotics':'M3 21h18M6 21l3-10-4-6m0 0h11l3 5m-3 2 3-2 3 2M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm4 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
   pass:'M4 3h13a3 3 0 0 1 3 3v15H4V3Zm4 14h8m0-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-8 0h8M12 6q-3 4 0 8 3-4 0-8',
   team:'M3 4h18v13H3zM7 13v-2m5 2V7m5 6V9M12 17v4m-4 0h8',
   box:'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5m-10 5v10M7 5l10 5',
   offline:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',tick:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5 5 19'
 };
 const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>';
 const make=(tag,cls='',str='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=str;return el};
 const btn=(label,action,key='',cls='xp-btn')=>{
   const el=make('button',cls,label);el.type='button';el.onclick=action;
   if(key)el.insertAdjacentHTML('afterbegin',icon(key));return el
 };
 const value=(pair)=>T(...pair);
 const title=id=>value(names[id]);
 const questionBank={
 robotics:[
 [['Which part can detect a nearby object?','Welches Teil erkennt ein Objekt in der Nähe?'],[['Distance sensor','Abstandssensor'],['Battery','Akku'],['Wheel','Rad']],[0],['A sensor measures the surroundings.','Ein Sensor erfasst die Umgebung.']],
 [['Choose two outputs a robot can use to signal a warning.','Wähle zwei Ausgaben, mit denen ein Roboter warnen kann.'],[['Flashing light','Blinklicht'],['Microphone','Mikrofon'],['Buzzer','Summer'],['Distance sensor','Abstandssensor']],[0,2],['Outputs send signals. Sensors receive them.','Ausgaben senden Signale. Sensoren empfangen sie.']],
 [['Arrange one control cycle for a robot that stops at a wall.','Ordne einen Regelzyklus für einen Roboter, der vor einer Wand anhält.'],[['Stop the motors','Motoren anhalten'],['Compare with the safe distance','Mit dem Sicherheitsabstand vergleichen'],['Measure distance','Abstand messen'],['Check that the robot has stopped','Stillstand prüfen']],[2,1,0,3],['Measure, decide, act, then check the result.','Messen, entscheiden, handeln und das Ergebnis prüfen.']]],
 laparoscopy:[
 [['What supplies the view inside the training box?','Was liefert das Bild aus der Trainingsbox?'],[['Grasper','Greifer'],['Phone camera','Handykamera'],['Ring','Ring']],[1],['The smartphone shows the tip on its screen.','Das Smartphone zeigt die Spitze auf dem Bildschirm.']],
 [['Which two moves help clear a peg?','Welche zwei Bewegungen helfen, den Ring vom Stift zu lösen?'],[['Close the grasper around the ring','Greifer um den Ring schließen'],['Push the ring sideways first','Den Ring zuerst seitlich drücken'],['Release below the peg tip','Unterhalb der Stiftspitze loslassen'],['Lift above the peg tip','Über die Stiftspitze anheben']],[0,3],['Hold the ring and lift it clear before moving sideways.','Halte den Ring fest und hebe ihn vor der Seitwärtsbewegung über den Stift.']],
 [['Plan a ring transfer in the training box.','Plane den Ringtransfer in der Trainingsbox.'],[['Lower and release','Absenken und loslassen'],['Grip the ring','Ring greifen'],['Move over the empty peg','Über den freien Stift bewegen'],['Lift clear of the starting peg','Über den Startstift heben']],[1,3,2,0],['Grip, lift, move, release.','Greifen, anheben, bewegen, loslassen.']]],
 catheter:[
 [['Which organ pumps blood?','Welches Organ pumpt Blut?'],[['Kidney','Niere'],['Heart','Herz'],['Stomach','Magen']],[1],['The heart pumps blood through the circulation.','Das Herz pumpt Blut durch den Kreislauf.']],
 [['Select two features of the training board.','Wähle zwei Merkmale des Übungsbretts.'],[['A hidden path','Ein verdeckter Weg'],['A visible tip','Eine sichtbare Spitze'],['Branching tubes','Verzweigte Schläuche'],['A ring grasper','Ein Ringgreifer']],[1,2],['The transparent branches let you follow the tip.','In den durchsichtigen Abzweigungen kannst du die Spitze verfolgen.']],
 [['Trace the route in the film, from the leg to the heart.','Verfolge den Weg im Film vom Bein bis zum Herzen.'],[['Inferior vena cava','Untere Hohlvene'],['Right atrium','Rechter Vorhof'],['Femoral vein','Oberschenkelvene'],['Pelvic veins','Beckenvenen']],[2,3,0,1],['Blood returns from the leg through the pelvic veins and inferior vena cava to the right atrium.','Das Blut fließt vom Bein über die Beckenvenen und die untere Hohlvene zum rechten Vorhof.']]],
 biopsy:[
 [['What represents tissue in our kidney model?','Was stellt das Gewebe im Nierenmodell dar?'],[['A metal ring','Ein Metallring'],['A plastic tube','Ein Kunststoffschlauch'],['Modelling clay','Knete']],[2],['The clay is the sample material.','Die Knete ist das Probenmaterial.']],
 [['Which two features can you see in the model exercise?','Was siehst du bei der Modellübung? Wähle zwei Antworten.'],[['An open kidney model','Ein offenes Nierenmodell'],['A route through a vein','Einen Weg durch eine Vene'],['A ring board','Ein Ringbrett'],['A needle aimed at clay','Eine auf Knete gerichtete Nadel']],[0,3],['The model uses a direct path to the clay.','Im Modell führt der Weg direkt zur Knete.']],
 [['Reconstruct the clay animation in order.','Ordne die Szenen der Knetanimation.'],[['The tip reaches the clay','Die Spitze erreicht die Knete'],['Yellow target identified','Gelbes Ziel erkannt'],['The sample comes out','Die Probe kommt heraus'],['Needle aligned with the target','Nadel auf das Ziel ausgerichtet']],[1,3,0,2],['The model shows the target, alignment, contact and sample.','Das Modell zeigt Ziel, Ausrichtung, Kontakt und Probe.']]],
 'surgical-robotics':[
 [['Which body part is explored with PRECEYES?','An welchem Körperteil wird PRECEYES eingesetzt?'],[['Eye','Auge'],['Knee','Knie'],['Stomach','Magen']],[0],['PRECEYES helps with precise eye movements of the instrument.','PRECEYES unterstützt präzise Instrumentenbewegungen am Auge.']],
 [['Choose two systems from the eye section.','Wähle zwei Systeme aus dem Augenbereich.'],[['MONARCH','MONARCH'],['PRECEYES','PRECEYES'],['Mako','Mako'],['OctoMag','OctoMag']],[1,3],['The eye section features PRECEYES, Steady Hand and OctoMag.','Zum Augenbereich gehören PRECEYES, Steady Hand und OctoMag.']],
 [['Match the systems in this order — eye, brain, lung, knee.','Ordne die Systeme in dieser Reihenfolge zu – Auge, Gehirn, Lunge, Knie.'],[['Mako','Mako'],['MONARCH','MONARCH'],['PRECEYES','PRECEYES'],['ROSA ONE Brain','ROSA ONE Brain']],[2,3,1,0],['PRECEYES · eye, ROSA ONE Brain · brain, MONARCH · lung, Mako · knee.','PRECEYES · Auge, ROSA ONE Brain · Gehirn, MONARCH · Lunge, Mako · Knie.']]]
 };
 const prefix='sparc-demo-v1-';
 const memory={};
 let temporary=false;
 function read(key){
   try{return JSON.parse(localStorage.getItem(prefix+key))||memory[key]||{}}
   catch{return memory[key]||{}}
 }
 function write(key,v){
   memory[key]=v;
   try{localStorage.setItem(prefix+key,JSON.stringify(v))}catch{temporary=true}
 }
 // Keep the original three model questions at their saved indices.
 questionBank.laparoscopy.push(
   [['Which part of the intestine frames the loops of the small intestine in the video?','Welcher Darmabschnitt umgibt im Video die Schlingen des Dünndarms?'],
    [['The duodenum','Der Zwölffingerdarm'],['The large intestine','Der Dickdarm'],['The jejunum','Der Leerdarm']],[1],
    ['The large intestine forms a frame around the loops of the small intestine.','Der Dickdarm bildet einen Rahmen um die Schlingen des Dünndarms.'],21],
   [['Which two organs does the video show in the upper abdomen?','Welche zwei Organe zeigt das Video im Oberbauch?'],
    [['Liver','Leber'],['Bladder','Harnblase'],['Stomach','Magen'],['Heart','Herz']],[0,2],
    ['The liver and stomach lie in the upper abdomen, above most of the intestinal loops.','Leber und Magen liegen im Oberbauch, oberhalb der meisten Darmschlingen.'],17],
   [['Which two statements about the abdominal wall are true?','Welche zwei Aussagen über die Bauchdecke stimmen?'],
    [['It forms the inner lining of the stomach.','Sie kleidet den Magen von innen aus.'],['It protects the abdominal organs.','Sie schützt die Bauchorgane.'],['It shrinks when carbon dioxide enters the abdomen.','Sie schrumpft, wenn Kohlendioxid in den Bauchraum gelangt.'],['Carbon dioxide in the abdomen can lift it away from the organs.','Kohlendioxid im Bauchraum kann sie von den Organen abheben.']],[1,3],
    ['The abdominal wall protects the organs. Gas in the abdominal cavity lifts this wall, leaving room for the camera and instruments.','Die Bauchdecke schützt die Organe. Gas im Bauchraum hebt die Bauchdecke an. So entsteht Platz für Kamera und Instrumente.'],26]
 );
 questionBank.biopsy.push(
   [['What is tissue made of?','Woraus besteht Gewebe?'],
    [['Cells and their surroundings','Zellen und ihrer Umgebung'],['Several complete organs','Mehreren vollständigen Organen'],['Only water and salts','Nur Wasser und Salzen']],[0],
    ['An organ contains different tissues. Each tissue consists of cells and the material around them.','Ein Organ enthält verschiedene Gewebe. Jedes Gewebe besteht aus Zellen und dem Material um sie herum.'],18],
   [['Which two jobs do the kidneys do?','Welche zwei Aufgaben haben die Nieren?'],
    [['Store bile','Galle speichern'],['Filter blood','Blut filtern'],['Pump blood around the body','Blut durch den Körper pumpen'],['Balance water and salts','Wasser und Salze im Gleichgewicht halten']],[1,3],
    ['The kidneys filter blood and help balance water and salts. Many filtering structures lie in the outer cortex.','Die Nieren filtern Blut und halten Wasser und Salze im Gleichgewicht. In der äußeren Nierenrinde liegen viele Filterkörperchen.'],42],
   [['How do specialists use tissue to investigate a change in the kidney? Put the steps in order.','Wie untersuchen Fachleute eine Veränderung der Niere anhand einer Gewebeprobe? Ordne die Schritte.'],
    [['Look for changes such as scarring.','Nach Veränderungen wie Vernarbungen suchen.'],['Prepare the sample in the laboratory.','Die Probe im Labor vorbereiten.'],['Compare the findings with other test results.','Den Befund mit weiteren Untersuchungsergebnissen vergleichen.'],['Examine cells and tissue under the microscope.','Zellen und Gewebe unter dem Mikroskop betrachten.']],[1,3,0,2],
    ['A microscope reveals fine tissue structures. Specialists look for signs such as inflammation or scarring and interpret them alongside other findings.','Unter dem Mikroskop werden feine Gewebestrukturen sichtbar. Fachleute achten auf Entzündungen oder Narben und berücksichtigen weitere Befunde.'],78]
 );
 const total=id=>questionBank[id].length;
 const order=id=>total(id)===6?[3,0,4,1,5,2]:[0,1,2];
 const done=id=>{
   const saved=read('passport')[id]||[];
   return questionBank[id].map((_,i)=>!!saved[i]);
 };
 const remaining=id=>{const solved=done(id);return order(id).find(i=>!solved[i])??-1};
 const hasBadge=id=>{
   const saved=read('passport')[id]||[];
   return saved.length>=3&&saved.every(Boolean)||!!read('priorBadges')[id];
 };
 const count=id=>done(id).filter(Boolean).length;
 const earned=()=>ids.filter(id=>hasBadge(id)).length;
 const stamp=id=>'<span class="xp-stamp '+(hasBadge(id)?'earned':'')+'">'+icon(id)+'</span>';
 function record(id,prompt,correct,kind='quiz'){
   if(!ids.includes(id))return;
   const data=read('scores'),key=JSON.stringify([id,kind,...prompt]);
   const item=data[key]||{id,kind,prompt,total:0,right:0};
   item.total++;if(correct)item.right++;data[key]=item;write('scores',data);
 }
 function recordQuiz(id,q,right){
   if(q?.en?.question&&q?.de?.question)record(id,[q.en.question,q.de.question],right);
 }
 function refresh(){
   document.querySelectorAll('.xp-pass-title').forEach(el=>el.textContent=T('Robotics Passport','Robotik-Pass')+' · '+earned()+'/5');
   document.querySelectorAll('[data-xp-card]').forEach(el=>{
     const id=el.dataset.xpCard;
     el.hidden=!count(id);
     el.textContent=hasBadge(id)?T('Badge earned','Abzeichen erhalten'):count(id)+'/'+total(id)+' '+T('missions','Missionen');
   });
 }
 function missions(id){
   const section=make('section','xp-missions');
   let level=remaining(id)<0?order(id)[0]:remaining(id),selected=[],finished=false;
   const render=()=>{
     const [prompt,options,solution,reason,time]=questionBank[id][level];
     const difficulty=level%3,offset=level-difficulty;
     const mode=solution.length===1?0:solution.length===2?1:2;
     const choose=index=>{level=index;selected=[];finished=false;render()};
     section.innerHTML='<div class="xp-head"><div><div class="eyebrow">'+T('Robotics Passport','Robotik-Pass')+'</div><h2>'+T('Station missions','Stationsmissionen')+'</h2></div><div class="xp-count">'+stamp(id)+count(id)+' / '+total(id)+'</div></div><div class="xp-tabs"></div><div class="xp-task"><div><h3></h3><p></p></div><div class="xp-choices"></div></div><div class="xp-result" role="status"></div><div class="xp-row"></div>';
     const get=s=>section.querySelector(s),result=get('.xp-result');
     const tabs=get('.xp-tabs'),solved=done(id);
     if(total(id)>3){
       const topics=make('div','xp-tabs xp-topics');
       tabs.before(topics);
       for(const [start,label] of [[3,T('Biology','Biologie')],[0,T('Model','Modell')]]){
         const progress=solved.slice(start,start+3).filter(Boolean).length;
         const b=btn(label+' · '+progress+'/3',()=>{
           choose(start+difficulty);
           get('.xp-topics [aria-pressed=true]').focus({preventScroll:true})
         });
         b.setAttribute('aria-pressed',start===offset);
         topics.append(b);
       }
     }
     levels().forEach((l,i)=>{
       const b=btn(l,()=>{choose(offset+i);get('.xp-levels [aria-pressed=true]').focus({preventScroll:true})},solved[offset+i]?'tick':'');
       b.setAttribute('aria-pressed',i===difficulty);tabs.append(b)
     });
     tabs.classList.add('xp-levels');
     if(time!=null){
       const video=document.querySelector('#detail video');
       if(video){
         const stamp=Math.floor(time/60)+':'+String(time%60).padStart(2,'0');
         const replay=btn(T('Watch in video','Im Video ansehen')+' · '+stamp,()=>{
           video.currentTime=time;
           video.play().catch(()=>{});
           video.scrollIntoView({block:'center'});
           video.focus({preventScroll:true})
         },'','xp-btn xp-replay');
         get('.xp-task p').after(replay);
       }
     }
     get('h3').textContent=value(prompt);
     get('p').textContent=[T('Pick one answer.','Wähle eine Antwort.'),T('Pick two answers.','Wähle zwei Antworten.'),T('Tap the four cards in order. Tap again to undo.','Tippe alle vier Karten in der richtigen Reihenfolge an. Erneutes Tippen hebt die Auswahl auf.')][mode];
     const choices=options.map((o,i)=>{
       const b=btn(value(o),()=>{
         if(mode===0)selected=[i];
         else if(selected.includes(i))selected=selected.filter(j=>j!==i);
         else if(selected.length<solution.length)selected.push(i);
         result.textContent='';sync();
       });
       b.prepend(make('span','xp-choice'));get('.xp-choices').append(b);return b
     });
     const check=btn(T('Check answer','Antwort prüfen'),()=>{
       const right=mode===2?selected.every((v,i)=>v===solution[i]):solution.every(i=>selected.includes(i));
       record(id,prompt,right,'mission');
       if(!right){
         result.textContent=T('Try again. ','Versuche es noch einmal. ')+(mode===2?T('Start with ','Beginne mit „')+value(options[solution[0]])+T('.','“.'):value(reason));
         selected=[];sync();return;
       }
       const badges=read('passport');
       if(total(id)>3&&badges[id]?.length===3&&hasBadge(id))write('priorBadges',{...read('priorBadges'),[id]:true});
       badges[id]=done(id);badges[id][level]=true;write('passport',badges);
       finished=true;refresh();render()
     },'','xp-btn xp-main');
     function sync(){
       choices.forEach((b,i)=>{
         const n=selected.indexOf(i);b.setAttribute('aria-pressed',n>=0);b.disabled=finished;
         b.firstChild.textContent=n<0?'':mode===2?n+1:'✓'
       });
       check.disabled=selected.length!==solution.length
     }
     sync();
     const actions=get('.xp-row');
     if(finished){
       result.textContent=T('Correct! ','Richtig! ')+value(reason);
       const next=remaining(id);
       if(next<0)actions.append(btn(T('Badge earned · Open passport','Abzeichen erhalten · Pass öffnen'),passport,'pass','xp-btn xp-main'));
       else actions.append(btn(T('Next mission','Nächste Mission'),()=>{choose(next);get('h3').tabIndex=-1;get('h3').focus({preventScroll:true});if(section.getBoundingClientRect().top<80)section.scrollIntoView({block:'start'})},'','xp-btn xp-main'));
       actions.append(btn(T('Try again','Wiederholen'),()=>{selected=[];finished=false;render()}));
       actions.firstChild.focus({preventScroll:true});
     }else{
       actions.append(check,btn(T('View passport','Pass ansehen'),passport,'pass'));
       actions.append(make('small','',hasBadge(id)?T('Badge earned','Abzeichen erhalten'):T('Solve all missions to earn the badge.','Löse alle Missionen für dein Abzeichen.')));
     }
   };
   render();section.redraw=()=>{selected=[];finished=false;level=remaining(id)<0?order(id)[0]:remaining(id);render()};return section;
 }
 let dialog;
 function show(title,wide=false){
   dialog?.close();
   const d=dialog=make('dialog','xp-dialog'+(wide?' xp-wide':''));
   d.setAttribute('aria-label',title);
   const head=make('div','xp-head'),close=btn('',()=>d.close(),'close');
   close.setAttribute('aria-label',T('Close','Schließen'));head.append(make('h2','',title),close);
   const inner=make('div','xp-inner');d.append(head,inner);
   d.onclose=()=>{d.remove();if(dialog===d)dialog=null};
   document.body.append(d);d.showModal();return inner
 }
 function models(type){
   const region=show(T('3D anatomy','3D-Anatomie'),true);
   OrganView.mount(region,type,T);
 }
 function passport(){
   const root=show(T('Robotics Passport','Robotik-Pass'));
   root.append(make('p','',earned()===5?T('All five badges earned!','Alle fünf Abzeichen gesammelt!'):T('Complete all missions at a station to earn its badge.','Löse alle Missionen einer Station, um das Abzeichen zu erhalten.')));
   ids.forEach(id=>{
     const a=make('a','xp-route');
     a.href=(id==='surgical-robotics'?'station-7.html?v=bio3':location.pathname.endsWith('station-7.html')?'index.html?v=bio3':'')+'#station/'+id;
     a.innerHTML=stamp(id)+'<strong>'+title(id)+'</strong><span>'+count(id)+'/'+total(id)+'</span><span aria-hidden="true">→</span>';
     a.onclick=e=>{
       if(e.ctrlKey||e.metaKey||e.shiftKey)return;
       e.preventDefault();dialog.close();
       if(location.hash==='#station/'+id){
         const sources=document.querySelector('.study-sources');
         if(sources)sources.open=false;
         document.querySelector('.xp-missions').scrollIntoView();return
       }
       try{sessionStorage.setItem(prefix+'jump',id)}catch{}
       location.href=a.href;
     };
     root.append(a)
   });
   root.append(make('p','xp-note',temporary?T('Storage unavailable. Progress is temporary.','Speicher nicht verfügbar. Fortschritt ist temporär.'):T('Progress stays in this browser. Choose a station to jump to its missions.','Fortschritt bleibt in diesem Browser. Wähle eine Station, um zu ihren Missionen zu springen.')));
   root.append(btn(T('Start a new passport','Neuen Pass starten'),()=>{
     if(!confirm(T('Clear the badges and mission progress on this device?','Abzeichen und Missionen auf diesem Gerät zurücksetzen?')))return;
     write('passport',{});write('priorBadges',{});refresh();document.querySelector('.xp-missions')?.redraw();passport()
   }));
 }
 function teacher(){
   const root=show(T('Teacher dashboard','Lehrkräfte-Übersicht'),true);
   root.innerHTML='<div class="xp-row"><select></select><select></select></div><p class="xp-note"></p><div class="xp-stats"></div><h3>'+T('Most missed questions','Häufigste Fehler')+'</h3><div class="xp-report"></div><div class="xp-row"></div><small></small>';
   const [station,kind]=root.querySelectorAll('select');
   station.setAttribute('aria-label',T('Station','Station'));kind.setAttribute('aria-label',T('Activity','Aktivität'));
   station.add(new Option(T('All stations','Alle Stationen'),''));ids.forEach(id=>station.add(new Option(title(id),id)));
   kind.add(new Option(T('All activities','Alle Aktivitäten'),''));kind.add(new Option(T('Missions','Missionen'),'mission'));kind.add(new Option('Quiz','quiz'));
   const report=root.querySelector('.xp-report'),note=root.querySelector('p'),stats=root.querySelector('.xp-stats'),actions=root.querySelector('.xp-row:last-of-type');
   let imported=null,all=false;
   const heading=root.querySelector('h3');
   const toggle=btn('',()=>{all=!all;draw()});
   const line=make('div','xp-row xp-review');
   report.before(line);line.append(heading,toggle);
   function draw(){
     const results=imported||Object.values(read('scores'));
     const rows=results.filter(r=>(!station.value||r.id===station.value)&&(!kind.value||r.kind===kind.value));
     const wrong=r=>r.total-r.right;
     const total=rows.reduce((v,r)=>v+r.total,0),right=rows.reduce((v,r)=>v+r.right,0);
     note.textContent=(imported?T('Combined files only. ','Nur zusammengeführte Dateien. '):T('This browser only. ','Nur dieser Browser. '))+T('Use this report to see which questions to revisit with the group. Each quiz answer or mission check counts as one attempt, including retries. No names or student IDs.','Hier siehst du, welche Fragen du mit der Gruppe besprechen kannst. Jede Quizantwort und jede geprüfte Mission zählt als Versuch, auch bei Wiederholungen. Keine Namen oder Schüler-IDs.');
     stats.replaceChildren();report.replaceChildren();
     for(const [label,n] of [[T('Attempts','Versuche'),total],[T('Correct','Richtig'),right],[T('Success rate','Erfolgsquote'),total?Math.round(right*100/total)+'%':'—']]){
       const tile=make('div');tile.append(make('strong','',n),make('span','',label));stats.append(tile)
     }
     if(!rows.length)report.append(make('p','',T('No attempts yet for this selection.','Für diese Auswahl gibt es noch keine Versuche.')));
     const missed=rows.filter(r=>wrong(r)>0);
     heading.textContent=all?T('All questions','Alle Fragen'):T('Most missed questions','Häufigste Fehler');
     toggle.hidden=!rows.length;
     toggle.textContent=all?T('Show mistakes','Fehler anzeigen'):T('Show all questions','Alle Fragen anzeigen');
     if(!all&&rows.length&&!missed.length)report.append(make('p','xp-fact',T('All answers were correct. No questions to review.','Alle Antworten waren richtig. Es gibt keine Fehler zu besprechen.')));
     (all?rows:missed).sort((a,b)=>wrong(b)-wrong(a)||b.total-a.total).forEach(r=>{
       const item=make('div','xp-report-item');
       item.append(make('small','',title(r.id)+' · '+(r.kind==='quiz'?'Quiz':T('Mission','Mission'))),make('div','',value(r.prompt)),make('strong','',wrong(r)+' / '+r.total+' '+T('incorrect','falsch')+' · '+Math.round(r.right*100/r.total)+'% '+T('correct','richtig')));
       const gauge=make('progress');gauge.max=r.total;gauge.value=r.right;gauge.setAttribute('aria-label',T('Correct','Richtig'));item.append(gauge);report.append(item)
     });
     actions.replaceChildren();
     const save=btn(T('Export counts','Zahlen exportieren'),()=>{
       const a=make('a');const file=new Blob([JSON.stringify({format:'sparc-counts-1',rows:results})],{type:'application/json'});
       a.href=URL.createObjectURL(file);a.download='robotics-'+(imported?'combined':'local')+'-counts.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
     },'offline');save.disabled=!results.length;actions.append(save);
     const input=make('input');input.type='file';input.multiple=true;input.accept='.json';input.hidden=true;
     input.onchange=async()=>{
       if(!input.files.length)return;
       const map=new Map();
       try{
         for(const f of input.files){
           if(f.size>1000000)throw Error();
           const doc=JSON.parse(await f.text());
           if(doc.format!=='sparc-counts-1'||!Array.isArray(doc.rows))throw Error();
           for(const r of doc.rows){
             if(!ids.includes(r.id)||!['quiz','mission'].includes(r.kind)||!Array.isArray(r.prompt)||r.prompt.length!==2||!r.prompt.every(s=>typeof s==='string'&&s.length<1500)||!Number.isSafeInteger(r.total)||!Number.isSafeInteger(r.right)||r.total<1||r.right<0||r.right>r.total||r.total>1e9)throw Error();
             const key=JSON.stringify([r.id,r.kind,...r.prompt]),row=map.get(key)||{id:r.id,kind:r.kind,prompt:r.prompt,total:0,right:0};
             row.total+=r.total;row.right+=r.right;map.set(key,row)
           }
         }
         imported=[...map.values()];draw();
       }catch{note.textContent=T('Invalid report. Use the original count files.','Ungültiger Bericht. Verwende die ursprünglichen Exportdateien.');input.value=''}
     };
     actions.append(input,btn(T('Combine reports','Berichte kombinieren'),()=>input.click()));
     if(imported)actions.append(btn(T('Local data','Lokale Daten'),()=>{imported=null;draw()}));
     else actions.append(btn(T('Clear counts','Zahlen löschen'),()=>{
       if(confirm(T('Permanently remove local answer totals? Passports will be kept.','Lokale Antwortstatistik endgültig löschen? Pässe bleiben erhalten.'))){write('scores',{});draw()}
     }));
     root.lastElementChild.textContent=T('Exports include all activities. To compare devices, select one export per browser together. Combined totals are temporary.','Exporte enthalten alle Aktivitäten. Wähle zum Vergleichen je einen Export pro Browser gleichzeitig aus. Die Zusammenfassung ist temporär.');
   }
   station.onchange=kind.onchange=draw;draw()
 }
 const organs={
  heart:['Heart','Herz','Pumps blood through the lungs and the rest of the body.','Pumpt Blut durch die Lunge und den übrigen Körper.'],
  lung:['Lungs','Lunge','Oxygen enters the blood here and carbon dioxide leaves it.','Hier nimmt das Blut Sauerstoff auf und gibt Kohlendioxid ab.'],
  kidney:['Kidney','Niere','Filters blood, balances water and salts and produces urine.','Filtert Blut, reguliert Wasser und Salze und bildet Urin.'],
  artery:['Renal artery','Nierenarterie','Carries blood to the kidney.','Bringt Blut zur Niere.'],
  vein:['Renal vein','Nierenvene','Carries blood away from the kidney.','Leitet Blut aus der Niere ab.'],
  cortex:['Cortex','Nierenrinde','Contains renal corpuscles, where blood filtration begins.','Enthält Nierenkörperchen, in denen die Blutfiltration beginnt.'],
  pyramid:['Renal pyramid','Nierenpyramide','Collecting ducts guide urine to the tip of the pyramid.','Sammelrohre führen Urin zur Spitze der Pyramide.'],
  pelvis:['Renal pelvis','Nierenbecken','Collects urine and funnels it into the ureter.','Sammelt den Urin und leitet ihn in den Harnleiter.'],
  ureter:['Ureter','Harnleiter','Transports urine to the bladder.','Transportiert Urin zur Blase.'],
  eye:['Eyes','Augen','Detect light and send visual signals to the brain.','Nehmen Licht auf und senden Sehsignale an das Gehirn.'],
  brain:['Brain','Gehirn','Processes sensory signals and coordinates movement.','Verarbeitet Sinneseindrücke und koordiniert Bewegungen.'],
  abdomen:['Abdomen','Bauchraum','Houses organs including the stomach, liver and intestines.','Enthält unter anderem Magen, Leber und Darm.'],
  stomach:['Stomach','Magen','Mixes food with digestive juices.','Vermischt Nahrung mit Verdauungssäften.'],
  joint:['Knee and hip','Knie und Hüfte','These joints support body weight and allow leg movement.','Diese Gelenke tragen das Körpergewicht und ermöglichen Beinbewegungen.']
 };
 function fact(el,key){
   const [en,de,a,b]=organs[key];el.replaceChildren(make('strong','',T(en,de)),make('div','',T(a,b)));
 }
 function anatomy(panel,id){
   if(id==='surgical-robotics'){
     const area=panel.querySelector('.body-silhouette');
     if(!area)return;
     const card=make('div','xp-fact');card.setAttribute('aria-live','polite');area.after(card);
     area.querySelectorAll('[data-body-area]').forEach(b=>{
       if(b.getAttribute('aria-pressed')==='true')fact(card,b.dataset.bodyArea);
       b.addEventListener('click',()=>fact(card,b.dataset.bodyArea))
     });
     return
   }
   if(id==='laparoscopy'){
     const photo=panel.querySelector('.organ-photo');
     const toggle=btn(T('Hide markers','Markierungen ausblenden'),()=>{
       const off=photo.classList.toggle('xp-no-pins');
       toggle.setAttribute('aria-pressed',String(off));
       toggle.textContent=off?T('Show markers','Markierungen einblenden'):T('Hide markers','Markierungen ausblenden')
     });
     const line=make('div','xp-row xp-anatomy');line.append(toggle,btn(T('Stomach in 3D','Magen in 3D'),()=>models('stomach'),'box'));
     photo.after(line);return
   }
   const bio=id==='biopsy';
   if(!bio&&id!=='catheter')return;
   const photo=panel.querySelector(bio?'.biopsy-feature-image img':'.vascular-learning figure img');
   if(!photo)return;
   const pins=bio?[['cortex',22,34],['pyramid',35,24],['pelvis',43,51],['artery',61,42],['ureter',60,82]]:[['heart',53,28],['lung',40,26],['kidney',43,37]];
   const box=make('div','xp-map'),card=make('div','xp-fact'),line=make('div','xp-row xp-anatomy');
   card.setAttribute('aria-live','polite');photo.before(box);box.append(photo);
   const spots=pins.map(([key,x,y],i)=>{
     const b=btn(String(i+1),()=>{
       spots.forEach(el=>el.setAttribute('aria-pressed',el===b));
       fact(card,key)
     },'','xp-pin');
     b.setAttribute('aria-label',(i+1)+' · '+T(...organs[key]));
     b.style.left=x+'%';b.style.top=y+'%';box.append(b);return b
   });
   const toggle=btn(T('Anatomy mode','Anatomiemodus'),()=>{
     const off=box.classList.toggle('xp-no-pins');
     toggle.setAttribute('aria-pressed',!off);card.hidden=off
   });
   toggle.setAttribute('aria-pressed','true');
   line.append(toggle,btn(T('Explore in 3D','In 3D ansehen'),()=>models(bio?'kidney':'artery'),'box'));
   box.after(line,card);spots[0].click();
 }
 const pack='sparc-demo-offline-v1';
 const files=[
   'index.html','station-7.html','learning-tools.js?v=lab1','learning-tools.css?v=lab1','expedition.js?v=3','expedition.css?v=3','organ-view.js?v=2',
   'station-auth.js','station-content.json','manage.js','laparoscopy.css','laparoscopy.js?v=lab1','organ-activities.css','organ-activities.js?v=belly-1222',
   'dark-mode.css','board-guide.js?v=steps1','circulation-game.css?v=1','circulation-game.js?v=2','station-7-body.css','station-lumi-quizzes.js?v=lab1',
   ...['fau-logo.svg','sparc-logo.svg','abdomen-tiesworks-unlabelled.webp','vascular-textbook.webp','renal-biopsy.webp','station7-anatomy-quality.b64',
     'surgical/mako.webp','surgical/da-vinci-xi.webp','surgical/monarch.webp','surgical/niobe.webp','surgical/octomag.jpg','surgical/olympus.jpg','surgical/preceyes.jpg','surgical/rosa-one-brain.webp','surgical/steady-hand-eye-robot.jpg',
     'biopsy-en.vtt','biopsy-de.vtt','endovascular-en.vtt','endovascular-de.vtt','laparoscopy-en.vtt','laparoscopy-de.vtt',
     'biopsy-final.mp4?v=ac998dc925','laparoscopy-final.mp4?v=fad75af354','endovascular-journey-de.mp4?v=689c7a0326','robotik-story.mp4.mp4'
   ].map(f=>'assets/'+f)
 ];
 let downloading=false,progress=0;
 function progressNote(){
   const status=document.querySelector('.xp-download');
   if(status)status.textContent=T('Saving files','Dateien speichern')+' · '+progress+' / '+files.length
 }
 async function offline(){
   const root=show(T('Offline access','Offline-Zugriff'));
   const status=make('p','xp-download');status.setAttribute('role','status');
   const row=make('div','xp-row');
   root.append(make('p','',T('Save all five stations on this device, including four videos, subtitles and 3D models. About 31 MB. External links, publishing and cloud updates need a connection.','Alle fünf Stationen mit vier Videos, Untertiteln und 3D-Modellen auf diesem Gerät speichern. Etwa 31 MB. Externe Links, Veröffentlichungen und Cloud-Aktualisierungen benötigen Internet.')),status,row);
   if(!('serviceWorker' in navigator&&'caches' in window)){status.textContent=T('Use a browser with offline support over HTTPS.','Öffne die HTTPS-Seite in einem Browser mit Offline-Unterstützung.');return}
   if(downloading){progressNote();return}
   try{
     const ready=await caches.has(pack)&&await (await caches.open(pack)).match('saved.flag')&&(await navigator.serviceWorker.getRegistration('./'))?.active;
     status.textContent=ready?T('Ready offline in this browser.','In diesem Browser offline verfügbar.'):T('Connect to the internet to save a copy.','Zum Speichern wird eine Internetverbindung benötigt.');
     row.append(btn(ready?T('Update copy','Kopie aktualisieren'):T('Save offline','Offline speichern'),saveOffline,'offline','xp-btn xp-main'));
     if(ready)row.append(btn(T('Remove copy','Kopie entfernen'),async()=>{
       if(!confirm(T('Remove downloaded station files? Your badges and results will stay.','Gespeicherte Stationen entfernen? Abzeichen und Ergebnisse bleiben erhalten.')))return;
       await caches.delete(pack);const reg=await navigator.serviceWorker.getRegistration('./');
       if(reg?.active?.scriptURL===new URL('station-worker.js',location.href).href)await reg.unregister();
       offline()
     }))
   }catch{status.textContent=T('Browser storage is unavailable.','Der Browserspeicher ist nicht verfügbar.')}
 }
 async function saveOffline(){
   if(downloading)return;
   downloading=true;progress=0;progressNote();
   document.querySelector('.xp-download + .xp-row')?.replaceChildren();
   let success=false;
   try{
     const reg=await navigator.serviceWorker.register('./station-worker.js',{scope:'./'});
     await navigator.serviceWorker.ready;
     const cache=await caches.open(pack);
     const queue=files.slice();
     async function save(){
       while(queue.length){
         const file=queue.shift(),u=new URL(file,location.href);
         const response=await fetch(u,{cache:'reload',headers:{'X-Station-Download':'1'}});
         if(response.status!==200||response.redirected)throw Error(file);
         await cache.put(u,response);progress++;progressNote()
       }
     }
     await Promise.allSettled([save(),save(),save()]);
     if(progress!==files.length||!reg.active)throw Error();
     await cache.put('saved.flag',new Response('ok'));success=true;
   }catch{}finally{
     downloading=false;
     if(document.querySelector('.xp-download')){
       await offline();
       if(!success)document.querySelector('.xp-download').textContent=T('Download incomplete. Check your connection and free space, then retry.','Download unvollständig. Verbindung und Speicherplatz prüfen und erneut versuchen.')
     }
   }
 }
 function tools(id){
   const line=make('div','xp-tools');
   const pass=btn('',passport,'pass','xp-btn xp-main');pass.append(make('span','xp-pass-title'));
   line.append(pass,btn(T('3D anatomy','3D-Anatomie'),()=>models(id==='laparoscopy'?'stomach':id==='catheter'?'heart':id==='surgical-robotics'?'brain':'kidney'),'box'));
   if(!id)line.append(btn(T('Teacher dashboard','Lehrkräfte-Übersicht'),teacher,'team'));
   line.append(btn(T('Offline','Offline'),offline,'offline'));
   return line
 }
 function home(){
   const cards=document.getElementById('cards');
   if(!cards||cards.parentElement.querySelector('.xp-tools'))return;
   cards.before(tools());
   Array.from(cards.children).slice(0,5).forEach((el,i)=>{
     const tag=make('span','xp-card-badge');tag.dataset.xpCard=ids[i];el.querySelector('.card-copy')?.prepend(tag);
   });
   refresh()
 }
 function mount(panel,id){
   panel.querySelector('#copied').after(tools(id));
   anatomy(panel,id);
   const challenges=missions(id);panel.append(challenges);
   refresh();
   try{
     if(sessionStorage.getItem(prefix+'jump')===id){
       sessionStorage.removeItem(prefix+'jump');
       requestAnimationFrame(()=>challenges.scrollIntoView({behavior:'instant',block:'start'}));
     }
   }catch{}
 }
 window.addEventListener('storage',e=>{if(e.key===prefix+'passport'){refresh();document.querySelector('.xp-missions')?.redraw()}});
 window.addEventListener('pageshow',e=>{if(e.persisted){refresh();document.querySelector('.xp-missions')?.redraw()}});
 return {home,mount,recordQuiz,clear(){dialog?.close()}};
})();

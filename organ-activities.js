/* Bilingual anatomy explorer and touch/keyboard-friendly organ puzzle. */
const organActivityState={active:0,placed:new Set(),selected:null,hints:false,cursor:[300,350],message:null};
const organWords=(en,de)=>lang==='de'?de:en;
const abdomenOrgans=[
 {
  "id": "liver",
  "color": "#a54d45",
  "edge": "#7f3936",
  "highlight": "#f9d2b5",
  "en": "Liver",
  "de": "Leber",
  "pin": [
   39,
   34
  ],
  "at": [
   247,
   211
  ],
  "zone": [
   105,
   62
  ],
  "box": [
   152.8,
   209,
   272,
   168
  ],
  "path": "M157.6 356.2 C156 300.2 172 231.4 215.2 221.8 C239.2 215.4 276 212.2 295.2 218.6 C317.6 221.8 324 241 320.8 260.2 L314.4 313 Q312.8 327.4 296.8 329 L266.4 333.8 Q242.4 333.8 218.4 353 C200.8 365.8 167.2 377 157.6 362.6 Z M325.6 245.8 Q325.6 228.2 338.4 229.8 C370.4 229.8 399.2 239.4 418.4 250.6 Q410.4 274.6 380 292.2 L344.8 322.6 Q332 333.8 322.4 322.6 Z",
  "details": "",
  "fact": [
   "I process nutrients and make bile, which helps digest fats.",
   "Ich verarbeite Nährstoffe und bilde Galle. Sie hilft bei der Fettverdauung."
  ],
  "hint": [
   "Upper right of the body — on your left in this front view.",
   "Rechts oben im Körper – in dieser Vorderansicht links im Bild."
  ]
 },
 {
  "id": "stomach",
  "color": "#d87c91",
  "edge": "#ad5066",
  "highlight": "#ffe6cf",
  "en": "Stomach",
  "de": "Magen",
  "pin": [
   63,
   51
  ],
  "at": [
   361,
   244
  ],
  "zone": [
   63,
   75
  ],
  "box": [
   242.40000000000003,
   242.60000000000002,
   203.20000000000002,
   155.20000000000002
  ],
  "path": "M418.4 250.6 C440.8 271.4 442.4 319.4 428 345 C415.2 373.8 384.8 388.2 349.6 389.8 C319.2 391.4 298.4 381.8 285.6 361 Q276 343.4 271.2 369 Q269.6 378.6 260 375.4 Q244 372.2 248.8 359.4 Q252 341.8 263.2 335.4 Q272.8 330.6 296.8 330.6 Q330.4 341.8 348 321 C373.6 290.6 405.6 279.4 418.4 250.6 Z",
  "details": "",
  "fact": [
   "I mix food with digestive juices.",
   "Ich mische Nahrung mit Verdauungssäften."
  ],
  "hint": [
   "Upper left of the body, next to the liver.",
   "Links oben im Körper, neben der Leber."
  ]
 },
 {
  "id": "small",
  "color": "#d69b74",
  "edge": "#b66e56",
  "highlight": "#f7d8b6",
  "en": "Small intestine",
  "de": "Dünndarm",
  "pin": [
   50,
   72
  ],
  "at": [
   299,
   441
  ],
  "zone": [
   83,
   83
  ],
  "box": [
   184.8,
   380.20000000000005,
   244.8,
   206.4
  ],
  "path": "M202.4 386.6 Q239.2 413.8 295.2 423.4 Q357.6 434.6 407.2 399.4 L420 394.6 Q416.8 429.8 421.6 457 C418.4 492.2 384.8 514.6 368.8 540.2 L351.2 572.2 Q332 565.8 311.2 565.8 Q287.2 559.4 266.4 580.2 Q245.6 564.2 224.8 545 L215.2 525.8 C208.8 493.8 189.6 461.8 196 431.4 Z",
  "details": "",
  "detailWidth": 3,
  "fact": [
   "Most nutrients from your food pass into the body through me.",
   "Durch mich gelangen die meisten Nährstoffe aus dem Essen in den Körper."
  ],
  "hint": [
   "In the centre, inside the frame of the large intestine.",
   "In der Mitte, innerhalb des Rahmens aus Dickdarm."
  ]
 },
 {
  "id": "large",
  "color": "#c9825d",
  "edge": "#ac624d",
  "highlight": "#f2c9a5",
  "en": "Large intestine",
  "de": "Dickdarm",
  "pin": [
   30,
   65
  ],
  "at": [
   304,
   426
  ],
  "zone": [
   121,
   117
  ],
  "box": [
   141.60000000000002,
   329,
   328,
   265.6
  ],
  "path": "M181.6 359.4 C220 377 232.8 383.4 268 380.2 Q287.2 377 298.4 378.6 C327.2 396.2 373.6 393 404 373.8 Q424.8 356.2 431.2 335.4 Q450.4 332.2 458.4 345 C455.2 393 471.2 445.8 456.8 487.4 Q434.4 549.8 360.8 588.2 L349.6 573.8 Q364 553 370.4 535.4 C388 509.8 423.2 485.8 424.8 450.6 Q421.6 410.6 423.2 388.2 C392.8 420.2 348 434.6 301.6 428.2 Q239.2 428.2 197.6 397.8 C188 441 194.4 471.4 212 495.4 Q239.2 516.2 223.2 543.4 Q205.6 569 184.8 541.8 C159.2 514.6 144.8 495.4 148 455.4 L152.8 386.6 Q152.8 370.6 160.8 365.8 Q170.4 370.6 181.6 359.4 Z",
  "details": "",
  "detailWidth": 3,
  "fact": [
   "I absorb water and help form stool.",
   "Ich nehme Wasser auf und helfe, den Stuhl zu formen."
  ],
  "hint": [
   "Make a frame around the small intestine.",
   "Ich bilde einen Rahmen um den Dünndarm."
  ]
 },
 {
  "id": "gall",
  "color": "#5e9567",
  "edge": "#397550",
  "highlight": "#d6e8b1",
  "en": "Gallbladder",
  "de": "Gallenblase",
  "pin": [
   41,
   47
  ],
  "at": [
   255,
   270
  ],
  "zone": [
   32,
   38
  ],
  "box": [
   220,
   329,
   46.400000000000006,
   36.800000000000004
  ],
  "path": "M224.8 349.8 Q236 335.4 261.6 333.8 Q258.4 349.8 244 357.8 Q232.8 361 224.8 349.8 Z",
  "details": "",
  "fact": [
   "I store bile made by the liver and release it to help digest fats.",
   "Ich speichere Galle aus der Leber und gebe sie für die Fettverdauung ab."
  ],
  "hint": [
   "A small pouch tucked beneath the liver.",
   "Ein kleiner Beutel direkt unter der Leber."
  ]
 },
 {
  "id": "pancreas",
  "color": "#d4ad60",
  "edge": "#ad8544",
  "highlight": "#ffe6ae",
  "en": "Pancreas",
  "de": "Bauchspeicheldrüse",
  "pin": [
   53,
   46
  ],
  "at": [
   328,
   289
  ],
  "zone": [
   78,
   38
  ],
  "box": [
   255.2,
   293.8,
   177.60000000000002,
   92.80000000000001
  ],
  "path": "M263.2 359.4 Q258.4 343.4 272.8 337 Q285.6 330.6 303.2 337 Q338.4 340.2 380 314.6 L426.4 300.2 Q416.8 316.2 381.6 332.2 L319.2 356.2 Q298.4 364.2 290.4 373.8 Q269.6 386.6 263.2 359.4 Z",
  "details": "",
  "fact": [
   "I make digestive enzymes and hormones, including insulin. I sit behind the stomach.",
   "Ich bilde Verdauungsenzyme und Hormone, darunter Insulin. Ich liege hinter dem Magen."
  ],
  "hint": [
   "Across the upper abdomen, behind the stomach.",
   "Quer im Oberbauch, hinter dem Magen."
  ]
 },
 {
  "id": "spleen",
  "color": "#92659a",
  "edge": "#734a82",
  "highlight": "#dfb9dc",
  "en": "Spleen",
  "de": "Milz",
  "pin": [
   72,
   37
  ],
  "at": [
   431,
   228
  ],
  "zone": [
   33,
   51
  ],
  "box": [
   412,
   244.20000000000002,
   48,
   99.2
  ],
  "path": "M418.4 249 C448.8 255.4 456.8 295.4 453.6 337 Q442.4 332.2 429.6 335.4 C440.8 301.8 436 276.2 418.4 249 Z",
  "details": "",
  "fact": [
   "I help defend against germs and filter old blood cells. I am not a digestive organ.",
   "Ich helfe bei der Abwehr von Keimen und filtere alte Blutzellen. Ich bin kein Verdauungsorgan."
  ],
  "hint": [
   "Upper left of the body, beside and behind the stomach.",
   "Links oben im Körper, neben und hinter dem Magen."
  ]
 }
];
function organShape(o,extra=''){
 if(o.id!=='pancreas')return `<image href="assets/abdomen-tiesworks-unlabelled.webp" x="-20" y="65" width="640" height="597.6" preserveAspectRatio="none" style="clip-path:path('${o.path}')"/>`;
 const base=o.stroke?`<path d="${o.path}" fill="none" stroke="${o.color}" stroke-width="${o.width||23}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`:`<path d="${o.path}" fill="${o.color}" stroke="${o.edge||o.color}" stroke-width="2" stroke-linejoin="round" ${extra}/>`;
 const shine=o.details?`<path d="${o.details}" fill="none" stroke="${o.highlight||'#fff'}" stroke-width="${o.detailWidth||3}" stroke-linecap="round" stroke-linejoin="round" opacity=".53" ${extra}/>`:'';
 return `<g>${base}${shine}</g>`;
}
function organIcon(o){return `<svg viewBox="${o.box.join(' ')}" aria-hidden="true">${organShape(o)}</svg>`}
function organHintShape(o){return `<path d="${o.path}" fill="none" stroke="${o.color}" stroke-width="${o.stroke?(o.width||23):3}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 8" opacity=".28"/>`}
function organExplorerHTML(){const de=lang==='de';return `<section class="organ-explorer" aria-labelledby="abdomen-anatomy-title"><div class="organ-intro"><div class="eyebrow">${organWords('EXPLORE THE ANATOMY','ANATOMIE ENTDECKEN')}</div><h2 id="abdomen-anatomy-title">${organWords('What is inside our abdomen?','Was befindet sich in unserem Bauch?')}</h2><p>${organWords('Seven organs. Seven different jobs. Hover over a number, tap it or use the matching organ buttons to explore.','Sieben Organe. Sieben verschiedene Aufgaben. Fahre über eine Zahl, tippe sie an oder wähle einen passenden Organknopf.')}</p></div><div class="organ-explorer-grid"><figure><div class="organ-photo"><img src="assets/abdomen-tiesworks-unlabelled.webp" width="1298" height="1212" alt="${organWords('Textbook illustration of the abdominal organs, viewed from the front.','Lehrbuchzeichnung der Bauchorgane von vorn.')}">${abdomenOrgans.map((o,i)=>`<button type="button" class="organ-pin${o.id==='pancreas'?' organ-pin-hidden':''}" data-organ="${i}" style="left:${o.pin[0]}%;top:${o.pin[1]}%;--organ-color:${o.color}" aria-label="${i+1}: ${de?o.de:o.en}${o.id==='pancreas'?organWords(' — behind the stomach; not visible',' – hinter dem Magen; nicht sichtbar'):''}" aria-pressed="${i===organActivityState.active}">${i+1}</button>`).join('')}</div><figcaption>${organWords('Front view: the person’s right is on your left. Dashed marker 6 indicates the approximate position of the pancreas behind the stomach; it is not visible in this view.','Vorderansicht: Die rechte Körperseite ist links im Bild. Die gestrichelte Markierung 6 zeigt die ungefähre Lage der Bauchspeicheldrüse hinter dem Magen; sie ist in dieser Ansicht nicht sichtbar.')}<span class="organ-image-credit">${organWords('Illustration','Zeichnung')}: <a href="https://commons.wikimedia.org/wiki/File:Anatomy_Abdomen_Tiesworks.jpg" target="_blank" rel="noopener noreferrer">Ties van Brussel / Tiesworks · Wikimedia Commons</a> · ${organWords('Public domain','Gemeinfrei')}. ${organWords('Adapted: labels and leader lines removed; interactive markers added.','Bearbeitet: Beschriftungen und Hinweislinien entfernt; interaktive Markierungen ergänzt.')}</span></figcaption></figure><div class="organ-learning"><div class="organ-list" aria-label="${organWords('Choose an organ','Organ auswählen')}">${abdomenOrgans.map((o,i)=>`<button type="button" data-organ="${i}" style="--organ-color:${o.color}" aria-pressed="${i===organActivityState.active}"><span>${i+1}</span>${de?o.de:o.en}</button>`).join('')}</div><div id="organ-fact" role="status" aria-live="polite"></div><div class="organ-learning-note">${organWords('The abdomen protects many important organs. A laparoscopic camera lets the surgical team see inside through a small opening.','Der Bauch schützt viele wichtige Organe. Eine laparoskopische Kamera zeigt dem Operationsteam das Innere durch einen kleinen Zugang.')}</div></div></div></section>`}
function organGameHTML(){return `<section class="organ-game" id="organ-game" aria-labelledby="organ-game-title"><div class="organ-game-top"><div><div class="eyebrow">${organWords('YOUR ANATOMY MISSION','DEINE ANATOMIE-MISSION')}</div><h2 id="organ-game-title">${organWords('Build a belly!','Baue einen Bauch!')}</h2><p>${organWords('Drag each organ to its anatomical position, or select it and tap the spot. Body right is on your left. Take your time!','Ziehe jedes Organ an seine anatomisch richtige Stelle – oder wähle es aus und tippe auf den Platz. Körperrechts ist links im Bild.')}</p></div><span class="organ-score" id="organ-score"></span></div><div class="organ-game-layout"><div class="organ-tray" id="organ-tray"></div><div class="organ-board-wrap"><div class="organ-orientation"><span>${organWords('Body: right','Körper: rechts')}</span><span>${organWords('Body: left','Körper: links')}</span></div><svg id="organ-board" viewBox="0 0 600 680" tabindex="0" role="group" aria-label="${organWords('Organ placement board. Select an organ, use arrow keys to move the crosshair and press Enter to place it.','Organ-Spielfeld. Wähle ein Organ, bewege das Fadenkreuz mit den Pfeiltasten und drücke Enter zum Platzieren.')}"><defs><linearGradient id="belly-skin" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f9eadc"/><stop offset="1" stop-color="#ecd5c0"/></linearGradient><radialGradient id="organ-cavity" cx=".5" cy=".47" r=".7"><stop stop-color="#fff8ed"/><stop offset="1" stop-color="#e9ccb0"/></radialGradient></defs><path d="M167 113 Q300 81 432 113 C467 122 468 160 467 194 C465 235 463 261 472 308 C483 394 477 505 467 547 C458 587 435 618 413 637 Q300 660 187 637 C165 618 142 587 133 547 C123 505 117 394 128 308 C137 261 135 235 133 194 C132 160 133 122 167 113 Z" fill="url(#belly-skin)" stroke="#c79f81" stroke-width="3"/><path d="M167 153 Q300 123 432 153 Q442 185 439 232 Q447 323 447 491 Q449 564 404 610 Q300 628 196 610 Q151 564 153 491 Q153 323 161 232 Q158 185 167 153 Z" fill="url(#organ-cavity)" stroke="#d9b69c" stroke-width="2" stroke-dasharray="4 6"/><g fill="none" stroke="#d4b094" stroke-width="2" opacity=".65"><path d="M172 165 Q197 189 216 194 M428 165 Q403 189 384 194"/><path d="M173 167 Q300 137 427 167"/><path d="M302 555 Q301 573 302 585"/></g><g id="organ-slots"></g><g id="organ-placed"></g><g id="organ-crosshair" pointer-events="none"></g></svg><p class="organ-board-note">${organWords('Simplified front view. The pancreas lies behind the stomach and is partly covered when both are placed.','Vereinfachte Vorderansicht. Die Bauchspeicheldrüse liegt hinter dem Magen und ist teilweise verdeckt, wenn beide platziert sind.')}</p></div></div><div id="organ-feedback" class="organ-feedback" role="status" aria-live="polite"></div><div class="organ-game-actions"><button type="button" id="organ-hint" class="btn light"></button><button type="button" id="organ-reset" class="share">${organWords('Start again','Neu starten')}</button><span>${organWords('Keyboard: select an organ → arrows → Enter. Escape cancels.','Tastatur: Organ wählen → Pfeiltasten → Enter. Escape bricht ab.')}</span></div></section>`}
function mountOrganActivities(){if(location.hash!=='#station/laparoscopy')return;const panel=document.getElementById('detail');const explorer=panel.querySelector('.organ-explorer');if(!explorer)return;
 const show=i=>{organActivityState.active=i;const o=abdomenOrgans[i];explorer.querySelectorAll('[data-organ]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.organ===i)));explorer.querySelector('#organ-fact').innerHTML=`<div class="organ-fact-card" style="--organ-color:${o.color}"><span class="organ-fact-number">${i+1}</span><h3>${organWords(o.en,o.de)}</h3><p>${organWords(...o.fact)}</p><p class="organ-location">${organWords(...o.hint)}${o.id==='pancreas'?organWords(' The dashed marker shows its approximate location, not a visible organ surface.',' Die gestrichelte Markierung zeigt die ungefähre Lage, keine sichtbare Organoberfläche.'):''}</p></div>`};
 explorer.querySelectorAll('[data-organ]').forEach(b=>{b.onclick=()=>show(+b.dataset.organ);b.onpointerenter=e=>{if(e.pointerType==='mouse')show(+b.dataset.organ)};b.onfocus=()=>show(+b.dataset.organ)});show(organActivityState.active);
 if(!panel.querySelector('#organ-game'))panel.insertAdjacentHTML('beforeend',organGameHTML());const root=panel.querySelector('#organ-game'),board=root.querySelector('#organ-board'),state=organActivityState;
 const setMessage=(kind,i)=>{state.message={kind,i};};
 const draw=()=>{root.querySelector('#organ-score').textContent=`★ ${state.placed.size} / 7`;root.querySelector('#organ-tray').innerHTML=abdomenOrgans.map((o,i)=>`<button type="button" class="organ-piece ${state.placed.has(i)?'is-placed':''}" data-piece="${i}" aria-pressed="${state.selected===i}" aria-disabled="${state.placed.has(i)}" style="--organ-color:${o.color}">${organIcon(o)}<span><b>${i+1}. ${organWords(o.en,o.de)}</b><small>${state.placed.has(i)?organWords('Placed ✓','Platziert ✓'):organWords('Drag or select','Ziehen oder auswählen')}</small></span></button>`).join('');
 board.querySelector('#organ-placed').innerHTML=[6,5,2,3,1,4,0].filter(i=>state.placed.has(i)).map(i=>organShape(abdomenOrgans[i])).join('');board.querySelector('#organ-slots').innerHTML=state.hints?abdomenOrgans.filter((_,i)=>!state.placed.has(i)).map(organHintShape).join(''):'';
 const selected=state.selected===null?null:abdomenOrgans[state.selected];board.querySelector('#organ-crosshair').innerHTML=selected?`<circle cx="${state.cursor[0]}" cy="${state.cursor[1]}" r="22" fill="none" stroke="${selected.color}" stroke-width="3"/><path d="M${state.cursor[0]-30} ${state.cursor[1]}h60M${state.cursor[0]} ${state.cursor[1]-30}v60" stroke="${selected.color}" stroke-width="2"/>`:'';
 root.querySelector('#organ-hint').textContent=state.hints?organWords('Hide outlines','Umrisse ausblenden'):organWords('Show a hint','Hinweis zeigen');root.querySelector('#organ-hint').setAttribute('aria-pressed',String(state.hints));let message=organWords('Choose an organ to begin.','Wähle ein Organ zum Starten.');
 if(state.placed.size===7)message=organWords('Wonderful! All seven organs are home. You are an anatomy explorer!','Wunderbar! Alle sieben Organe sind an ihrem Platz. Du bist ein Anatomie-Profi!');else if(state.message){const {kind,i}=state.message,o=abdomenOrgans[i];message=kind==='right'?`${organWords('Correct!','Richtig!')} ${organWords(o.en,o.de)}: ${organWords(...o.fact)}`:kind==='miss'?`${organWords('Almost! Try again. Hint:','Fast! Versuche es noch einmal. Tipp:')} ${organWords(...o.hint)}`:`${organWords(o.en,o.de)} — ${organWords(...o.hint)}`;}root.querySelector('#organ-feedback').textContent=message;root.classList.toggle('organ-complete',state.placed.size===7);
 root.querySelectorAll('[data-piece]').forEach(b=>{b.onclick=()=>{const i=+b.dataset.piece;if(state.placed.has(i))return;state.selected=i;setMessage('select',i);draw();root.querySelector(`[data-piece="${i}"]`).focus({preventScroll:true})};b.onpointerdown=e=>startDrag(e,b)});
 };
 const point=e=>{const r=board.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*680/r.height]};
 const hitContext=document.createElement('canvas').getContext('2d');
 const outlines=new Map(abdomenOrgans.map(o=>[o,new Path2D(o.path)]));
 const dropMatches=(o,x,y)=>{
  const path=outlines.get(o);
  hitContext.lineJoin='round';
  hitContext.lineCap='round';
  hitContext.lineWidth=(o.stroke?o.width:0)+12;
  return (!o.stroke && hitContext.isPointInPath(path,x,y)) || hitContext.isPointInStroke(path,x,y);
 };
 const place=(x,y)=>{if(state.selected===null)return;const i=state.selected,o=abdomenOrgans[i];if(dropMatches(o,x,y)){state.placed.add(i);state.selected=null;setMessage('right',i)}else setMessage('miss',i);draw()};
 function startDrag(e,b){if(e.button!==0||state.placed.has(+b.dataset.piece))return;const i=+b.dataset.piece,start=[e.clientX,e.clientY];let ghost=null,moved=false;const move=ev=>{if(!moved&&Math.hypot(ev.clientX-start[0],ev.clientY-start[1])<8)return;moved=true;ev.preventDefault();if(!ghost){state.selected=i;ghost=document.createElement('div');ghost.className='organ-drag-ghost';ghost.innerHTML=organIcon(abdomenOrgans[i]);document.body.append(ghost)}ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px'};const finish=ev=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',finish);document.removeEventListener('pointercancel',cancel);if(ghost)ghost.remove();if(moved){ev.preventDefault();b.onclick=null;const [x,y]=point(ev);place(x,y)}};const cancel=()=>{if(ghost)ghost.remove();document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',finish);document.removeEventListener('pointercancel',cancel)};document.addEventListener('pointermove',move,{passive:false});document.addEventListener('pointerup',finish,{once:true});document.addEventListener('pointercancel',cancel,{once:true});}
 board.onclick=e=>{const [x,y]=point(e);state.cursor=[x,y];place(x,y)};board.onkeydown=e=>{const moves={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]};if(moves[e.key]){e.preventDefault();state.cursor=[Math.max(110,Math.min(490,state.cursor[0]+moves[e.key][0])),Math.max(140,Math.min(590,state.cursor[1]+moves[e.key][1]))];draw()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();place(...state.cursor)}else if(e.key==='Escape'){state.selected=null;draw()}};
 root.querySelector('#organ-hint').onclick=()=>{state.hints=!state.hints;draw()};root.querySelector('#organ-reset').onclick=()=>{state.placed.clear();state.selected=null;state.hints=false;state.message=null;state.cursor=[300,350];draw()};draw();
}

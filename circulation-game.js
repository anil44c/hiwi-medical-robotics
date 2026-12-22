/* Organ matching for the catheter station. The seven rows share one flow diagram. */
(() => {
  const organs = [
    {
      name: ['Brain', 'Gehirn'],
      hint: ['Look for the folded surface inside the skull.', 'Suche die gefaltete Oberfläche im Schädel.'],
      fact: ['Blood supplies the brain with oxygen and glucose.', 'Das Blut versorgt das Gehirn mit Sauerstoff und Glukose.'],
      art: `<path fill="#d18d79" stroke="#98554a" d="M37 34q12-1 16 6l-12 2-7 12h-7l4-16z"/>
        <path fill="#d79483" stroke="#98554a" d="M36 35c14-6 28-4 26 5-2 8-20 8-26-5z"/>
        <path fill="#f3b7a4" stroke="#a65c54" d="M13 39C2 39-2 29 5 22q0-9 10-10 4-8 14-6 8-6 16 0 10-1 15 7 11 2 11 12c7 12-6 17-15 13-7-4-10-2-15 1-8 6-16 5-21-1z"/>
        <path fill="none" stroke="#c4796e" d="M15 12q-1 9 10 8t7 10M29 6q6 4 2 9M45 6q-8 4-5 14t-6 9M60 13q-9-3-10 5t-10 6M71 25q-8-7-14-2t-1 8M18 38q-6-4-2-9t-6-5M24 37q1-6 6-5M45 36q-5-5 1-9M62 30q4-4 6 1M45 40l9 2"/>
        <path stroke="#ffe0cf" fill="none" d="M7 28q2-9 10-8M20 13q4-5 8-3M44 11q6-4 11 1"/>`
    },
    {
      name: ['Lungs', 'Lunge'],
      hint: ['Find the pair on either side of the heart that fills with air.', 'Finde das Organpaar neben dem Herzen, das sich mit Luft füllt.'],
      fact: ['Blood picks up oxygen in the lungs and returns to the left side of the heart.', 'In der Lunge nimmt das Blut Sauerstoff auf und fließt zur linken Herzhälfte.'],
      art: `<path fill="#c6dddd" stroke="#648f93" d="M34 1h7v16l14 11-5 5-13-10-12 10-5-5 14-11z"/>
        <path fill="#ed9594" stroke="#af515a" d="M26 7C15 6 5 28 4 43q-1 14 11 9l13-5q6-3 5-12l-2-20q-1-8-5-8zM50 7c10 2 20 24 21 37q1 12-11 8L47 47q-5-3-4-9c8-4 7-11 1-13l1-11q0-7 5-7z"/>
        <path fill="none" stroke="#c3686b" d="M6 38q17-1 26-10M21 36l10 7M46 41q9-2 19-16"/>
        <path fill="none" stroke="#ffd1c2" stroke-width="3" d="M11 33Q17 15 24 13M51 13q8 6 10 13"/>
        <path stroke="#789b9e" d="M34 6h7M34 11h7M34 16h7"/>`
    },
    {
      name: ['Heart', 'Herz'],
      hint: ['Find the muscle that pumps blood through both circuits.', 'Finde den Muskel, der das Blut durch beide Kreisläufe pumpt.'],
      fact: ['The right side pumps blood to the lungs. The left side pumps it to the body.', 'Die rechte Herzhälfte pumpt Blut zur Lunge, die linke in den Körper.'],
      art: `<g transform="translate(6 0)">
        <path fill="none" stroke="#b53f45" stroke-width="5" d="M29 13L27 4M36 12V3M42 13l3-8"/>
        <path fill="none" stroke="#b7404a" stroke-width="10" d="M27 29C23 6 51 3 47 27"/>
        <path fill="none" stroke="#5183ad" stroke-width="8" d="M14 9l3 22M29 30Q32 17 51 17"/>
        <path fill="#dc6060" stroke="#983f4c" d="M12 27Q10 19 21 18c6 0 6 8 12 6 14-7 24 7 21 25-2 8-14 6-23 2C19 46 12 38 12 27Z"/>
        <path fill="#a66479" stroke="#864861" d="M20 18Q6 13 8 31q2 8 10 8l8-15z"/>
        <path fill="none" stroke="#a53942" d="M44 24q-15 5-16 21M34 31q7 6 7 16M30 38l-8-3"/>
        <path fill="none" stroke="#ffafa0" stroke-width="3" d="M46 29q5 5 4 15M21 28l-2 5"/></g>`
    },
    {
      name: ['Liver', 'Leber'],
      hint: ['It receives nutrient-rich blood from the intestines.', 'Dieses Organ erhält nährstoffreiches Blut aus dem Darm.'],
      fact: ['The liver receives blood from the portal vein and the hepatic artery.', 'Die Leber erhält Blut über die Pfortader und die Leberarterie.'],
      art: `<path fill="#88a557" stroke="#536f41" d="M24 35q-12 16-2 16t8-21z"/>
        <path fill="#b45348" stroke="#853a37" d="M5 24C9 10 27 5 41 10c10 3 21 1 30 6-1 10-11 15-24 17-8 1-11 6-20 5C16 39 5 55 4 43q-2-11 1-19Z"/>
        <path fill="#99443d" stroke="#853a37" d="M44 11q3 10-3 23c10-4 24 0 30-18-8-4-16-3-27-5Z"/>
        <path fill="none" stroke="#e9967d" stroke-width="3" d="M10 28q5-14 26-13M51 17l11 1"/>`
    },
    {
      name: ['Stomach', 'Magen'],
      hint: ['This curved pouch mixes food with digestive juices.', 'Dieser gebogene Beutel vermischt Nahrung mit Verdauungssäften.'],
      fact: ['Blood from the stomach drains into the portal system on its way to the liver.', 'Blut aus dem Magen gelangt über das Pfortadersystem zur Leber.'],
      art: `<path fill="#e98791" stroke="#a84a5c" d="M31 3h7v13c8-11 24-7 27 9 3 21-16 33-32 26Q15 41 13 51l-7-3q3-14 16-10c11 4 21-6 13-12q-5-4-4-13Z"/>
        <path fill="none" stroke="#ffd3be" stroke-width="3" d="M50 16q15 9 5 24M35 46q6 3 12 0"/>`
    },
    {
      name: ['Intestines', 'Darm'],
      hint: ['Look for a long, coiled tube where nutrients are absorbed.', 'Suche den langen, gewundenen Schlauch, der Nährstoffe aufnimmt.'],
      fact: ['Many absorbed nutrients reach the liver in blood from the intestines.', 'Viele aufgenommene Nährstoffe gelangen mit dem Blut vom Darm zur Leber.'],
      art: `<g fill="none"><path stroke="#de956d" stroke-width="6" d="M23 15C8 32 54 14 54 23S20 22 20 30s34 0 34 8-31 0-40 4"/>
        <path stroke="#ab5849" stroke-width="11" d="M11 42Q5 3 16 9q20 6 42 0 9-4 6 17t-15 19q-13-2-11 7"/>
        <path stroke="#efac7b" stroke-width="8" d="M11 42Q5 3 16 9q20 6 42 0 9-4 6 17t-15 19q-13-2-11 7"/>
        <path stroke="#c17857" d="M6 21l7-1M6 32l7-1M23 8l-1 7M35 9v7M47 8l1 7M61 18l7 1M59 29l8 2M54 39l4 7"/></g>`
    },
    {
      name: ['Kidneys', 'Nieren'],
      hint: ['These two bean-shaped organs filter blood and produce urine.', 'Diese beiden bohnenförmigen Organe filtern Blut und bilden Urin.'],
      fact: ['Blood reaches the kidneys through the renal arteries and leaves through the renal veins.', 'Blut gelangt über die Nierenarterien zu den Nieren und fließt über die Nierenvenen ab.'],
      art: `<g fill="none" stroke-width="3"><path stroke="#c59a63" d="M21 28q12 1 10 26M55 24q-12 2-10 30"/>
        <path stroke="#cc4448" d="M20 26L39 21 55 22"/><path stroke="#3b81ae" d="M20 30L39 26 55 27"/></g>
        <path fill="#bf605b" stroke="#8e4448" d="M27 13c-10-8-23 3-21 19 2 17 15 22 21 12 5-9-8-10-4-17 1-3 11-7 4-14ZM49 9c10-8 23 3 21 19-2 17-15 22-21 12-5-9 8-10 4-17-1-3-11-7-4-14Z"/>
        <path fill="none" stroke="#f4a58c" stroke-width="3" d="M12 31q-1-13 9-15M56 12q10 3 9 15"/>`
    }
  ];

  // Red and blue encode oxygenation, including the reversed pulmonary circuit.
  // The stomach and intestinal return join the liver before the systemic veins.
  function diagram() {
    const branch = (color, lines, arrows) => `
      <g fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="${lines}"/></g>
      <g fill="${color}">${arrows.map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M7 0L-6-6V6Z"/>`).join('')}</g>`;
    return `<svg viewBox="0 0 210 490" aria-hidden="true">
      ${branch('#347eb5','M77 35H25Q13 35 13 47V443Q13 455 25 455H74 M13 185H88 M81 245H13 M96 163H57Q45 163 45 151V117Q45 105 57 105H81 M81 385H56Q45 385 45 374V271Q45 259 57 259H85 M108 315H45',
        [[41,35,180],[13,123,90],[52,185,0],[61,105,0],[45,141,-90],[40,245,180],[13,352,-90],[61,259,0],[60,315,180],[45,288,-90],[60,385,180],[41,455,180]])}
      ${branch('#d24d51','M133 35H185Q197 35 197 47V443Q197 455 185 455H136 M118 185H197 M130 105H153Q165 105 165 117V151Q165 163 153 163H118 M197 245H126 M197 315H131 M197 385H129',
        [[158,35,180],[197,123,-90],[158,185,0],[144,163,180],[165,127,90],[157,245,180],[157,315,180],[157,385,180],[197,352,90],[157,455,180]])}
      ${organs.map((o,i)=>`<g transform="translate(67 ${i*70+7})" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${o.art}</g>`).join('')}
    </svg>`;
  }

  const symbols={
    grip:'<g fill="currentColor" stroke="none">'+[5,12,19].map(y=>`<circle cx="8" cy="${y}" r="2"/><circle cx="16" cy="${y}" r="2"/>`).join('')+'</g>',
    hint:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0114 0c0 5-4 5-4 9zM10 21h4"/>',
    reset:'<path d="M4 10a8 8 0 118 10 8 8 0 01-7-4M4 4v6h6"/>',
    check:'<path d="M5 12l5 5L20 6"/>',
    pulse:'<path d="M1 12h6l3-9 4 18 3-9h6"/>'
  };
  const icon = key => `<svg class="cg-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${symbols[key]}</svg>`;
  function shuffle() {
    const a=organs.map((_,i)=>i);
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  // Keep the round when the station is re-rendered after a language change.
  const round = {order:shuffle(), solved:new Set(), choice:null, target:null, note:null};
  class CirculationGame extends HTMLElement {
    connectedCallback() {
      const de=this.lang==='de', language=de?1:0;
      const t=(en,ger)=>de?ger:en;
      const name=i=>organs[i].name[language];
      const rowName=i=>'Organ'+' '+(i+1);
      const button=(i)=>`<button type="button" class="cg-name" data-name="${i}">${icon('grip')}<span>${name(i)}</span></button>`;
      this.innerHTML=`
        <section class="cg" aria-labelledby="cg-title">
          <div class="cg-top">
            <div>
              <div class="eyebrow">${icon('pulse')} ${t('Circulation challenge','Kreislaufspiel')}</div>
              <h2 id="cg-title">${t('Match the organs','Ordne die Organe zu')}</h2>
            </div>
            <div class="cg-score"><strong></strong><div aria-hidden="true">${'<i></i>'.repeat(organs.length)}</div></div>
          </div>
          <p class="cg-intro">${t('Drag each name to its organ, or tap a name and then the matching picture.','Ziehe jeden Namen zum passenden Organ oder tippe erst auf den Namen und dann auf das Bild.')}</p>
          <button class="cg-reference" aria-expanded="false" aria-controls="cg-body" type="button">${t('Body view','Körperansicht')}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
          <div class="cg-layout">
            <figure id="cg-body" class="cg-body">
              <img src="assets/vascular-textbook.webp" loading="lazy" width="1024" height="1536" alt="${t('Front view of the heart and major blood vessels','Herz und große Blutgefäße in der Vorderansicht')}">
            </figure>
            <div class="cg-map">
              <div class="cg-diagram">${diagram()}</div>
              <div class="cg-rows">${organs.map((o,i)=>`<button class="cg-row" type="button" data-row="${i}"><span class="cg-slot"></span></button>`).join('')}</div>
            </div>
            <div class="cg-tools">
              <div class="cg-heading"><h3>${t('Organ names','Organnamen')}</h3>
                <button type="button" class="cg-reset">${icon('reset')}${t('Restart','Neustart')}</button>
              </div>
              <div class="cg-bank">${round.order.map(button).join('')}</div>
              <div class="cg-coach"><div role="status" aria-live="polite" aria-atomic="true"></div>
                <button type="button" class="cg-help">${icon('hint')}${t('Get a hint','Tipp anzeigen')}</button>
              </div>
            </div>
          </div>
          <div class="cg-key">
            <span>${t('Oxygen-rich','Sauerstoffreich')}</span><span>${t('Oxygen-poor','Sauerstoffarm')}</span>
            <small>${t('Arrows show blood flow. The diagram is simplified. Blood is always red.','Die Pfeile zeigen die Flussrichtung. Das Schema ist vereinfacht. Blut ist immer rot.')}</small>
          </div>
        </section>`;
      const $=sel=>this.querySelector(sel);
      $('.cg-reference').onclick=e=>{
        const open=$('.cg-body').classList.toggle('revealed');
        e.currentTarget.setAttribute('aria-expanded',String(open));
      };
      const rows=Array.from(this.querySelectorAll('.cg-row'));
      const bank=$('.cg-bank'),help=$('.cg-help'),status=$('[role=status]');
      const {solved}=round;
      const firstFree=()=>organs.findIndex((_,i)=>!solved.has(i));
      const focus=el=>el?.focus({preventScroll:true});
      const draw=()=>{
        const {choice,target,note}=round;
        const done=solved.size===organs.length;
        $('.cg-score strong').textContent=solved.size+' / '+organs.length+' '+t('matched','zugeordnet');
        this.querySelectorAll('.cg-score i').forEach((el,i)=>el.classList.toggle('filled',i<solved.size));
        this.querySelectorAll('.cg-name').forEach(el=>{
          const i=+el.dataset.name;
          el.disabled=solved.has(i);
          el.setAttribute('aria-pressed',String(choice===i));
          if(el.disabled&&!el.classList.contains('matched')) {
            el.classList.add('matched');
            el.querySelector('svg').outerHTML=icon('check');
          }
        });
        rows.forEach((el,i)=>{
          el.disabled=solved.has(i);
          el.setAttribute('aria-pressed',String(target===i));
          el.setAttribute('aria-label',rowName(i)+', '+(el.disabled?name(i):organs[i].hint[language]));
          el.classList.toggle('miss',note?.type==='miss' && note.i===i);
          el.firstElementChild.innerHTML=el.disabled?icon('check')+name(i):`<b>${i+1}</b><span></span>`;
        });
        let title=t('Follow the arrows','Folge den Pfeilen');
        let info=t('The heart pumps blood through the lungs and the rest of the body.','Das Herz pumpt Blut durch die Lunge und den restlichen Körper.');
        if(done){
          title=t('All seven matched!','Alle sieben richtig!');
          info=t('Trace the loop from the heart to the lungs and back. Then follow the blood to the body.','Folge den Pfeilen vom Herzen zur Lunge und zurück. Verfolge dann den Weg in den Körper.');
        } else if(note?.type==='correct'){
          title=t('Correct! ','Richtig! ')+name(note.i);
          info=organs[note.i].fact[language];
        } else if(note?.type==='hint'){
          title=rowName(note.i);
          info=organs[note.i].hint[language];
        } else if(note?.type==='miss'){
          title=t('Try again','Versuche es noch einmal');
          info=rowName(note.i)+' · '+organs[note.i].hint[language];
        } else if(choice!==null){
          title=name(choice);
          info=t('Select the matching picture or numbered space.','Wähle das passende Bild oder das Feld mit der Nummer.');
        } else if(target!==null){
          title=rowName(target);
          info=t('Which name goes here?','Welcher Name passt hierher?');
        }
        status.innerHTML=`<strong>${title}</strong><p>${info}</p>`;
        status.parentElement.classList.toggle('success',done||note?.type==='correct');
        status.parentElement.classList.toggle('retry',note?.type==='miss');
        help.hidden=done;
      };
      const match=(i,j,keyboard)=>{
        if(solved.has(i)||solved.has(j))return;
        if(i===j){
          solved.add(i);
          round.choice=round.target=null;
          round.note={type:'correct',i};
        }else{
          round.note={type:'miss',i:j};
        }
        draw();
        if(keyboard)focus(round.choice!==null?rows[j]:$('.cg-name:enabled')||$('.cg-reset'));
      };
      const select=(isName,i,keyboard)=>{
        if(solved.has(i))return;
        const key=isName?'choice':'target';
        const other=round[isName?'target':'choice'];
        if(other!==null && !(isName && round.choice!==null)){
          match(isName?i:other,isName?other:i,keyboard);
          return;
        }
        if(isName)round.target=null;
        round.note=null;
        round[key]=round[key]===i?null:i;
        draw();
        if(keyboard && round[key]!==null)focus(isName?rows[firstFree()]:$('.cg-name:enabled'));
      };
      rows.forEach((el,i)=>el.onclick=e=>select(false,i,e.detail===0));
      bank.onclick=e=>{
        const el=e.target.closest('[data-name]');
        if(el)select(true,+el.dataset.name,e.detail===0);
      };
      this.onkeydown=e=>{
        if(e.key==='Escape'){
          round.choice=round.target=round.note=null;
          draw();
        }
      };
      help.onclick=()=>{
        const i=round.target??round.choice??firstFree();
        if(i<0)return;
        round.note={type:'hint',i};
        round.target=i;
        draw();
      };
      $('.cg-reset').onclick=()=>{
        solved.clear();
        round.choice=round.target=round.note=null;
        round.order=shuffle();
        bank.innerHTML=round.order.map(button).join('');
        draw();
      };
      this.bindDrag(bank,rows,match,draw);
      draw();
    }
    bindDrag(bank,rows,match,draw) {
      let drag=null, suppressClick=false;
      bank.addEventListener('click',e=>{
        if(suppressClick&&e.detail){e.stopImmediatePropagation();e.preventDefault();}
        suppressClick=false;
      },true);
      bank.onpointerdown=e=>{
        const el=e.target.closest('.cg-name:enabled');
        if(!el||!e.isPrimary||e.button!==0)return;
        suppressClick=false;
        drag={id:e.pointerId,x:e.clientX,y:e.clientY,el};
        el.setPointerCapture(e.pointerId);
      };
      const over=e=>rows.find(el=>{
        const r=el.getBoundingClientRect();
        return !el.disabled && e.clientX>=r.left && e.clientX<=r.right && e.clientY>=r.top && e.clientY<r.bottom;
      });
      bank.onpointermove=e=>{
        if(drag?.id!==e.pointerId)return;
        if(!drag.ghost){
          if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
          round.target=round.note=null;
          round.choice=+drag.el.dataset.name;
          draw();
          const ghost=document.createElement('span');
          ghost.className='cg-ghost';
          ghost.setAttribute('aria-hidden','true');
          ghost.textContent=drag.el.textContent;
          this.append(ghost);
          drag.ghost=ghost;
        }
        drag.ghost.style.left=e.clientX+'px';
        drag.ghost.style.top=e.clientY+'px';
        const hovered=over(e);
        rows.forEach(el=>el.classList.toggle('over',el===hovered));
      };
      bank.onpointerup=bank.onpointercancel=bank.onlostpointercapture=e=>{
        if(drag?.id!==e.pointerId)return;
        if(drag.ghost){
          suppressClick=true;
          drag.ghost.remove();
          rows.forEach(el=>el.classList.remove('over'));
          const dest=e.type==='pointerup'&&over(e);
          if(dest)match(+drag.el.dataset.name,+dest.dataset.row,false);
        }
        drag=null;
      };
    }
  }
  customElements.define('circulation-game',CirculationGame);
})();

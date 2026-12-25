/* Shared English/German study tools for the station pages. */
window.Study = (() => {
  const T = (en, de) => document.documentElement.lang === 'de' ? de : en;
  const make = (tag, cls, label) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (label) node.textContent = label;
    if (tag === 'button') node.type = 'button';
    return node;
  };
  const icons = {
    zoom:'M14 14l6 6M16 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M9 6v6M6 9h6',
    back:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7', play:'M7 4v16l13-8Z',pause:'M8 5v14M16 5v14',
    replay:'M4 10a8 8 0 1 1 1 7M4 4v6h6', close:'M6 6l12 12M18 6L6 18',
    less:'M5 12h14',more:'M5 12h14M12 5v14', book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
  };
  const icon = key => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
  function label(button, key, title, visible) {
    button.title = title;
    button.setAttribute('aria-label',title);
    button.innerHTML = icon(key);
    if (visible) button.append(title);
  }
  function button(key,title,action,visible=false) {
    const b = make('button','study-btn');
    label(b,key,title,visible);
    b.onclick=action;
    return b;
  }
  function speed(onChange, rates) {
    const box = make('label','study-rate',T('Speed','Tempo'));
    const select=make('select','study-select');
    select.setAttribute('aria-label',box.textContent);
    rates.forEach(r=>select.add(new Option(String(r).replace('.',T('.',','))+'×',r,false,r===1)));
    select.onchange=()=>onChange(+select.value);
    box.append(select);
    return box;
  }
  const chapters = {
    robotics:[
      [0,'What is robotics?','Was ist Robotik?'],[7,'Inside Lumi','Ein Blick ins Innere'],
      [16,'The mission','Der Auftrag'],[25,'An obstacle','Ein Hindernis'],
      [32,'Measuring distance','Abstand messen'],[42,'A new route','Ein neuer Weg'],
      [53,'Steering','Lenken mit zwei Rädern'],[63,'Staying on track','Auf Kurs bleiben'],
      [75,'At the lab','Am Labor'],[83,'Your turn','Jetzt bist du dran']
    ],
    laparoscopy:[[0,'Small openings','Kleine Zugänge'],[17.47,'Abdominal organs','Bauchorgane'],[34.27,'Working space','Arbeitsraum'],[53.53,'Camera view','Kamerabild'],[72.64,'Pivot point','Drehpunkt'],[89.3,'Training box','Trainingsbox'],[93.74,'Ring transfer','Ringtransfer']],
    catheter:[[0,'Circulation','Blutkreislauf'],[13.8,'Blood vessels','Blutgefäße'],[31.71,'Inside a vessel','Im Blutgefäß'],[39.7,'Catheter motion','Katheterbewegung'],[49,'Path to the heart','Weg zum Herzen'],[69.6,'Right atrium','Rechter Vorhof'],[82.06,'Training model','Übungsmodell'],[90.75,'The target','Das Ziel']],
    biopsy:[[0,'Tissue sample','Gewebeprobe'],[20.94,'Cells','Zellen'],[37,'Kidney location','Lage der Nieren'],[57.2,'Needle biopsy','Nadelbiopsie'],[68.06,'Ultrasound','Ultraschall'],[78.06,'Laboratory','Labor'],[98.85,'Kidney model','Nierenmodell'],[103.8,'Modelling clay','Knetprobe']]
  };
  function addChapters(video, id) {
    const list=chapters[id];
    const section=video.closest('.story-video');
    const box=make('div','study-film');
    const top=make('div','study-head');
    const title=make('strong','',T('Chapters','Kapitel'));
    const index=make('span','study-index');
    top.append(title,index);
    const grid=make('div','study-chapters');
    grid.setAttribute('role','group');
    grid.setAttribute('aria-label',title.textContent);
    box.append(top,grid);
    const buttons=list.map(([t,en,de])=>{
      const b=make('button','study-chapter');
      const time=make('span','',Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'));
      b.append(time,T(en,de));
      b.onclick=()=>{
        video.currentTime=t;
        video.play().catch(()=>{});
        const r=video.getBoundingClientRect();
        if (r.bottom < innerHeight*.38 || r.top < -r.height*.4) video.scrollIntoView({block:'center'});
      };
      grid.append(b);
      return b;
    });
    let current=-1;
    const sync=()=>{
      let i=0;
      while(i+1<list.length && video.currentTime>=list[i+1][0]) i++;
      if(i===current)return;
      buttons[current]?.removeAttribute('aria-current');
      buttons[i].setAttribute('aria-current','true');
      index.textContent=(i+1)+' / '+list.length;
      current=i;
    };
    ['seeking','timeupdate','loadedmetadata'].forEach(type=>video.addEventListener(type,sync));
    sync();
    const controls=section.querySelector('.education-caption-controls,.catheter-captions');
    if(controls){
      controls.classList.add('study-options');
      const rate=speed(value=>video.playbackRate=value,[.5,.75,1,1.25,1.5]);
      const select=rate.querySelector('select');
      video.addEventListener('ratechange',()=>{
        if(!Array.from(select.options).some(o=>+o.value===video.playbackRate))
          select.add(new Option(video.playbackRate+'×',video.playbackRate));
        select.value=String(video.playbackRate);
      });
      const inspect=button('zoom',T('Inspect frame','Standbild ansehen'),()=>{
        if(video.readyState<2)return;
        video.pause();
        const canvas=make('canvas','');
        canvas.width=video.videoWidth;canvas.height=video.videoHeight;
        canvas.getContext('2d').drawImage(video,0,0);
        zoom(canvas,section.querySelector('h2').textContent);
      },true);
      const syncFrame=()=>inspect.disabled=video.readyState<2||video.seeking;
      ['loadeddata','seeked','seeking','emptied'].forEach(type=>video.addEventListener(type,syncFrame));
      syncFrame();
      controls.insertBefore(rate,controls.querySelector('span'));
      controls.insertBefore(inspect,controls.querySelector('span'));
      controls.after(box);
    } else section.querySelector('.story-video-note').after(box);
    // Chapter times are specific to the bundled cut, not editor replacements.
    video.addEventListener('loadstart',()=>{box.hidden=video.hasAttribute('src')});
  }

  // All teaching animations use the same clock, including manual scrubbing.
  function motion(host, {duration, points, starts, draw, repeat=false, autoplay=true}) {
    const ui=make('div','study-motion');
    const bar=make('input','study-track');
    bar.type='range';bar.min=0;bar.max=duration;bar.step='0.001';
    bar.setAttribute('aria-label',T('Animation position','Animationsposition'));
    let t=0, frame, last, playing=false, rate=1, phase=-1;
    const info=make('span','study-index');
    const prev=button('back',T('Previous step','Vorheriger Schritt'),()=>step(-1));
    const next=button('next',T('Next step','Nächster Schritt'),()=>step(1));
    const toggle=button('play','',()=>setPlay(!playing));
    toggle.classList.add('study-primary');
    const reset=button('replay',T('Replay','Wiederholen'),()=>restart(true));
    const row=make('div','study-row');
    row.append(prev,toggle,next,info,reset,speed(value=>rate=value,[.25,.5,.75,1]));
    ui.append(bar,row);host.append(ui);
    function paint(){
      draw(t);
      bar.value=t;
      let i=0;
      while(i+1<starts.length && t>=starts[i+1])i++;
      if(i!==phase){
        phase=i;
        prev.disabled=i===0;next.disabled=i===points.length-1;
        info.textContent=(i+1)+' / '+points.length;
        bar.setAttribute('aria-valuetext',T('Step ','Schritt ')+info.textContent);
      }
    }
    function tick(now){
      if(!ui.isConnected||!playing)return;
      t+=Math.min(.10,Math.max(0,now-last)/1000)*rate;
      last=now;
      if(t>=duration){
        if(repeat)t%=duration;
        else {t=duration;setPlay(false)}
      }
      paint();
      if(playing)frame=requestAnimationFrame(tick);
    }
    function setPlay(on){
      observer.disconnect();
      cancelAnimationFrame(frame);
      playing=on;
      if(on){
        if(t>=duration)t=0;
        last=performance.now();frame=requestAnimationFrame(tick);
      }
      label(toggle,on?'pause':'play',on?T('Pause','Pause'):T('Play','Start'),true);
    }
    function restart(on){ t=0;paint();setPlay(on) }
    function step(n){ setPlay(false);t=points[phase+n];paint() }
    bar.oninput=()=>{setPlay(false);t=+bar.value;paint()};
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))setPlay(true);
    });
    restart(false);
    if(autoplay&&!matchMedia('(prefers-reduced-motion: reduce)').matches)observer.observe(host);
    const api={restart,stop:()=>{cancelAnimationFrame(frame);observer.disconnect();playing=false},pause:()=>{if(playing)setPlay(false)}};
    ui.motion=api;
    return api;
  }

  let viewer;
  function zoom(picture, title){
    const dialog=viewer=make('dialog','study-dialog');
    const head=make('div','study-head');
    const heading=make('strong','',title);
    dialog.setAttribute('aria-label',title);
    const close=button('close',T('Close','Schließen'),()=>dialog.close());
    head.append(heading,close);
    const stage=make('div','study-stage');
    stage.tabIndex=0;
    stage.setAttribute('aria-label',T('Drag or use the arrow keys to pan','Zum Verschieben ziehen oder Pfeiltasten nutzen'));
    const controls=make('div','study-row');
    const percent=make('output','');
    const minus=button('less',T('Zoom out','Verkleinern'),()=>scale(z/1.4));
    const plus=button('more',T('Zoom in','Vergrößern'),()=>scale(z*1.4));
    const fit=button('replay',T('Fit','Einpassen'),()=>scale(1),true);
    controls.append(minus,percent,plus,fit);
    const hint=make('small','',T('Drag to move · Scroll or pinch to zoom','Ziehen zum Verschieben · Zoomen mit Mausrad oder zwei Fingern'));
    dialog.append(head,stage,controls,hint);
    let z=1,x=0,y=0;
    const clamp=(n,lim)=>Math.max(-lim,Math.min(lim,n));
    function paint(){
      const w=stage.clientWidth,h=stage.clientHeight;
      const ratio=picture.naturalWidth/picture.naturalHeight || picture.width/picture.height || 1;
      const width=Math.min(w,h*ratio),height=width/ratio;
      x=clamp(x,Math.max(0,(z*width-w)/2));
      y=clamp(y,Math.max(0,(z*height-h)/2));
      Object.assign(picture.style,{width:width+'px',height:height+'px',transform:'translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+z+')'});
      percent.textContent=Math.round(z*100)+'%';
      minus.disabled=z<=1;plus.disabled=z>=6;
      stage.style.cursor=z>1?'grab':'zoom-in';
    }
    function scale(value,px=0,py=0){
      const next=Math.max(1,Math.min(6,value));
      x=px+(x-px)*next/z;y=py+(y-py)*next/z;z=next;
      paint();
    }
    const pointers=new Map();
    function point(e){
      const rect=stage.getBoundingClientRect();
      return [e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2];
    }
    function center(){
      const [a,b]=pointers.values();
      return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:[...a,0];
    }
    let down;
    stage.onpointerdown=e=>{
      if(e.button!==0)return;
      stage.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,point(e));
      down=pointers.size===1?point(e):null;
    };
    stage.onpointermove=e=>{
      if(!pointers.has(e.pointerId))return;
      const [a,b,d]=center();
      pointers.set(e.pointerId,point(e));
      const [u,v,f]=center();
      if(down&&Math.hypot(down[0]-u,down[1]-v)>5)down=null;
      x+=u-a;y+=v-b;
      if(d&&f)scale(z*f/d,u,v);else paint();
    };
    stage.onpointerup=e=>{
      if(pointers.delete(e.pointerId)&&down&&z===1)scale(2,...down);
      down=null;
    };
    stage.onlostpointercapture=stage.onpointercancel=e=>pointers.delete(e.pointerId);
    stage.onwheel=e=>{e.preventDefault();scale(z*Math.exp(-e.deltaY*.002),...point(e))};
    dialog.onkeydown=e=>{
      const pan={ArrowLeft:[50,0],ArrowRight:[-50,0],ArrowUp:[0,50],ArrowDown:[0,-50]}[e.key];
      if(pan){x+=pan[0];y+=pan[1];paint()}
      else if(['+','='].includes(e.key))scale(z*1.4);
      else if(e.key==='-')scale(z/1.4);
      else if(e.key==='0')scale(1);
      else return;
      e.preventDefault();
    };
    stage.append(picture);
    if(picture.tagName==='IMG')picture.onload=paint;
    document.body.append(dialog);
    dialog.showModal();
    const resize=new ResizeObserver(paint);resize.observe(stage);
    dialog.onclose=()=>{resize.disconnect();dialog.remove();if(viewer===dialog)viewer=null};
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    paint();
  }

  const targets=[
    ['.robot-stage > svg','Robot parts','Roboterteile'],
    ['.organ-board-wrap > #organ-board','Organ placement','Organpositionen'],
    ['.organ-photo img','Abdominal organs','Bauchorgane'],
    ['.vascular-learning figure img, .cg-body img','Circulatory system','Blutkreislauf'],
    ['.biopsy-feature-image img','Kidney biopsy','Nierenbiopsie'],
    ['.trainer-stage > svg','Training box','Trainingsbox'],
    ['.ring-demo-svg','Ring transfer','Ringtransfer'],
    ['.bg-art > svg','Training board','Übungsmodell'],
    ['.body-silhouette img','Body map','Körperkarte'],
    ['.body-robot-photo img, .surgical-picture img','Surgical robot','Operationsroboter']
  ];
  function magnifiers(root){
    for(const [selector,en,de] of targets)root.querySelectorAll(selector).forEach(pic=>{
      if(pic.dataset.zoomReady)return;
      pic.dataset.zoomReady='1';
      const svg=pic.tagName.toLowerCase()==='svg';
      const title=pic.closest('article,.body-robot-card')?.querySelector('h3')?.textContent || T(en,de);
      const b=button('zoom',T('Enlarge','Vergrößern')+' · '+title,()=>{
        pic.closest('.lap-guide')?.querySelector('.study-motion')?.motion.pause();
        const img=new Image();
        img.alt=pic.alt||pic.getAttribute('aria-label')||title;
        if(svg){
          const copy=pic.cloneNode(true);
          const {width,height}=pic.viewBox.baseVal;
          copy.setAttribute('width',width);copy.setAttribute('height',height);
          img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
        }else img.src=pic.currentSrc||pic.src;
        zoom(img,title);
      });
      b.classList.add('study-lens');
      const parent=pic.parentElement;
      parent.classList.add('study-art');
      parent.append(b);
    });
  }
  function sources(id){
    const nih='https://www.niddk.nih.gov/health-information/';
    const commons='https://commons.wikimedia.org/wiki/File:';
    const refs={
      robotics:[
        ['IEEE · ROBOTS','What is a robot?','Was ist ein Roboter?','https://robotsguide.com/learn/what-is-a-robot'],
        ['Lynch & Park · Northwestern University','Modern Robotics – textbook and lessons','Modern Robotics – Lehrbuch und Lektionen','https://modernrobotics.northwestern.edu/nu-gm-book-resource/']
      ],
      laparoscopy:[
        ['NHS','Laparoscopy and the camera view','Laparoskopie und Kamerasicht','https://www.nhs.uk/tests-and-treatments/laparoscopy/'],
        ['NIH · NIDDK','Digestive organs and their functions','Verdauungsorgane und ihre Aufgaben',nih+'digestive-diseases/digestive-system-how-it-works']
      ],
      catheter:[
        ['NIH · NHLBI','How the heart works','So arbeitet das Herz','https://www.nhlbi.nih.gov/health/heart'],
        ['NIH · NHLBI','Cardiac catheterization','Herzkatheteruntersuchung','https://www.nhlbi.nih.gov/health/cardiac-catheterization']
      ],
      biopsy:[
        ['NIH · NIDDK','How the kidneys work','So arbeiten die Nieren',nih+'kidney-disease/kidneys-how-they-work'],
        ['NIH · NIDDK','Kidney biopsy and tissue analysis','Nierenbiopsie und Gewebeanalyse',nih+'diagnostic-tests/kidney-biopsy']
      ],
      'surgical-robotics':[
        ['FDA','Computer-assisted surgical systems','Computerassistierte Chirurgiesysteme','https://www.fda.gov/medical-devices/surgery-devices/computer-assisted-surgical-systems'],
        ['PubMed · PMID 38231279','Review of surgical robotics platforms','Übersicht über chirurgische Robotersysteme','https://pubmed.ncbi.nlm.nih.gov/38231279/'],
        ['PubMed · PMID 38916880','Systematic review of robotic eye surgery','Systematische Übersicht zur robotischen Augenchirurgie','https://pubmed.ncbi.nlm.nih.gov/38916880/'],
        ['PubMed · PMID 19751121','Magnetic navigation and capsule endoscopy','Magnetnavigation und Kapselendoskopie','https://pubmed.ncbi.nlm.nih.gov/19751121/']
      ]
    };
    const external=(url,txt)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+txt+' ↗</a>';
    const notes={
      robotics:T('The interactive robot and the robotics video are teaching illustrations. They show simplified examples of sensors, control and motion.','Der interaktive Roboter und das Robotikvideo veranschaulichen Sensorik, Steuerung und Bewegung in vereinfachter Form.'),
      laparoscopy:external(commons+'Anatomy_Abdomen_Tiesworks.jpg',T('Abdominal anatomy','Bauchanatomie'))+T(' by Ties van Brussel (Tiesworks), public domain. Labels and lines removed, interactive markers added.',' von Ties van Brussel (Tiesworks), gemeinfrei. Beschriftungen und Linien entfernt, interaktive Markierungen ergänzt.'),
      catheter:T('The AI-generated circulation diagram simplifies the vessel paths and sizes. The training board shows a model route.','Das KI-generierte Kreislaufbild zeigt Gefäßverläufe und Größen vereinfacht. Das Übungsbrett zeigt einen Modellweg.'),
      biopsy:external(commons+'Kidney-Cortex.JPG',T('Kidney cortex','Nierenrinde'))+' · '+external(commons+'Juxtaglomerular_cells.JPG',T('Juxtaglomerular cells','Juxtaglomeruläre Zellen'))+T('. Cropped micrographs by Jpogi, public domain. The clay exercise is a simulation.','. Mikroskopaufnahmen von Jpogi, gemeinfrei, als Ausschnitte gezeigt. Die Übung mit Knete ist eine Simulation.'),
      'surgical-robotics':T('Photo credits supplied for this collection','Angegebene Bildnachweise der Sammlung')+' · da Vinci Xi — SOFMEDICA, Mako — Stryker, ROSA ONE Brain — Zimmer Biomet, MONARCH — Business Wire. '+T('No photographer is listed for PRECEYES, Steady Hand, Niobe, Olympus/Siemens or OctoMag.','Für PRECEYES, Steady Hand, Niobe, Olympus/Siemens und OctoMag ist kein Fotograf angegeben.')
    };
    const box=make('details','study-sources');
    box.innerHTML='<summary>'+icon('book')+T('Sources & image credits','Quellen und Bildnachweise')+'</summary>'+
      '<div class="study-source-grid"><div><h3>'+T('Further reading in English','Fachquellen auf Englisch')+'</h3>'+
      refs[id].map(([by,en,de,url])=>external(url,T(en,de))+'<small>'+by+'</small>').join('')+
      '</div><div><h3>'+T('Images & licences','Bilder und Lizenzen')+'</h3><div>'+notes[id]+'</div><small>'+
      T('No open licence is documented here for other images, videos or animations.','Für weitere Bilder, Videos und Animationen ist hier keine offene Lizenz dokumentiert.')+'</small></div></div>';
    return box;
  }
  // The station lives in the URL hash. In-page jumps must leave that route intact.
  let removeNavigation;
  function stationNavigation(panel){
    const find=selector=>panel.querySelector(selector);
    const back=find('.back');
    if(!back)return;
    const bar=make('div','station-jump');
    bar.setAttribute('role','navigation');
    const title=T('Sections','Abschnitte');
    bar.setAttribute('aria-label',T('Station sections','Abschnitte der Station'));
    const toggle=make('button','jump-toggle');
    toggle.innerHTML='<span><small>'+title+'</small><strong></strong></span>'+icon('next');
    toggle.setAttribute('aria-controls','jump-links');
    toggle.setAttribute('aria-expanded','false');
    const list=make('div','jump-links');
    list.id='jump-links';
    const progress=make('div','jump-progress');
    progress.setAttribute('aria-hidden','true');
    const up=make('button','jump-top');
    up.title=T('Back to top','Nach oben');
    up.setAttribute('aria-label',up.title);
    up.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14M12 20V9m-6 6 6-6 6 6"/></svg>';
    back.before(bar);
    bar.append(back,toggle,list,up,progress);

    const items=[
      ['.detail-title','Overview','Überblick'],
      ['.robot-lab','Robot parts','Roboterteile'],
      ['.organ-explorer','Anatomy','Anatomie'],
      ['.vascular-learning','Blood vessels','Blutgefäße'],
      ['.biopsy-feature','Tissue','Gewebe'],
      ['.why-experiment','Challenge','Aufgabe'],
      ['.surgical-collection','Body map','Körperkarte'],
      ['.story-video','Video','Video'],
      ['program-lumi','Program Lumi','Lumi programmieren'],
      ['circulation-game','Organ game','Organspiel'],
      ['board-guide','Animation','Animation'],
      ['#lap-root','Training','Training'],
      ['#organ-game','Organ game','Organspiel'],
      ['.detail-layout > div:first-child','Setup','Aufbau'],
      ['.detail-layout > .robot-quiz','Quiz','Quiz'],
      ['.xp-missions','Missions','Missionen'],
      ['.study-sources','Sources','Quellen']
    ].filter(([selector])=>find(selector)).map(([selector,en,de])=>{
      const name=T(en,de);
      const link=make('button','jump-link',name);
      link.onclick=()=>jump(find(selector));
      list.append(link);
      return {selector,name,link};
    });
    const ctrl=new AbortController();
    const listen=(el,event,handler)=>el.addEventListener(event,handler,{signal:ctrl.signal,passive:event==='scroll'});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const stacked=matchMedia('(max-width:620px)');
    const compact=matchMedia('(max-width:1040px)');
    const label=toggle.querySelector('strong');
    let active,frame,sections=[];
    function fitMenu(){
      // Keep the entire list reachable even before the sticky bar reaches the top.
      const room=innerHeight-bar.getBoundingClientRect().bottom-18;
      list.style.maxHeight=Math.max(50,room)+'px';
    }
    function menu(show){
      if(show){
        // On short landscape screens, let the station bar use the top of the viewport.
        const rect=bar.getBoundingClientRect();
        if(innerHeight-rect.bottom<230 && rect.top>9)
          window.scrollBy({top:rect.top-8,behavior:'instant'});
        fitMenu();
      }
      toggle.setAttribute('aria-expanded',String(show));
      bar.classList.toggle('jump-open',show);
      if(show)list.scrollTop=Math.max(0,active.link.offsetTop-48);
    }
    function jump(target){
      menu(false);
      if(!target)return;
      if(target.matches('details'))target.open=true;
      if(target.matches('.xp-missions'))find('.study-sources').open=false;
      const focus=target===panel?back:target.matches('details')?target.querySelector('summary'):target.querySelector('h1,h2,h3')||target;
      if(!focus.hasAttribute('tabindex')&&focus.tagName!=='SUMMARY')focus.tabIndex=-1;
      focus.focus({preventScroll:true});
      const top=target===panel?0:scrollY+target.getBoundingClientRect().top-bar.offsetHeight-20;
      window.scrollTo({top:Math.max(0,top),behavior:reduced.matches?'instant':'smooth'});
    }
    up.onclick=()=>jump(panel);
    toggle.onclick=()=>menu(!bar.classList.contains('jump-open'));
    listen(document,'pointerdown',e=>{if(!bar.contains(e.target))menu(false)});
    listen(document,'focusin',e=>{if(!bar.contains(e.target))menu(false)});
    listen(bar,'keydown',e=>{
      if(e.key==='Escape'&&bar.classList.contains('jump-open')){
        menu(false);toggle.focus({preventScroll:true});
      }
    });
    function update(){
      frame=0;
      if(bar.classList.contains('jump-open'))fitMenu();
      const end=Math.max(1,document.documentElement.scrollHeight-innerHeight);
      const edge=bar.offsetHeight+Math.min(110,innerHeight*.15);
      const pinned=bar.getBoundingClientRect().top<=9;
      let current=sections[0];
      // The quiz replaces its own DOM node after every answer.
      for(const item of sections){
        const el=find(item.selector);
        if(el&&el.getBoundingClientRect().top<=edge)current=item;
      }
      const last=sections[sections.length-1];
      const source=find(last.selector);
      if(source.open&&(scrollY>=end-2||source.getBoundingClientRect().top<innerHeight*.62))current=last;
      else if(scrollY>=end-2)current=sections[sections.length-2];
      if(current!==active){
        active?.link.removeAttribute('aria-current');
        active=current;
        active.link.setAttribute('aria-current','location');
        label.textContent=current.link.textContent;
      }
      bar.classList.toggle('jump-pinned',pinned);
      progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/end))+')';
    }
    function queue(){if(!frame)frame=requestAnimationFrame(update)}
    function layout(){
      menu(false);
      const setup=items.find(i=>i.selector.includes('first-child'));
      const beside=setup&&find(setup.selector).offsetHeight>0&&!stacked.matches;
      if(setup)setup.link.hidden=beside||!find(setup.selector).offsetHeight;
      const quiz=items.find(i=>i.selector.includes('robot-quiz'));
      if(quiz)quiz.link.textContent=beside?T('Setup & quiz','Aufbau & Quiz'):quiz.name;
      sections=items.filter(i=>!i.link.hidden);
      sections.forEach((item,i)=>item.link.dataset.number=String(i+1).padStart(2,'0'));
      active?.link.removeAttribute('aria-current');
      active=null;
      update();
    }
    listen(window,'scroll',queue);
    listen(window,'resize',queue);
    listen(stacked,'change',layout);
    listen(compact,'change',layout);
    const observer=new ResizeObserver(queue);
    observer.observe(panel);
    layout();
    removeNavigation=()=>{
      ctrl.abort();observer.disconnect();cancelAnimationFrame(frame);
      removeNavigation=null;
    };
  }
  function mount(panel,id){
    const video=panel.querySelector('.story-video video');
    if(video&&chapters[id])addChapters(video,id);
    Expedition.mount(panel,id);
    panel.append(sources(id));
    magnifiers(panel);
    stationNavigation(panel);
  }
  function clear(panel){
    Expedition.clear();
    removeNavigation?.();
    viewer?.close();
    panel.querySelectorAll('.study-motion').forEach(node=>node.motion?.stop());
  }
  return {mount,clear,motion,magnifiers};
})();

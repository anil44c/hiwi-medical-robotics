/* Medical Robotics · content studio. Database policies enforce membership and roles. */
(()=>{
'use strict';
const P=window.Publication;
if(!P||P.frame||window!==parent)return;
const cfg=window.stationAuth,ids=P.ids,clone=structuredClone;
const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
const style=document.createElement('link'),dialog=document.createElement('dialog');
style.rel='stylesheet';style.href='studio.css?v=studio1';
root.append(style,dialog);document.body.append(host);
const $=s=>dialog.querySelector(s),all=s=>[...dialog.querySelectorAll(s)];
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(en,de)=>lang==='de'?de:en,oth=l=>l==='en'?'de':'en';
const paths={
 home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z', close:'m6 6 12 12M6 18 18 6',
 back:'m14 6-6 6 6 6',next:'m10 6 6 6-6 6',menu:'M3 6h18M3 12h18M3 18h18',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 undo:'M9 5 3 11l6 6M4 11h10q6 0 6 7',redo:'m15 5 6 6-6 6m5-6H10q-6 0-6 7',
 publish:'M12 16V3M6 9l6-6 6 6M4 15v5h16v-5',check:'m4 12 5 5L20 6',
 screen:'M2 4h20v13H2ZM12 17v4M8 21h8',phone:'M6 2h12v20H6ZM11 19h2',
 team:'M11 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 21v-2a6 5 0 0 1 12 0v2M15 5q7 3 0 7m1 3q6 0 6 6',
 logout:'M10 3H4v18h6M10 12h11m-5-5 5 5-5 5',spark:'M10 2Q10 10 2 11Q10 12 10 21Q11 12 19 11Q11 10 10 2M19 2v5m-2.5-2.5h5',
 film:'M2 5h14v14H2Zm14 5 6-4v12l-6-4',quiz:'M9 9a3 3 0 1 1 5 2q-2 1-2 3M12 17h.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 plus:'M4 12h16M12 4v16',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 review:'M4 4h16v16H4Zm4 5h8m-8 4h8m-8 4h4'
};
const icon=k=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const btn=(a,k,title,cls='',only=false)=>'<button type="button" class="'+cls+'" data-act="'+a+'" title="'+e(title)+'" aria-label="'+e(title)+'">'+(k?icon(k):'')+(only?'':'<span>'+e(title)+'</span>')+'</button>';
const logo='<span class="logo"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3v22M3 14h22M6 6l16 16M6 22 22 6" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span>';
const brand='<div class="brand">'+logo+'<div>Medical Robotics<small>SPARC LAB &nbsp; / &nbsp; FAU</small></div></div>';
const close=()=>btn('close','close',T('Close','Schließen'),'square',true);
let session,manager=false,renewal,rev,draft,base,defaults,key,files={},past=[],future=[],busy=false;
let locale='en',page='home',tab='hero',phone=false,view='edit',q=0,tracked=[],focusPath='',canSave=true,lockScroll,previewTimer,oldDraft=false;
let pending={},ack=false;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const get=(x,path)=>path.split('/').reduce((a,k)=>a?.[k],x);
function set(obj,path,value){
 const parts=path.split('/'),last=parts.pop();
 for(const k of parts)obj=obj[k]??={};
 obj[last]=value;
}
const msgErr=()=>T('The service is unreachable. Check your connection and the Supabase project status.','Dienst nicht erreichbar. Prüfe deine Verbindung und den Supabase-Projektstatus.');
async function request(path,method='GET',body,auth=true,extra={}){
 if(auth&&session.expires_at<Date.now()/1000+75){
    renewal??=request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token},false).then(s=>session=s).finally(()=>renewal=null);
    await renewal
 }
 const raw=body instanceof Blob;
 const headers={apikey:cfg.publicKey,'Content-Type':raw?'video/mp4':'application/json',...extra};
 if(auth)headers.Authorization='Bearer '+session.access_token;
 let r;
 try{r=await fetch(cfg.url+path,{method,headers,cache:'no-store',body:raw?body:JSON.stringify(body),signal:AbortSignal.timeout(raw?180000:18000)})}catch{throw Error(msgErr())}
 if(r.status===404&&path.endsWith('/station_team')&&body?.action==='claim')return {manager:false};
 if(r.ok)return r.status===204?null:r.json();
 const reason=(await r.json().catch(()=>({}))).error_code;
 if(reason==='invalid_credentials')throw Error(T('Check your email and password.','Prüfe E-Mail und Passwort.'));
 if(reason==='email_not_confirmed')throw Error(T('Confirm your email first.','Bestätige zunächst deine E-Mail-Adresse.'));
 if(r.status===429)throw Error(T('Too many requests. Try again later.','Zu viele Anfragen. Bitte später erneut versuchen.'));
 if(r.status>=500)throw Error(msgErr());
 if(r.status===401||path.includes('refresh_token'))throw Error(T('Session expired. Reload and sign in to recover saved text.','Sitzung abgelaufen. Neu laden und anmelden, um gespeicherte Texte zu laden.'));
 throw Error(T('Request declined. Check your access and the information entered.','Anfrage abgelehnt. Prüfe Berechtigung und Eingaben.'))
}
const team=(action,address='',is_manager=false)=>request('/rest/v1/rpc/station_team','POST',{action,address,is_manager});
const rowURL='/rest/v1/station_publication?id=eq.1';
const readRow=async()=>{const [r]=await request(rowURL+'&select=content,revision');if(!Number.isInteger(r?.revision))throw Error(msgErr());return r};
function open(){
 if(!dialog.open){lockScroll=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';dialog.showModal()}
}
function hide(){
 if(busy)return;resize?.disconnect();clearTimeout(previewTimer);
 dialog.close();document.documentElement.style.overflow=lockScroll||'';dialog.replaceChildren();
 if(draft){
   const b=document.querySelector('#station-admin');b.title=T('Open content studio · signed in','Redaktion öffnen · angemeldet');
   b.style.boxShadow='0 0 0 3px #8bd1a9';b.setAttribute('aria-label',b.title)
 }
}
dialog.oncancel=ev=>{ev.preventDefault();if(!busy){if(view!=='edit'&&draft){view='edit';render()}else hide()}};
function login(invite=false){
 dialog.className='signin';
 dialog.innerHTML=brand+close()+'<form><h1>'+T(invite?'Accept invitation':'Admin sign in',invite?'Einladung annehmen':'Anmeldung')+'</h1><label>E-mail<input type="email" name="email" autocomplete="username" required autofocus></label><label>'+T(invite?'New password':'Password',invite?'Neues Passwort':'Passwort')+'<input type="password" name="password" required autocomplete="'+(invite?'new-password':'current-password')+'"></label><p class="notice" role="alert"></p><button class="primary">'+icon('lock')+T(invite?'Create account':'Sign in',invite?'Konto erstellen':'Anmelden')+'</button></form>'+(invite?btn('login','back',T('Already registered? Sign in','Schon registriert? Anmelden')):'');
 open();
 const form=$('form');
 form.onsubmit=async ev=>{
   ev.preventDefault();if(busy)return;
   busy=true;form.querySelector('button').disabled=true;
   const body=Object.fromEntries(new FormData(form));body.email=body.email.trim();
   $('.notice').textContent=T('Connecting…','Verbindung wird hergestellt…');
   try{
    if(!cfg?.url||!cfg?.publicKey)throw Error(msgErr());
    if(invite){
      await request('/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname),'POST',body,false);
      login();$('.notice').textContent=T('Check your email to confirm your account.','Bestätige dein Konto per E-Mail.');return
    }
    session=await request('/auth/v1/token?grant_type=password','POST',body,false);
    form.elements.password.value='';
    manager=(await team('claim')).manager===true;
    const access=await request('/rest/v1/station_editors?select=id&id=eq.'+encodeURIComponent(session.user.id));
    if(!access.length)throw Error(T('This account has no editorial access.','Dieses Konto hat keine Bearbeitungsrechte.'));
    await P.ready;
    defaults=P.defaults();const row=await readRow();rev=row.revision;
    base=P.normalize(row.content);draft=clone(base);key='studio-v1:'+cfg.url+':'+session.user.id;
    let restored=false;
    try{
      const cached=JSON.parse(sessionStorage.getItem(key));
      if(cached?.data){
        if(cached.rev===rev){draft=cached.data;pending=cached.pending||{};restored=true}
        else oldDraft=true
      }
    }catch{canSave=false}
    locale=lang==='de'?'de':'en';
    const target=new URLSearchParams(location.search).get('edit')||location.hash.slice(9);
    page=ids.includes(target)?target:'home';tab=page==='home'?'hero':'basics';view='edit';q=0;
    render();
    if(restored)note(T('Text draft restored from this tab.','Textentwurf aus diesem Tab geladen.'));
   }catch(err){
    session=null;draft=null;
    if($('.notice'))$('.notice').textContent=err.message;
    form.querySelector('button').disabled=false
   }finally{busy=false}
 }
}
function snap(){return {data:clone(draft),files:{...files},pending:{...pending}}}
function record(){past.push(snap());if(past.length>45)past.shift();future=[];ack=false}
function restore(from,to){
 if(!from.length)return;
 to.push(snap());const s=from.pop();draft=s.data;files=s.files;pending=s.pending;ack=false;persist();render()
}
const dirty=()=>!!draft&&(Object.keys(files).length>0||(!same(base,draft)&&diffs().length>0));
function persist(){
 if(!oldDraft)try{
   if(!dirty()||same(base,draft))sessionStorage.removeItem(key);
   else sessionStorage.setItem(key,JSON.stringify({rev,data:draft,pending}));
   canSave=true
 }catch{canSave=false}
 status()
}
function status(){
 const target=$('.save');if(!target)return;
 target.textContent=oldDraft?T('Older draft found','Älterer Entwurf vorhanden'):!dirty()?T('Published','Veröffentlicht'):!canSave?T('Memory only','Nur im Speicher'):Object.keys(files).length?T('Video in memory','Video im Speicher'):T('Saved in this tab','Im Tab gespeichert');
 target.classList.toggle('changed',dirty());
 for(const [a,disabled] of [['undo',!past.length],['redo',!future.length],['review',!dirty()],['publish',!dirty()||!ack],['discard',!dirty()]])
   for(const b of all('[data-act="'+a+'"]'))b.disabled=disabled;
}
window.addEventListener('beforeunload',event=>{if(dirty()){event.preventDefault();event.returnValue=''}});
const labels=()=>({home:T('Home page','Startseite'),robotics:T('Robotics','Robotik'),laparoscopy:T('Laparoscopy','Laparoskopie'),catheter:T('Catheter navigation','Katheter-Navigation'),biopsy:T('Biopsy','Biopsie'),'surgical-robotics':T('Surgical robots','OP-Roboter'),team:T('Team access','Zugriffsrechte'),quiz:T('Lumi quizzes','Lumi-Quiz'),media:T('Videos','Videos'),hero:T('Introduction','Einstieg'),collection:T('Stations','Stationen'),visit:T('Visit guide','Besuch'),footer:T('Navigation & footer','Menü & Fußzeile'),basics:T('Overview','Überblick'),lesson:T('Learning text','Lerntexte'),feature:T('Illustration','Abbildung'),film:T('Video','Video'),review:T('Review changes','Änderungen prüfen')});
const val=(path,obj=draft)=>get(obj,path)??get(defaults,path)??'';
const langPath=(id,k,l)=>P.groups(id).basics?.concat(P.groups(id).lesson).some(f=>f[0]===k&&!f[1])?l+'/'+id+'/'+k:(id==='home'?id:id+'Fields')+'/'+l+'/'+k;
const counterpart=path=>path.split('/').map(k=>k===locale?oth(locale):k).join('/');
function field(path,title,long=false){
 const v=val(path),changed=v!==val(path,base);
 tracked.push({path,title});
 const other=counterpart(path);
 return '<label class="field"><span>'+e(title)+'<small>'+(pending[other]?T('Check translation','Übersetzung prüfen'):changed?T('Edited','Geändert'):'')+'</small></span>'+(long?'<textarea rows="'+Math.min(7,Math.max(3,Math.ceil(v.length/47)))+'" data-path="'+path+'" lang="'+locale+'">'+e(v)+'</textarea>':'<input type="text" data-path="'+path+'" lang="'+locale+'" value="'+e(v)+'">')+'</label>'
}
function languageBar(){
 return '<div class="tools"><div class="seg">'+['en','de'].map(l=>btn('lang/'+l,'',l==='en'?'English':'Deutsch',l===locale?'on':'')).join('')+'</div>'+btn('translate','spark',T('Translate to ','Übersetzen → ')+oth(locale).toUpperCase(),'text')+'</div>'
}
function nav(){
 const l=labels();
 const link=(id,k,n)=>'<button data-act="page/'+id+'" class="'+(page===id?'selected':'')+'">'+(k?icon(k):'<b>0'+n+'</b>')+'<span>'+l[id]+'</span></button>';
 return '<aside>'+brand+'<nav><h4>'+T('Website','Webseite')+'</h4>'+link('home','home')+ids.map((x,i)=>link(x,null,i+1)).join('')+'<h4>'+T('Library','Mediathek')+'</h4>'+link('media','film')+link('quiz','quiz')+(manager?link('team','team'):'')+'</nav><div class="profile"><div class="avatar">'+e(session.user.email[0].toUpperCase())+'</div><div><strong>'+T(manager?'Administrator':'Editor',manager?'Administrator':'Redaktion')+'</strong><small>'+e(session.user.email)+'</small></div>'+btn('logout','logout',T('Sign out','Abmelden'),'square',true)+'</div></aside>'
}
function top(){
 const full=view==='preview',review=view==='review';
 return '<header>'+(full||review?btn('edit','back',T('Back to editor','Zurück'),'text'):btn('menu','menu',T('Menu','Menü'),'square menu',true))+'<strong>'+T('Content studio','Redaktion')+'</strong><span class="save" role="status"></span><div class="spacer"></div>'+(full||review?'':btn('undo','undo',T('Undo','Rückgängig'),'square',true)+btn('redo','redo',T('Redo','Wiederholen'),'square',true)+'<i></i>')+(!full&&page!=='team'?btn('preview','eye',T('Preview','Vorschau'),'peek'):'')+(!review?btn('review','publish',T('Review & publish','Veröffentlichen'),'primary'):'')+close()+'</header>'
}
const quizIds=()=>Object.keys(defaults.quiz);
const cardPath=(i,k,l)=>i===4?'home/'+l+'/'+P.cardKeys[k]:l+'/'+ids[i]+'/'+['name','tag','desc'][k];
function cards(){
 return '<h3>'+T('Station cards','Stationskarten')+'</h3><p>'+T('Cards 01–04 share their text with the station pages. Card 05 has its own introduction.','Karten 01–04 verwenden die Texte der Stationen. Karte 05 hat einen eigenen Einstieg.')+'</p>'+
 ids.map((id,i)=>'<div class="cardedit"><h3>0'+(i+1)+' · '+labels()[id]+'</h3>'+P.groups(id).basics.map((f,k)=>field(cardPath(i,k,locale),T(f[2],f[3]),k===2)).join('')+'</div>').join('')
}
let chosen='robotics';
function quiz(){
 const arr=val('quiz/'+chosen);q=Math.max(0,Math.min(q,arr.length-1));
 const prefix='quiz/'+chosen+'/'+q+'/'+locale+'/';
 return selectPage(quizIds())+'<div class="numbers">'+arr.map((_,i)=>btn('question/'+i,'',String(i+1),q===i?'on':'')).join('')+btn('add','plus',T('Add question','Hinzufügen'),'square',true)+'</div>'+languageBar()+field(prefix+'question',T('Question','Frage'),true)+['A','B','C'].map((l,i)=>field(prefix+'options/'+i,T('Option ','Antwort ')+l)).join('')+'<label>'+T('Correct answer','Richtige Antwort')+'<select id="answer">'+['A','B','C'].map((l,i)=>'<option '+(arr[q].answer===i?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+field(prefix+'explanation',T('Explanation','Erklärung'),true)+(arr.length>1?btn('remove','trash',T('Remove question','Frage entfernen'),'danger'):'')
}
function selectPage(list){
 return '<select aria-label="Station" id="station">'+list.map(x=>'<option value="'+x+'" '+(chosen===x?'selected':'')+'>'+labels()[x]+'</option>').join('')+'</select>'
}
const current=()=>['media','quiz'].includes(page)?chosen:page;
function media(id){
 return '<section class="upload">'+icon('film')+'<strong>'+e(files[id]?.file.name||(draft.media?.[id]?T('Custom video','Eigenes Video'):T('Original video','Originalvideo')))+'</strong><label class="pick">'+T('Choose MP4','MP4 auswählen')+'<input type="file" accept="video/mp4,.mp4" id="upload"></label>'+(files[id]||draft.media?.[id]?btn('resetfilm','undo',T('Use original','Original verwenden'),'text'):'')+'<p>'+T('Up to 25 MB. Keep this tab open until published. Existing subtitles stay in place. Check timing in preview.','Bis 25 MB. Tab bis zur Veröffentlichung offen lassen. Vorhandene Untertitel bleiben erhalten. Timing in der Vorschau prüfen.')+'</p></section>'
}
function editor(){
 const l=labels(),id=current(),groups=P.groups(id),library=page==='media';
 const controls='<h1>'+l[page]+'</h1>';
 tracked=[];
 if(page==='quiz')return controls+quiz();
 if(page==='team')return controls+teamForm();
 const area=library?'film':tab;
 const list=groups[area];
 const tabs=library?selectPage(ids.slice(0,4)):'<div class="tabs">'+Object.keys(groups).map(g=>btn('tab/'+g,'',l[g],g===tab?'active':'')).join('')+'</div>';
 return controls+tabs+(area==='film'?media(id):'')+languageBar()+list.map(([k,,en,de])=>{
    const path=langPath(id,k,locale);
    return field(path,T(en,de),val(path).length>72||/intro|why|setup$|reflect$|desc|step\dp|filmIntro/i.test(k))
 }).join('')+(area==='collection'?cards():'')
}
function teamForm(){
 return '<form id="team"><label>E-mail<input type="email" name="address" required></label><label>'+T('Role','Rolle')+'<select name="role"><option>Editor</option><option>Admin</option></select></label><button class="primary">'+T('Create invitation','Einladung erstellen')+'</button><p>'+T('Invitations expire in 7 days. Send the link yourself. Access changes take effect immediately.','Einladungen gelten 7 Tage. Sende den Link selbst. Rechte ändern sich sofort.')+'</p></form><div id="invite"></div><div id="members" aria-live="polite">…</div>'
}
let members=[];
function showMembers(rows){
 if(!$('#members'))return;
 members=rows;
 $('#members').innerHTML=rows.map((r,i)=>'<div class="member"><div>'+e(r.email)+'<p>'+(r.manager?'Admin':'Editor')+(r.pending?' · '+T('Invited','Eingeladen'):'')+'</p></div>'+(r.self?'':btn('revoke/'+i,'trash',T('Remove','Entfernen'),'danger'))+'</div>').join('')
}
function initTeam(){
 team('list').then(showMembers).catch(err=>note(err.message,true));
 $('#team').onsubmit=ev=>{
   ev.preventDefault();const form=new FormData(ev.target),address=form.get('address').trim(),admin=form.get('role')==='Admin';
   if(!confirm(T('Invite as ','Einladen als ')+(admin?'Admin':'Editor')+' · '+address+'?'))return;
   run(async()=>{
     showMembers(await team('invite',address,admin));
     const url=location.origin+location.pathname+'?invite=1';
     $('#invite').innerHTML='<p>'+e(address)+'</p><input readonly aria-label="Link" value="'+e(url)+'"><a href="mailto:'+encodeURIComponent(address)+'?subject=Medical%20Robotics&body='+encodeURIComponent(url)+'">'+T('Open email draft','E-Mail vorbereiten')+' ↗</a>';
     ev.target.reset()
   })
 }
}
function diffs(){
 const items=[],l=labels();
 for(const loc of ['en','de'])for(const [i,k] of P.cardKeys.entries()){
   const path='home/'+loc+'/'+k,a=val(path,base),b=val(path);
   if(a!==b)items.push({loc,title:l.home+' / 05 · '+T(P.groups(ids[4]).basics[i][2],P.groups(ids[4]).basics[i][3]),a,b})
 }
 for(const id of ['home',...ids]){
  for(const [section,fields] of Object.entries(P.groups(id)))for(const [k,,en,de] of fields)for(const loc of ['en','de']){
   const path=langPath(id,k,loc),a=val(path,base),b=val(path);
   if(a!==b)items.push({id,path,section,loc,title:l[id]+' / '+T(en,de),a,b})
  }
  if(files[id]||draft.media?.[id]!==base.media?.[id])items.push({title:l[id]+' / Video',a:base.media?.[id]?'MP4':T('Original','Original'),b:files[id]?.file.name||'Original'});
  if(!quizIds().includes(id))continue;
  const bank=val('quiz/'+id),prev=val('quiz/'+id,base);
  for(let i=0;i<Math.max(bank.length,prev.length);i++){
   const qa=prev[i],qb=bank[i];
   if(same(qa,qb))continue;
   const show=(r,loc)=>r?[r[loc].question,...r[loc].options.map((s,n)=>(n===r.answer?'✓ ':'')+s),r[loc].explanation].join(' · '):'—';
   for(const loc of ['en','de'])if(!same(qa?.[loc],qb?.[loc])||qa?.answer!==qb?.answer)items.push({id,loc,title:l[id]+' / Lumi '+(i+1),a:show(qa,loc),b:show(qb,loc)})
  }
 }
 return items
}
function review(){
 const items=diffs();
 return '<div class="review"><h1>'+labels().review+' <small>'+items.length+'</small></h1><p>'+T('Only publish after checking the changes in both languages.','Prüfe die Änderungen in beiden Sprachen vor der Veröffentlichung.')+'</p>'+
 (Object.keys(pending).length?'<div class="info">'+T('Some edits have no matching translation yet. You can translate those fields or keep the other language as it is.','Einige Änderungen sind einsprachig. Du kannst diese Felder übersetzen oder die andere Sprache unverändert lassen.')+btn('alltranslations','spark',T('Translate changes','Änderungen übersetzen'),'text')+'</div>':'')+
 items.map(({title,a,b,loc})=>'<section><h3>'+e(title)+' <b>'+(loc?.toUpperCase()||'')+'</b></h3><div class="diff"><div><small>'+T('Published','Veröffentlicht')+'</small>'+e(a)+'</div><div><small>'+T('Draft','Entwurf')+'</small>'+e(b)+'</div></div></section>').join('')+
 '<div class="confirm"><label><input id="ack" type="checkbox" '+(ack?'checked':'')+'>'+T('I checked both languages.','Beide Sprachen geprüft.')+'</label>'+btn('publish','publish',T('Publish now','Jetzt veröffentlichen'),'primary')+'</div></div>'
}
function preview(){
 return '<section class="preview"><div class="toolbar"><strong><span class="dot"></span>'+T('Live preview','Live-Vorschau')+'</strong><div class="spacer"></div>'+btn('desktop','screen','Desktop','square '+(!phone?'on':''),true)+btn('mobile','phone',T('Phone','Mobil'),'square '+(phone?'on':''),true)+(view==='preview'?'':btn('preview','expand',T('Expand','Vergrößern'),'square',true))+'</div><div class="canvas"><div class="window"><iframe title="'+T('Page preview','Vorschau')+'" referrerpolicy="no-referrer"></iframe></div></div></section>'
}
P.getPreview=()=>({draft,locale,id:current(),question:page==='quiz'?q:null,files:Object.fromEntries(Object.entries(files).map(([id,f])=>[id,f.url]))});
let resize;
function scale(){
 const box=$('.canvas'),win=$('.window'),f=$('iframe');
 if(!box||!box.clientWidth)return;
 const w=phone?390:Math.max(1120,box.clientWidth),s=Math.min(1,box.clientWidth/w);
 win.style.width=w*s+'px';win.style.height=box.clientHeight+'px';
 f.style.cssText='width:'+w+'px;height:'+Math.ceil(box.clientHeight/s)+'px;transform:scale('+s+')';
}
function previewTarget(){
 const t=page==='media'?'film':page==='quiz'?'quiz':tab;
 return ({hero:'.hero',collection:'.strip',visit:'.visit',footer:focusPath.includes('/nav')?'header':'footer',basics:'.detail-title',lesson:focusPath.match(/setup|reflect/)?'.detail-layout':'.station-idea',film:'.story-video',feature:'.biopsy-feature,.vascular-learning,.organ-explorer,.why-experiment',quiz:'[data-station-quiz]'})[t]
}
function point(){
 const doc=$('iframe')?.contentDocument;if(!doc)return;
 const target=doc.querySelector(previewTarget());
 if(target&&!(page==='home'&&tab==='hero'))target.scrollIntoView({block:'start',behavior:'instant'});
 else doc.defaultView.scrollTo({top:0,behavior:'instant'})
}
function showFrame(){
 const f=$('iframe');if(!f)return;
 const id=current(),url=new URL(id===ids[4]?'station-7.html':'index.html',location.href);
 url.searchParams.set('studio-preview','1');url.hash=id==='home'?'home':'station/'+id;
 resize=new ResizeObserver(scale);resize.observe($('.canvas'));scale();
 f.onload=async()=>{
   if(!f.isConnected)return;
   const d=f.contentDocument,w=f.contentWindow;
   if(!w?.Publication)return;
   await w.Publication.ready;
   if(!f.isConnected)return;
   d.querySelectorAll('#station-admin,.studio-return,.language,.theme-toggle,.xp-tools,.study-nav').forEach(n=>n.style.setProperty('display','none','important'));
   d.addEventListener('click',ev=>{
     if(ev.target.closest('a,button,input,select')&&!ev.target.closest('.story-video')){ev.preventDefault();ev.stopImmediatePropagation()}
   },true);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{if(f.isConnected){if(focusPath)reflect();point()}}))
 };
 f.src=url.href
}
function reflect(){
 const f=$('iframe'),d=f?.contentDocument;
 if(!d||!d.querySelector('#home'))return;
 const id=current();
 if(page==='quiz'){
   const item=val('quiz/'+id)[q][locale],title=d.querySelector('#station-lumi-question');
   if(title)title.textContent=item.question;
   d.querySelectorAll('[data-station-answer] span:nth-child(2)').forEach((el,i)=>el.textContent=item.options[i]);
   return
 }
 if(id==='home'){
   if(tab==='collection')d.querySelectorAll('#cards .card').forEach((el,i)=>{
     ['h3','.tag','p'].forEach((tag,k)=>el.querySelector('.card-copy '+tag).textContent=val(cardPath(i,k,locale))||'…')
   });
   for(const [k,s,,,i=0] of Object.values(P.groups(id)).flat()){
     const n=Array.from(d.querySelector(s)?.childNodes||[]).filter(n=>n.nodeType===3&&n.data.trim())[i];
     if(n)n.data=' '+(val(langPath(id,k,locale))||'…')+' '
   }
 }else{
   for(const [k,s] of Object.values(P.groups(id)).flat()){
     if(!get(draft,langPath(id,k,locale))&&focusPath!==langPath(id,k,locale))continue;
     const sel=s||({'name':'.detail-title h1','tag':'.detail-title .eyebrow span','desc':'.detail-title p','why':'.station-idea p','setup':'.detail-layout .info p','reflect':'.detail-layout .info:nth-child(2) p'})[k];
     const n=d.querySelector('#detail '+sel);if(n&&!n.children.length)n.textContent=val(langPath(id,k,locale))
   }
 }
}
function note(text,error=false){
 const n=$('.notice');if(!n)return;
 n.textContent=text;n.classList.toggle('error',error)
}
function render(keep=false){
 const scroll=keep?$('.fields')?.scrollTop:0;
 focusPath='';resize?.disconnect();clearTimeout(previewTimer);
 dialog.className='studio '+view;
 const teamView=page==='team',full=view==='preview',panel=view==='edit';
 dialog.innerHTML=(panel?nav():'')+'<main>'+top()+
 '<div class="notice" role="status"></div>'+(oldDraft?'<div class="warn">'+T('An older draft conflicts with this version. Save a copy before clearing it.','Ein älterer Entwurf passt nicht zur Version. Sichere ihn vor dem Löschen.')+btn('exportOld','review',T('Download','Herunterladen'))+btn('clearOld','trash',T('Clear old draft','Alten Entwurf löschen'))+'</div>':'')+
 (full?preview():!panel?review():'<div class="work '+(teamView?'wide':'')+'"><div class="fields"><div class="kicker">'+(ids.includes(page)?'Station 0'+(ids.indexOf(page)+1):'Medical Robotics')+'</div>'+editor()+(teamView?'':'<div class="bottom">'+btn('discard','trash',T('Discard draft','Entwurf verwerfen'),'text')+'<span>v'+rev+'</span></div>')+'</div>'+(teamView?'':preview())+'</div>')+'</main>';
 open();status();if(scroll)$('.fields').scrollTop=scroll;
 if(panel&&teamView)initTeam();
 if($('iframe'))showFrame();
 if(!panel)$('[data-act=edit]').focus()
}
function clearFile(id){delete files[id]}
const urls=new Set();
function cleanup(){for(const url of urls)URL.revokeObjectURL(url);urls.clear();files={};past=[];future=[];pending={};ack=false}
function savePath(path,v){
 const target=counterpart(path);
 if(path.startsWith('quiz/'))ensureQuiz();
 if(v===get(defaults,path)&&get(base,path)===undefined&&!path.startsWith('quiz/')){
   const parts=path.split('/'),k=parts.pop();delete get(draft,parts.join('/'))?.[k];
   while(parts.length&&!Object.keys(get(draft,parts.join('/'))||{}).length){const k=parts.pop();delete (parts.length?get(draft,parts.join('/')):draft)?.[k]}
 }else set(draft,path,v);
 if(pending[target]){delete pending[target];delete pending[path]}
 else if(v===val(path,base)||val(target)!==val(target,base))delete pending[path];
 else pending[path]=true;
 ack=false
}
function ensureQuiz(){(draft.quiz??={})[chosen]??=clone(defaults.quiz[chosen])}
async function run(fn){
 if(busy)return;
 busy=true;dialog.inert=true;dialog.setAttribute('aria-busy','true');
 try{await fn()}catch(err){note(err.message,true)}finally{dialog.inert=false;busy=false;dialog.removeAttribute('aria-busy');status()}
}
async function translate(global){
 const list=Object.keys(pending).filter(path=>global||tracked.some(x=>x.path===path));
 if(!list.length){note(T('No untranslated edits in this section.','Keine offenen Übersetzungen in diesem Bereich.'));return}
 if(!window.Translator)throw Error(T('Automatic translation is unavailable. Switch languages to edit manually. Your text is safe.','Automatische Übersetzung nicht verfügbar. Wechsle die Sprache und übersetze manuell. Dein Text bleibt erhalten.'));
 const translations=[];
 for(const from of ['en','de']){
   const subset=list.filter(x=>x.split('/').includes(from));if(!subset.length)continue;
   let engine;note(T('Translating…','Übersetzung läuft…'));
   try{
    engine=await Translator.create({sourceLanguage:from,targetLanguage:oth(from)});
    for(const src of subset){
      if(!val(src).trim())continue;
      const out=(await engine.translate(val(src))).trim();if(!out)throw Error();
      translations.push([src,src.split('/').map(k=>k===from?oth(from):k).join('/'),out])
    }
   }catch{throw Error(T('Translation failed. Edit the second language manually.','Übersetzung fehlgeschlagen. Andere Sprache manuell bearbeiten.'))}
   finally{engine?.destroy()}
 }
 if(!translations.length)return;
 record();for(const [src,dest,value] of translations){set(draft,dest,value);delete pending[src]}
 persist();render(true);note(T('Translation added. Review both languages.','Übersetzung eingefügt. Prüfe beide Sprachen.'))
}
async function publish(){
 if(!ack||!dirty()||!diffs().length)return;
 const blank=diffs().find(x=>!String(x.b).trim());
 if(blank)throw Error(T('Empty field · ','Leeres Feld · ')+blank.title+' '+blank.loc);
 for(const id of quizIds())for(const [i,r] of val('quiz/'+id).entries())for(const l of ['en','de']){
  const row=r[l];
  if(![row.question,...row.options,row.explanation].every(v=>v.trim()))throw Error(labels()[id]+' · Lumi '+(i+1)+' · '+l.toUpperCase()+T(' has empty fields.',' enthält leere Felder.'))
 }
 const conflict=()=>Error(T('A newer version exists. Your draft is still here. Copy your edits before reloading.','Neuere Version vorhanden. Dein Entwurf bleibt hier. Kopiere deine Änderungen vor dem Neuladen.'));
 note(T('Checking the published version…','Veröffentlichte Version wird geprüft…'));
 if((await readRow()).revision!==rev)throw conflict();
 const next=clone(draft);
 for(const [id,file] of Object.entries(files)){
  note(T('Uploading video…','Video wird hochgeladen…'));
  if(!file.uploaded){
   await request('/storage/v1/object/station-films/'+file.name,'POST',file.file);
   file.uploaded=true
  }
  (next.media??={})[id]='assets/managed/'+file.name
 }
 note(T('Publishing…','Wird veröffentlicht…'));
 const rows=await request(rowURL+'&revision=eq.'+rev,'PATCH',{revision:rev+1,content:next},true,{Prefer:'return=representation'});
 if(rows.length!==1)throw conflict();
 rev=rows[0].revision;base=P.normalize(rows[0].content);draft=clone(base);
 cleanup();persist();view='edit';P.apply(base);renderHome();route(false);render();
 note(T('Published successfully. The website is up to date.','Veröffentlicht. Die Website ist aktuell.'))
}
dialog.addEventListener('focusin',ev=>{
 const el=ev.target;
 if(!el.dataset.path)return;
 el.dataset.start='yes';focusPath=el.dataset.path;
 if(tab==='lesson'||tab==='footer')point();
 if(page==='home'&&tab==='collection'){
   const i=ids.findIndex((id,j)=>[0,1,2].some(k=>cardPath(j,k,locale)===focusPath));
   if(i>=0)$('iframe')?.contentDocument?.querySelectorAll('#cards .card')[i]?.scrollIntoView({block:'center',behavior:'instant'});
   else point()
 }
});
dialog.addEventListener('input',ev=>{
 const el=ev.target,path=el.dataset.path;
 if(!path||busy)return;
 if(el.dataset.start){record();delete el.dataset.start}
 savePath(path,el.value);persist();
 el.closest('label').querySelector('small').textContent=val(path,base)!==el.value?T('Edited','Geändert'):'';
 clearTimeout(previewTimer);previewTimer=setTimeout(reflect,140)
});
dialog.addEventListener('change',ev=>{
 const el=ev.target;
 if(el.id==='ack'){ack=el.checked;status();return}
 if(el.id==='station'){chosen=el.value;q=0;render();return}
 if(el.id==='answer'){record();ensureQuiz();draft.quiz[chosen][q].answer=el.selectedIndex;persist()}
 if(el.id==='upload'){
  const file=el.files[0];if(!file)return;
  if(!file.size||file.size>25*1024*1024||!file.name.toLowerCase().endsWith('.mp4')||file.type&&file.type!=='video/mp4'){
    note(T('Choose an MP4 file up to 25 MB.','Wähle eine MP4-Datei bis 25 MB.'),true);el.value='';return
  }
  record();const id=current(),url=URL.createObjectURL(file);urls.add(url);
  files[id]={file,url,name:'cloud-'+id+'-'+crypto.randomUUID()+'.mp4'};persist();render(true)
 }
});
dialog.addEventListener('click',ev=>{
 const b=ev.target.closest('button[data-act]');if(!b||busy)return;
 const [act,arg]=b.dataset.act.split('/');
 if(act==='close')return hide();
 if(act==='login')return login();
 if(act==='menu'){dialog.classList.toggle('drawer');return}
 if(act==='undo'||act==='redo')return act==='undo'?restore(past,future):restore(future,past);
 if(act==='publish')return run(publish);
 if(act==='translate'||act==='alltranslations')return run(()=>translate(act==='alltranslations'));
 if(act==='revoke'){
   const email=members[Number(arg)].email;
   if(confirm(T('Remove access for ','Zugriff entfernen für ')+email+'?'))run(async()=>showMembers(await team('remove',email)));
   return
 }
 if(act==='exportOld'){
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([sessionStorage.getItem(key)],{type:'application/json'}));a.download='medical-robotics-draft.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return
 }
 if(act==='clearOld'){
   if(!confirm(T('Clear the previous draft?','Alten Entwurf löschen?')))return;
   oldDraft=false;persist()
 }
 if(act==='logout'){
   if(dirty()&&!confirm(T('Discard this unpublished draft and sign out?','Unveröffentlichten Entwurf verwerfen und abmelden?')))return;
   const token=session.access_token;
   fetch(cfg.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:cfg.publicKey,Authorization:'Bearer '+token}}).catch(()=>{});
   try{sessionStorage.removeItem(key)}catch{}
   cleanup();draft=base=session=null;manager=false;oldDraft=false;hide();
   const admin=document.querySelector('#station-admin');admin.title='Administration';admin.setAttribute('aria-label',admin.title);admin.style.boxShadow='';return
 }
 if(act==='discard'){
   if(!confirm(T('Discard all unpublished edits?','Alle unveröffentlichten Änderungen verwerfen?')))return;
   cleanup();draft=clone(base);persist()
 }
 if(act==='page'){if(ids.slice(0,4).includes(page))chosen=page;page=arg;tab=arg==='home'?'hero':'basics';q=0;if(page==='quiz'&&!quizIds().includes(chosen))chosen=quizIds()[0]}
 if(act==='tab')tab=arg;
 if(act==='lang')locale=arg;
 if(act==='question')q=Number(arg);
 if(act==='edit'||act==='preview'||act==='review'){view=act;ack=false}
 if(act==='mobile'||act==='desktop'){
   phone=act==='mobile';scale();point();
   for(const a of ['mobile','desktop'])$('[data-act="'+a+'"]').classList.toggle('on',a===act);
   return
 }
 if(act==='resetfilm'){record();clearFile(current());if(draft.media)delete draft.media[current()];persist()}
 if(act==='add'||act==='remove'){
   if(act==='remove'&&!confirm(T('Remove this question in both languages?','Frage in beiden Sprachen entfernen?')))return;
   record();ensureQuiz();const bank=draft.quiz[chosen];
   if(act==='add'){
    const empty=()=>({question:'',options:['','',''],explanation:''});
    q=bank.length;bank.push({name:bank[0].name,answer:0,en:empty(),de:empty()})
   }else{
    bank.splice(q,1);
    const updated={};for(const k of Object.keys(pending)){
      const p=k.split('/');if(p[0]==='quiz'&&p[1]===chosen){if(+p[2]===q)continue;if(+p[2]>q)p[2]--}
      updated[p.join('/')]=true
    }
    pending=updated
   }
   persist()
 }
 render(act==='lang')
});
const enter=()=>draft?render():login();
document.querySelector('#station-admin').onclick=enter;
const params=new URLSearchParams(location.search);
if(params.get('invite')==='1')login(true);
else if(['home',...ids].includes(params.get('edit')))enter();
})();

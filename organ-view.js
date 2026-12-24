/* Parametric teaching models. Mesh generation and depth-buffered rendering are
   local, so the viewer also runs without a GPU, CDN or network connection. */
window.OrganView=(()=>{
 const {sin,cos,PI,exp,max,min,hypot}=Math, TAU=2*PI;
 const clamp=(n,a,b)=>max(a,min(b,n));
 const palette=['#b34337','#ffab79','#da604c','#ffe1a1','#e14c3a','#5085ad','#dc6158','#f8997b','#f4bd96','#c55a46','#ffe1b3','#ae3a3b','#fbca9a','#f7a274','#cc3c34'];
 const rgb=palette.map(x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)));
 const text={
   kidney:[['Kidney','Niere'],
    [0,'Outer surface','Außenseite','The capsule covers the kidney. The indentation is where the vessels and renal pelvis meet the organ.','Die Kapsel umgibt die Niere. An der Einbuchtung liegen die Gefäße und das Nierenbecken.'],
    [1,'Cortex','Nierenrinde','This outer region contains the tiny filtering units called renal corpuscles.','Hier liegen die Nierenkörperchen, die das Blut filtern.'],
    [2,'Renal pyramids','Nierenpyramiden','Collecting ducts carry urine towards the tips of these structures in the medulla.','Sammelrohre leiten den Urin zu den Spitzen der Pyramiden im Nierenmark.'],
    [3,'Pelvis & ureter','Nierenbecken und Harnleiter','Urine collects in the renal pelvis and passes down the ureter to the bladder.','Urin sammelt sich im Nierenbecken und fließt durch den Harnleiter zur Blase.'],
    [4,'Renal artery','Nierenarterie','Blood flows from the aorta into the kidney.','Blut fließt von der Aorta zur Niere.'],
    [5,'Renal vein','Nierenvene','Blood leaves the kidney through this vein.','Das Blut verlässt die Niere über diese Vene.']],
   stomach:[['Stomach','Magen'],
    [6,'Stomach wall','Magenwand','Muscles in the wall mix food with digestive juices.','Muskeln in der Wand vermischen Nahrung mit Verdauungssäften.'],
    [7,'Gastric folds','Magenfalten','Folds in the lining flatten as the stomach fills.','Wenn sich der Magen füllt, werden die Falten flacher.'],
    [8,'Oesophagus','Speiseröhre','Muscle contractions move food from the throat to the stomach.','Muskelbewegungen transportieren Nahrung vom Rachen in den Magen.'],
    [9,'Outlet','Magenausgang','The pylorus controls the passage of stomach contents into the small intestine.','Der Magenpförtner regelt den Übergang des Mageninhalts in den Dünndarm.']],
   artery:[['Artery','Arterie'],
    [10,'Inner layer','Innenschicht','The thin intima lines the lumen, the channel that carries blood.','Die dünne Intima kleidet das Lumen aus, den Raum, durch den das Blut fließt.'],
    [11,'Muscle layer','Muskelschicht','Smooth muscle in the media can change the diameter of the vessel.','Die glatte Muskulatur der Media kann den Gefäßdurchmesser verändern.'],
    [12,'Outer layer','Außenschicht','Connective tissue supports the vessel and anchors it to surrounding tissues.','Bindegewebe stützt das Gefäß und verbindet es mit dem umliegenden Gewebe.']]
 };
 function geometry(type,cut){
   const points=[],faces=[];
   function mesh(id,n,m,fn){
     const base=points.length;
     for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
       const p=fn(i/n,j/m),k=points.length;
       points.push([...p.slice(0,3),id,p[3]??1,0,0,0]);
       if(i&&j)faces.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
     }
     // Vertex normals from neighbouring surface tangents.
     for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
       const k=base+j*(n+1)+i,p=points[k];
       const l=points[k-(i?1:0)],r=points[k+(i<n?1:0)],a=points[k-(j?n+1:0)],b=points[k+(j<m?n+1:0)];
       const x=r[0]-l[0],y=r[1]-l[1],z=r[2]-l[2],u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2];
       const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,d=hypot(nx,ny,nz)||1;
       p[5]=nx/d;p[6]=ny/d;p[7]=nz/d;
     }
   }
   function pipe(id,path){
     mesh(id,28,path.length-1,(u,v)=>{
       const i=Math.round(v*(path.length-1)),[x,y,z,r]=path[i],a=path[max(0,i-1)],b=path[min(path.length-1,i+1)];
       const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
       return [x-r*sin(angle)*cos(TAU*u),y+r*cos(angle)*cos(TAU*u),z+r*sin(TAU*u)]
     })
   }
   if(type==='kidney'){
     const shape=(x,y)=>[66*x-36*max(x,0)**2*exp(-y*y*10)-12+8*y*y,94*y-6];
     mesh(0,96,60,(u,v)=>{
       const t=cut?PI*(1+u):TAU*u,b=(v-.5)*PI;
       return [...shape(cos(t)*cos(b),sin(b)),40*sin(t)*cos(b),.96+.04*cos(17*b)]
     });
     const edge=(t,r)=>{const [x,y]=shape(cos(t),sin(t));return [-4+r*(x+4),-6+r*(y+6)]};
     if(cut){
       mesh(1,180,48,(u,r)=>[...edge(TAU*u,r),0,r>.95?.76:1+.03*sin(u*314)*cos(r*78)]);
       for(let j=0;j<8;j++){
         const a=.76+j*(TAU-1.52)/7;
         mesh(2,34,13,(u,v)=>{
           const t=a+(u-.5)*(.19+.425*v);
           return [...edge(t,.29+.04*cos(u*TAU)+v*(.50-.08*cos(u*TAU))),.35,.96+.055*sin(u*50)+.06*v]
         });
         const [x,y]=edge(a,.31),[xx,yy]=edge(a,.21);
         pipe(3,[[x,y,.6,6],[xx,yy,1,3],[-1,-5+yy*.43,1,4],[9,-4,1,6]]);
       }
       mesh(3,40,28,(u,v)=>[5+17*cos(u*TAU)*sin(v*PI),-3+18*cos(v*PI),1+5*sin(u*TAU)*sin(v*PI)])
     }
     pipe(3,[[4,-4,0,11],[19,0,-1,8],[38,6,-3,6],[58,19,-6,5],[64,48,-6,4.7],[64,98,-6,4.7]]);
     pipe(4,[[9,-13,0,6],[32,-19,2,7],[66,-22,1,6.6],[98,-27,1,6.6]]);
     pipe(5,[[12,-6,4,6],[29,-6,8,7.2],[61,-7,11,7.6],[97,-4,12,7.6]]);
   }else if(type==='stomach'){
     // Consecutive left and right wall landmarks, from inlet to outlet.
     const rows=[[-23,-103,2,-103],[-23,-72,2,-72],[-23,-54,5,-54],[-21,-43,26,-72],[-17,-29,66,-69],[-10,-17,90,-40],[-6,-4,93,0],[-8,10,78,43],[-17,21,49,71],[-33,22,10,84],[-46,16,-25,77],[-54,12,-53,54],[-63,11,-68,37],[-79,15,-77,36],[-94,26,-86,43]];
     const at=(t,c)=>{
       const i=min(rows.length-2,Math.floor(t)),f=t-i;
       const a=rows[max(0,i-1)][c],b=rows[i][c],d=rows[i+1][c],e=rows[min(rows.length-1,i+2)][c];
       return b+.5*f*(d-a+f*(2*a-5*b+4*d-e+f*(3*(b-d)+e-a)))
     };
     function wall(theta,t,inner){
       const x=at(t,0),y=at(t,1),dx=at(t,2)-x,dy=at(t,3)-y,r=hypot(dx,dy)/2;
       const fold=inner?sin(24*theta+.8*sin(1.7*t)+.4*sin(theta*7+t*4)):0;
       const f=inner?1-(3.5+1.6*fold*min(r/28,1))/r:1;
       return [x+dx*(1+f*cos(theta))/2,y+dy*(1+f*cos(theta))/2,min(39,r)*sin(theta)*f,.98-.07*fold];
     }
     for(const [id,a,b] of [[8,0,2],[6,2,12.5],[9,12.5,14]]){
       mesh(id,72,48,(u,v)=>wall((cut?PI*(1+u):TAU*u),a+v*(b-a),false));
       mesh(id===6?7:id,108,58,(u,v)=>wall((cut?PI*(1+u):TAU*u),a+v*(b-a),true));
       if(cut)for(const theta of [0,PI])mesh(id,3,55,(u,v)=>{
         const t=a+v*(b-a),p=wall(theta,t,false),q=wall(theta,t,true);
         return [p[0]+u*(q[0]-p[0]),p[1]+u*(q[1]-p[1]),0,1.22];
       });
     }
   }else{
     const point=(u,t,r,tint=1)=>{
       const a=cut?PI*(1+u):TAU*u;
       return [r*cos(a)+12*sin(t*3-1.5),166*t-83,r*sin(a),tint];
     };
     for(const [id,start,end] of [[10,36,39],[11,39,54],[12,54,60]]){
       if(id===10||id===12)mesh(id,80,40,(u,t)=>point(u,t,id===10?start:end,id===10?.87:1+.035*sin(95*t+18*u)));
       for(const t of [0,1])mesh(id,90,4,(u,v)=>point(u,t,start+v*(end-start)));
       if(cut)for(const u of [0,1])mesh(id,6,80,(v,t)=>point(u,t,start+v*(end-start),id===11?1+.08*sin(140*t):1));
     }
   }
   return {points,faces};
 }
 function render(canvas,model,yaw,pitch,zoom,selected){
   const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d'),image=ctx.createImageData(w,h);
   const pixels=image.data,depth=new Float32Array(w*h).fill(-1e5),pick=new Uint8Array(w*h).fill(255);
   const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch),size=min(w/250,h/245)*zoom;
   const projected=model.points.map(([x,y,z,id,t,nx,ny,nz])=>{
     const dx=x*cy+z*sy,dz=z*cy-x*sy;
     const a=nx*cy+nz*sy,b=nz*cy-nx*sy,c=ny*cp-b*sp,d=b*cp+ny*sp,flip=d<0?-1:1;
     const light=max(0,(-.43*a-.55*c+.71*d)*flip),shine=max(0,(-.25*a-.29*c+.92*d)*flip);
     return [w/2+size*dx,h/2+size*(y*cp-dz*sp),dz*cp+y*sp,id,t*(.55+.58*light),53*shine**25]
   });
   const faces=model.faces;
   for(let i=0;i<faces.length;i+=3){
     const a=projected[faces[i]],b=projected[faces[i+1]],c=projected[faces[i+2]];
     const u=b[0]-a[0],v=b[1]-a[1],s=c[0]-a[0],t=c[1]-a[1],d=u*t-v*s;
     if(Math.abs(d)<.00001)continue;
     const id=a[3],base=rgb[id],dim=selected==null||id===selected?1:.6;
     const x0=max(0,Math.ceil(min(a[0],b[0],c[0]))),x1=min(w-1,max(a[0],b[0],c[0]));
     const y0=max(0,Math.ceil(min(a[1],b[1],c[1]))),y1=min(h-1,max(a[1],b[1],c[1]));
     for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
       const dx=x-a[0],dy=y-a[1],p=(dx*t-dy*s)/d,q=(dy*u-dx*v)/d,r=1-p-q;
       if(p<-.00001||q<-.00001||r<-.00001)continue;
       const z=r*a[2]+p*b[2]+q*c[2],k=y*w+x;
       if(z<depth[k])continue;
       depth[k]=z;pick[k]=id;
       const illum=dim*(r*a[4]+p*b[4]+q*c[4]),spec=r*a[5]+p*b[5]+q*c[5];
       pixels[k*4]=base[0]*illum+spec;pixels[k*4+1]=base[1]*illum+spec;pixels[k*4+2]=base[2]*illum+spec;pixels[k*4+3]=255;
     }
   }
   ctx.putImageData(image,0,0);
   return pick;
 }
 function mount(box,initial,T){
   const language=T(0,1);
   let type=initial,yaw,pitch,size,cut=true,selected=null,scene,map,frame;
   const $=s=>box.querySelector(s);
   box.innerHTML='<div class="xp-tabs">'+Object.entries(text).map(([k,v])=>'<button data-type="'+k+'">'+v[0][language]+'</button>').join('')+'</div><div class="xp-stage"><div><div class="xp-canvas"><canvas width="840" height="700" tabindex="0"></canvas><div class="xp-angles"><button data-turn="-1">↶</button><button data-turn="1">↷</button><button data-zoom="-1">−</button><button data-zoom="1">+</button><button data-fit>'+T('Reset','Zurücksetzen')+'</button></div></div><p class="xp-note">'+T('Drag or use arrow keys to rotate. Tap a structure to identify it.','Ziehe oder nutze die Pfeiltasten zum Drehen. Tippe auf eine Struktur, um sie zu bestimmen.')+'</p></div><div><div class="xp-tabs"><button data-view="full">'+T('Outside','Außen')+'</button><button data-view="cut">'+T('Cutaway','Schnitt')+'</button></div><div class="xp-fact" role="status"></div><div class="xp-legend"></div></div></div><small>'+T('Schematic teaching models. Shapes, layers and sizes are simplified.','Schematische Lernmodelle. Formen, Schichten und Größen sind vereinfacht.')+'</small>';
   const canvas=$('canvas');
   function paint(){
     cancelAnimationFrame(frame);
     frame=requestAnimationFrame(()=>{if(canvas.isConnected)map=render(canvas,scene,yaw,pitch,size,selected)});
   }
   function describe(id){
     const part=text[type].slice(1).find(p=>p[0]===id);
     selected=part?id:null;
     box.querySelectorAll('[data-part-id]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.partId===selected));
     $('.xp-fact').textContent=part?part[3+language]:T('Select a colour to explore its function.','Wähle eine Farbe, um ihre Funktion zu entdecken.');
     if(part){
       const label=document.createElement('strong');label.textContent=part[1+language];
       $('.xp-fact').prepend(label,document.createElement('br'));
     }
     $('.xp-stage .xp-note').hidden=!!part;
     paint();
   }
   function reset(){yaw=type==='artery'?-.45:-.19;pitch=type==='artery'?-.45:-.12;size=1;describe(null)}
   function setup(){
     scene=geometry(type,cut);
     box.querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===type));
     box.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.view==='cut')===cut));
     canvas.setAttribute('aria-label',text[type][0][language]+' 3D');
     const legend=$('.xp-legend');legend.replaceChildren();
     for(const [id,en,de] of text[type].slice(1)){
       if(!cut&&[1,2,7,10,11].includes(id))continue;
       const b=document.createElement('button');b.dataset.partId=id;b.textContent=T(en,de);
       b.style.setProperty('--swatch',palette[id]);b.onclick=()=>describe(selected===id?null:id);legend.append(b);
     }
     reset();
   }
   function turn(x,y){yaw+=x;pitch=clamp(pitch+y,-1.56,1.56);paint()}
   function scale(dir){size=clamp(size+dir*.2,.65,1.85);paint()}
   box.querySelectorAll('[data-turn]').forEach(b=>{b.setAttribute('aria-label',+b.dataset.turn<0?T('Turn left','Nach links'):T('Turn right','Nach rechts'));b.onclick=()=>turn(.35*b.dataset.turn,0)});
   box.querySelectorAll('[data-zoom]').forEach(b=>{b.setAttribute('aria-label',+b.dataset.zoom<0?T('Zoom out','Verkleinern'):T('Zoom in','Vergrößern'));b.onclick=()=>scale(+b.dataset.zoom)});
   box.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{type=b.dataset.type;setup()});
   box.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{cut=b.dataset.view==='cut';setup()});
   $('[data-fit]').onclick=reset;
   let drag;
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}};
   canvas.onpointermove=e=>{
     if(!drag||drag.id!==e.pointerId)return;
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
     if(!drag.moved&&hypot(dx,dy)<4)return;
     drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:true};turn(dx/90,-dy/90);
   };
   canvas.onpointerup=e=>{
     if(drag&&!drag.moved&&map){
       const r=canvas.getBoundingClientRect();
       describe(map[Math.floor((e.clientY-r.top)*canvas.height/r.height)*canvas.width+Math.floor((e.clientX-r.left)*canvas.width/r.width)]);
     }
     drag=null;
   };
   canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
   canvas.onkeydown=e=>{
     const keys={ArrowUp:[0,.2],ArrowDown:[0,-.2],ArrowLeft:[-.2,0],ArrowRight:[.2,0]};
     if(keys[e.key]){e.preventDefault();turn(...keys[e.key])}
     if(['+','=','-'].includes(e.key))scale(e.key==='-'?-1:1);
   };
   setup();
 }
 return {mount};
})();

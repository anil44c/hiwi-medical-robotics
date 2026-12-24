/* Attributed reference surfaces and separate parametric teaching diagrams.
   The depth-buffered viewer runs locally, including offline after saving a copy. */
window.OrganView=(()=>{
 const {sin,cos,PI,exp,max,min,hypot}=Math, TAU=2*PI;
 const clamp=(n,a,b)=>max(a,min(b,n));
 const palette=['#b34337','#ffab79','#da604c','#ffe1a1','#e14c3a','#5085ad','#dc6158','#f8997b','#f4bd96','#c55a46','#ffe1b3','#ae3a3b','#fbca9a','#f7a274','#cc3c34'];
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
 const groups=[
   ['Circulation & breathing','Kreislauf und Atmung','heart','lungs','artery'],
   ['Digestion','Verdauung','stomach','liver','gallbladder','pancreas','small','large'],
   ['Urinary & immune systems','Harn- und Immunsystem','kidney','spleen'],
   ['Brain & senses','Gehirn und Sinne','brain','eye']
 ];
 const chapter={
   kidney:'25-3-gross-anatomy-of-the-kidney',stomach:'23-4-the-stomach',artery:'20-1-structure-and-function-of-blood-vessels',
   lungs:'22-2-the-lungs',heart:'19-1-heart-anatomy',brain:'13-2-the-central-nervous-system',eye:'14-1-sensory-perception',
   spleen:'21-1-anatomy-of-the-lymphatic-and-immune-systems'
 };
 const internal=new Set([1,2,7,10,11]);
 function organ(key,en,de,parts){
   text[key]=[[en,de],...parts.map(([id,color,a,b,c,d,inside])=>{
     palette[id]=color;
     if(inside)internal.add(id);
     return [id,a,b,c,d]
   })];
   if(!chapter[key])chapter[key]=['small','large'].includes(key)?'23-5-the-small-and-large-intestines':'23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder';
 }
 organ('heart','Heart','Herz',[
  [15,'#bc4342','Heart muscle','Herzmuskel','Muscle contractions pump blood. The left ventricle has a thicker wall.','Der Muskel pumpt Blut. Die linke Kammer hat eine dickere Wand.'],
  [16,'#749bc6','Right atrium','Rechter Vorhof','Receives blood returning from the body.','Hier kommt Blut aus dem Körper an.',1],
  [17,'#406aa0','Right ventricle','Rechte Kammer','Pumps blood to the lungs.','Pumpt Blut zur Lunge.',1],
  [18,'#fc9078','Left atrium','Linker Vorhof','Receives oxygen-rich blood from the lungs.','Hier kommt sauerstoffreiches Blut aus der Lunge an.',1],
  [19,'#9b253c','Left ventricle','Linke Kammer','Pumps blood into the aorta.','Pumpt Blut in die Aorta.',1],
  [20,'#eb5341','Aorta','Aorta','Carries blood from the left ventricle to the body.','Leitet Blut aus der linken Kammer in den Körper.'],
  [21,'#537cb7','Pulmonary arteries','Lungenarterien','Carry blood from the right ventricle towards the lungs.','Bringen Blut aus der rechten Kammer zur Lunge.'],
  [63,'#ef7850','Coronary arteries','Herzkranzarterien','Supply the heart muscle with oxygen-rich blood.','Versorgen den Herzmuskel mit sauerstoffreichem Blut.'],
  [64,'#ffd9a3','Atrioventricular valves','Segelklappen','Prevent blood flowing back into the atria when the ventricles contract.','Verhindern beim Zusammenziehen der Kammern den Rückfluss in die Vorhöfe.',1],
  [22,'#76a4ce','Venae cavae','Hohlvenen','Return blood from the body to the right atrium.','Leiten Blut aus dem Körper zum rechten Vorhof.']
 ]);
 organ('lungs','Lungs','Lunge',[
  [23,'#d96f74','Right lung','Rechte Lunge','On your left in the front view. Its three lobes contain tiny air sacs for gas exchange.','In der Vorderansicht links im Bild. In den drei Lappen findet der Gasaustausch in den Lungenbläschen statt.'],
  [24,'#ed9290','Left lung','Linke Lunge','Has two lobes and an indentation that makes room for the heart.','Hat zwei Lappen und eine Einbuchtung für das Herz.'],
  [25,'#edbe94','Trachea','Luftröhre','Cartilage supports this airway as air passes to and from the lungs.','Knorpel hält diesen Atemweg offen.'],
  [26,'#ffdea4','Bronchi','Bronchien','Branching airways distribute air in each lung.','Verzweigte Luftwege verteilen die Luft in der Lunge.']
 ]);
 organ('liver','Liver','Leber',[
  [27,'#a6443c','Right lobe','Rechter Leberlappen','The larger lobe. Liver cells process nutrients and produce bile.','Der größere Lappen. Leberzellen verarbeiten Nährstoffe und bilden Galle.'],
  [28,'#bf5d4c','Left lobe','Linker Leberlappen','Extends towards the stomach. Like the right lobe, it stores energy as glycogen.','Reicht zum Magen. Wie der rechte Lappen speichert er Energie als Glykogen.'],
  [29,'#91ac41','Bile ducts','Gallengänge','Collect bile from the liver and conduct it towards the small intestine.','Sammeln Galle und leiten sie zum Dünndarm.'],
  [30,'#719234','Gallbladder','Gallenblase','Stores bile on the underside of the liver.','Speichert Galle an der Unterseite der Leber.']
 ]);
 organ('gallbladder','Gallbladder','Gallenblase',[
  [31,'#739343','Muscular wall','Muskelwand','Contracts to release stored bile.','Zieht sich zusammen und gibt gespeicherte Galle ab.'],
  [32,'#b4c85e','Mucosa','Schleimhaut','Absorbs water and concentrates bile.','Entzieht der Galle Wasser und konzentriert sie.',1],
  [33,'#89ab51','Cystic duct','Gallenblasengang','Bile can pass into or out of the gallbladder through this duct.','Durch diesen Gang fließt Galle in die Gallenblase oder aus ihr heraus.']
 ]);
 organ('pancreas','Pancreas','Bauchspeicheldrüse',[
  [34,'#e99852','Head','Kopf','Fits into the curve of the duodenum, the first part of the small intestine.','Liegt im Bogen des Zwölffingerdarms am Anfang des Dünndarms.'],
  [35,'#f1af57','Body','Körper','The gland behind the stomach makes digestive enzymes and hormones such as insulin.','Die Drüse hinter dem Magen bildet Verdauungsenzyme und Hormone wie Insulin.'],
  [36,'#ffcc7b','Tail','Schwanz','The narrow end extends towards the spleen.','Das schmale Ende reicht in Richtung Milz.'],
  [37,'#fff0bb','Pancreatic duct','Bauchspeicheldrüsengang','Carries digestive juice to the duodenum.','Leitet Verdauungssaft in den Zwölffingerdarm.',1]
 ]);
 organ('spleen','Spleen','Milz',[
  [38,'#874567','Capsule','Kapsel','A layer of connective tissue encloses the spleen.','Eine Schicht aus Bindegewebe umhüllt die Milz.'],
  [39,'#b34455','Red pulp','Rote Pulpa','Filters blood and removes old red blood cells.','Filtert Blut und entfernt alte rote Blutkörperchen.',1],
  [40,'#f7d9bb','White pulp','Weiße Pulpa','Clusters of immune cells help recognise germs in the blood.','Gruppen von Immunzellen helfen, Erreger im Blut zu erkennen.',1],
  [41,'#cd4444','Splenic artery','Milzarterie','Supplies the spleen with blood.','Versorgt die Milz mit Blut.'],
  [42,'#5279ae','Splenic vein','Milzvene','Drains blood towards the portal vein.','Führt Blut in Richtung Pfortader ab.']
 ]);
 organ('small','Small intestine','Dünndarm',[
  [43,'#df8059','Duodenum','Zwölffingerdarm','Receives food from the stomach, bile and pancreatic juice.','Nimmt den Speisebrei aus dem Magen, Galle und Bauchspeichel auf.'],
  [44,'#ef9577','Jejunum','Leerdarm','Absorbs much of the digested food.','Nimmt einen großen Teil der Nährstoffe auf.'],
  [45,'#d97870','Ileum','Krummdarm','Absorbs vitamin B12 and bile salts and joins the large intestine.','Nimmt Vitamin B12 und Gallensalze auf und mündet in den Dickdarm.'],
  [46,'#ffcc9a','Inner folds','Schleimhautfalten','Folds increase the surface available for absorption.','Falten vergrößern die Fläche zur Aufnahme von Nährstoffen.',1]
 ]);
 organ('large','Large intestine','Dickdarm',[
  [47,'#d87452','Caecum','Blinddarm','Receives contents from the end of the small intestine.','Nimmt den Darminhalt aus dem Dünndarm auf.'],
  [48,'#ec915f','Ascending colon','Aufsteigender Dickdarm','Carries contents up the right side of the body and absorbs water.','Transportiert den Inhalt rechts nach oben und nimmt Wasser auf.'],
  [49,'#efa56d','Transverse colon','Querdarm','Runs across the upper abdomen and absorbs water and salts.','Verläuft quer durch den Oberbauch und nimmt Wasser und Salze auf.'],
  [50,'#df8057','Descending colon','Absteigender Dickdarm','Runs down the left side of the body.','Verläuft auf der linken Körperseite nach unten.'],
  [51,'#c96151','Sigmoid colon & rectum','Sigma und Mastdarm','The S-shaped sigmoid leads into the rectum, which stores stool.','Das S-förmige Sigma führt in den Mastdarm, der Stuhl speichert.'],
  [52,'#ffcc92','Inner lining','Schleimhaut','Absorbs water and secretes mucus.','Nimmt Wasser auf und gibt Schleim ab.',1]
 ]);
 organ('brain','Brain','Gehirn',[
  [53,'#e39686','Cerebrum','Großhirn','Supports thinking, sensation and voluntary movement.','Ermöglicht Denken, Sinneswahrnehmung und bewusste Bewegung.'],
  [54,'#bc685f','Cerebellum','Kleinhirn','Helps coordinate movement and balance.','Hilft, Bewegung und Gleichgewicht zu koordinieren.'],
  [55,'#eeae73','Brainstem','Hirnstamm','Links the brain to the spinal cord and helps regulate breathing.','Verbindet Gehirn und Rückenmark und hilft, die Atmung zu steuern.'],
  [56,'#ffe0ab','Corpus callosum','Balken','A bundle of fibres connects the two cerebral hemispheres.','Ein Bündel von Nervenfasern verbindet die beiden Großhirnhälften.',1]
 ]);
 organ('eye','Eye','Auge',[
  [57,'#e7ded2','Sclera','Lederhaut','The tough outer layer protects the eyeball.','Die feste äußere Schicht schützt den Augapfel.'],
  [58,'#44978c','Iris','Regenbogenhaut','Changes pupil size to control how much light enters.','Steuert über die Pupillengröße den Lichteinfall.'],
  [59,'#85c4de','Lens','Linse','Helps focus light on the retina.','Hilft, Licht auf der Netzhaut zu bündeln.',1],
  [60,'#e77850','Retina','Netzhaut','Light-sensitive cells convert light into nerve signals.','Lichtempfindliche Zellen wandeln Licht in Nervensignale um.',1],
  [61,'#f1bb6a','Optic nerve','Sehnerv','Carries visual signals towards the brain.','Überträgt Sehsignale zum Gehirn.'],
  [62,'#a3d8e6','Cornea','Hornhaut','The clear front of the eye bends incoming light.','Die durchsichtige Vorderseite des Auges bricht einfallendes Licht.']
 ]);
 // Atlas meshes are derived from BodyParts3D and HuBMAP, see the per-organ credit in the viewer.
 const sources={
   lungs:['Lung','1.2',2022,'787.FWXN.723'],brain:['Brain','1.3',2023,'929.XKCL.339'],
   liver:['Liver','1.2',2024,'896.WMSL.867'],small:['Small Intestine','1.2',2024,'789.XTDK.794'],
   large:['Large Intestine','1.3',2024,'487.ZKSN.693'],pancreas:['Pancreas','1.3',2024,'396.QWWJ.639'],
   kidney:['Kidney, Male, Right','1.3',2024,'364.QTSC.334']
 };
 const parts=new Map(Object.values(text).flatMap(rows=>rows.slice(1).map(row=>[row[0],row])));
 for(const [id,col,...labels] of [
   [65,'#d95140','Ascending aorta','Aufsteigende Aorta','Blood from the left ventricle enters this first part of the aorta.','Blut aus der linken Herzkammer fließt in diesen ersten Teil der Aorta.'],
   [66,'#b43339','Aortic arch','Aortenbogen','The arch curves backwards and to the left above the heart.','Der Bogen zieht über dem Herzen nach hinten und links.'],
   [67,'#d26b55','Descending aorta','Absteigende Aorta','Carries blood down through the chest towards the abdomen.','Leitet Blut durch den Brustkorb in Richtung Bauch.'],
   [68,'#ed9071','Arterial branches','Arterienäste','These branches supply the head, neck and arms.','Diese Äste versorgen Kopf, Hals und Arme.'],
   [69,'#e78576','Pulmonary veins','Lungenvenen','Return oxygen-rich blood from the lungs to the left atrium.','Führen sauerstoffreiches Blut aus der Lunge zum linken Vorhof.'],
   [70,'#91405d','Spleen','Milz','Filters blood, removes old red blood cells and supports the immune response.','Filtert Blut, entfernt alte rote Blutkörperchen und unterstützt die Immunabwehr.'],
   [71,'#e8ae63','Renal hilum','Nierenhilus','Vessels and the renal pelvis pass through this opening on the inner side of the kidney.','An dieser Stelle der Niereninnenseite verlaufen Blutgefäße und Nierenbecken.'],
   [72,'#a8433c','Right liver segments','Rechte Lebersegmente','The larger functional division. Liver cells process nutrients and make bile.','Der größere funktionelle Anteil. Leberzellen verarbeiten Nährstoffe und bilden Galle.'],
   [73,'#c86550','Left liver segments','Linke Lebersegmente','These segments extend towards the stomach and help store energy as glycogen.','Diese Segmente reichen zum Magen und speichern Energie als Glykogen.'],
   [74,'#873038','Caudate lobe','Schwanzlappen','A small lobe on the back of the liver, near the inferior vena cava.','Ein kleiner Lappen an der Rückseite der Leber nahe der unteren Hohlvene.'],
   [75,'#df8a66','Quadrate lobe','Quadratischer Lappen','On the underside of the liver beside the gallbladder bed.','Liegt an der Unterseite der Leber neben dem Gallenblasenbett.'],
   [76,'#eab485','Falciform ligament','Sichelband','A fold of the peritoneum connects the liver to the front abdominal wall and diaphragm.','Eine Bauchfellfalte verbindet die Leber mit der vorderen Bauchwand und dem Zwerchfell.'],
   [78,'#ac4336','Liver capsule','Leberkapsel','A layer of connective tissue covers most of the liver.','Eine Bindegewebsschicht umgibt einen Großteil der Leber.'],
   [77,'#bc594b','Appendix','Wurmfortsatz','A narrow pouch attached to the caecum. Its wall contains immune tissue.','Ein schmaler Fortsatz des Blinddarms. Seine Wand enthält lymphatisches Gewebe.']
 ]){
   palette[id]=col;parts.set(id,[id,...labels]);
 }
 const gut=t=>t==='small'||t==='large'||t==='both';
 // The intestinal surfaces share a single origin and isotropic scale in atlas space.
 Object.assign(palette,{43:'#d16c50',44:'#ee9384',45:'#da6d74',47:'#c66b42',48:'#e58c54',49:'#efa264',50:'#da8051',51:'#bf6045',77:'#a95742',79:'#e49d38',80:'#9d4942'});
 parts.set(51,[51,'Sigmoid colon','Sigma','This S-shaped section leads from the descending colon to the rectum.','Dieser S-förmige Abschnitt verbindet den absteigenden Dickdarm mit dem Mastdarm.']);
 parts.set(79,[79,'Ileocecal valve','Ileozäkalklappe','Here the ileum opens into the caecum. The valve helps prevent backflow into the small intestine.','Hier mündet der Krummdarm in den Blinddarm. Die Klappe hemmt den Rückfluss in den Dünndarm.']);
 parts.set(80,[80,'Rectum','Mastdarm','The rectum stores stool before it passes into the anal canal.','Der Mastdarm speichert den Stuhl vor der Weitergabe in den Analkanal.']);
 const layers={
   heart:[[15,20,21,22,63,69],[16,17,18,19,20,21,22,69]],
   lungs:[[23,24,25,26],[25,26]],
   kidney:[[0,71],[1,2]],
   liver:[[78,76],[72,73,74,75]],
   eye:[[57,58,61,62,59],[58,59,60,61]]
 };
 const rgb=palette.map(x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)));
 const views={small:[.31,.045],large:[-.2,.0],both:[.055,-.035],brain:[-1.18,.03],pancreas:[-.18,-.34],heart:[-.2,.04],eye:[-.57,.04],liver:[-.15,-.17],spleen:[.27,-.28],kidney:[-.48,.02],gallbladder:[.55,0],artery:[-.6,.07]};
 const assets=new Map();
 async function atlas(type){
   if(assets.has(type))return assets.get(type);
   if(type==='both'){
     const [a,b]=await Promise.all([atlas('small'),atlas('large')]);
     const faces=new Uint32Array(a.faces.length+b.faces.length);
     faces.set(a.faces);
     for(let i=0;i<b.faces.length;i++)faces[a.faces.length+i]=b.faces[i]+a.points.length;
     const preview=new Uint32Array(a.preview.length+b.preview.length);
     preview.set(a.preview);
     for(let i=0;i<b.preview.length;i++)preview[a.preview.length+i]=b.preview[i]+a.points.length;
     return {type,points:a.points.concat(b.points),faces,preview,ids:a.ids.concat(b.ids)};
   }
   const res=await fetch('atlas/'+type+(gut(type)?'-v2.bin':'.bin'));
   if(!res.ok)throw Error('Atlas '+res.status);
   const data=await res.arrayBuffer(),dv=new DataView(data);
   if(dv.getUint32(0)!==0x414e3031)throw Error('Atlas data');
   const points=[],faces=[],ids=new Set(),preview=[];
   let offset=4;
   while(offset<data.byteLength){
     const id=dv.getUint16(offset,true),n=dv.getUint16(offset+2,true),m=dv.getUint32(offset+4,true);
     offset+=8;ids.add(id);
     const start=points.length,xyz=new Int16Array(data,offset,n*3);offset+=n*6;
     for(let i=0;i<xyz.length;i+=3)points.push([xyz[i]/300,xyz[i+1]/300,xyz[i+2]/300,id,1,0,0,0]);
     const tri=new Uint16Array(data,offset,m*3);offset+=m*6;
     if(gut(type)){
       // Each intestinal patch stores four equal blocks from midpoint subdivision.
       // Reconnect the three parent corners for the low-cost drag preview.
       const step=tri.length/4;
       for(let i=0;i<step;i+=3)preview.push(start+tri[i],start+tri[i+step],start+tri[i+2*step]);
     }
     for(let i=0;i<tri.length;i+=3){
       const a=start+tri[i],b=start+tri[i+1],c=start+tri[i+2];faces.push(a,b,c);
       const p=points[a],q=points[b],r=points[c];
       const u=q[0]-p[0],v=q[1]-p[1],w=q[2]-p[2],x=r[0]-p[0],y=r[1]-p[1],z=r[2]-p[2];
       const nx=v*z-w*y,ny=w*x-u*z,nz=u*y-v*x;
       const inv=1/Math.sqrt(hypot(nx,ny,nz)||1);
       for(const t of [p,q,r]){t[5]+=nx*inv;t[6]+=ny*inv;t[7]+=nz*inv}
     }
     for(let i=start;i<points.length;i++){
       const p=points[i],len=hypot(p[5],p[6],p[7])||1;
       p[5]/=len;p[6]/=len;p[7]/=len;
       if(gut(type)){
         const [x,y,z]=p;
         p[4]=1+.018*sin(.26*x+.14*y+sin(z))+.012*cos(.61*z+.47*y)+.007*sin(x*2.7+z*2.1+y);
       }
     }
   }
   const model={points,faces:new Uint32Array(faces),ids:[...ids].sort((a,b)=>a-b),type};
   if(preview.length)model.preview=new Uint32Array(preview);
   if(assets.size>=3)assets.delete(assets.keys().next().value);
   assets.set(type,model);return model
 }
 function geometry(type,cut){
   const points=[],faces=[];
   function mesh(id,n,m,fn){
     const base=points.length;
     for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
       const p=fn(i/n,j/m),k=points.length;
       points.push([...p.slice(0,3),typeof id==='function'?id(j/m):id,p[3]??1,0,0,0]);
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
   // Smooth variable-width sweeps. A cut exposes the lumen and the thickness of its wall.
   function sweep(id,path,inside=0,ripple=0,steps=8){
     const n=(path.length-1)*steps,rows=[];
     for(let i=0;i<=n;i++){
       const t=i/steps,j=min(path.length-2,Math.floor(t)),f=t-j;
       rows.push(path[j].map((b,k)=>{
         const a=path[max(0,j-1)][k],c=path[j+1][k],d=path[min(path.length-1,j+2)][k];
         return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)));
       }));
     }
     const section=(u,v,q)=>{
       const i=Math.round(v*n),[x,y,z,r]=rows[i],a=rows[max(0,i-1)],b=rows[min(n,i+1)];
       const angle=Math.atan2(b[1]-a[1],b[0]-a[0]),t=cut&&inside?PI*(1+u):TAU*u;
       const s=r*q*(1+ripple*cos(v*TAU*(path.length-1)*1.6));
       return [x-s*sin(angle)*cos(t),y+s*cos(angle)*cos(t),z+s*sin(t)]
     };
     mesh(id,24,n,(u,v)=>section(u,v,1));
     if(cut&&inside){
       mesh(inside,24,n,(u,v)=>section(u,v,.67+.055*cos(v*TAU*(path.length-1)*3)));
       for(const side of [0,1])mesh(id,2,n,(u,v)=>[...section(side,v,.6+.4*u),1.18]);
     }
   }
   function oval(id,x,y,z,w,h,d,angle=0,half=false,warp=(x,y,z)=>[x,y,z],quality=48){
     const co=cos(angle),si=sin(angle);
     const pt=(a,r,t)=>{
       const [p,q,b,col]=warp(r*cos(a),r*sin(a),t);
       return [x+w*p*co-h*q*si,y+h*q*co+w*p*si,z+d*b,col]
     };
     mesh(id,quality,quality/2,(u,v)=>{
       const theta=(.00001+.99998*(half?v*.5:v))*PI;
       return pt(TAU*u,sin(theta),-cos(theta))
     });
     if(half)mesh(id,quality,10,(u,v)=>pt(TAU*u,v,0));
   }
   if(type==='heart'){
     sweep(22,[[-65,-91,-13,11],[-64,-25,-14,11],[-62,21,-14,11],[-60,63,-12,10]]);
     sweep(20,[[17,0,-12,15],[0,-43,-15,14],[-9,-77,-15,14],[1,-92,-15,14],[25,-94,-16,14],[44,-82,-24,13],[48,-35,-42,12]]);
     for(let j=0;j<3;j++)pipe(20,[[-4+13*j,-88,-17,5],[-10+15*j,-111,-17,4.7]]);
     sweep(21,[[-23,13,-1,12],[-15,-31,5,13],[13,-60,2,12],[53,-67,-10,9],[83,-66,-12,9]]);
     sweep(21,[[10,-56,-9,10],[-45,-59,-23,9],[-82,-60,-24,9]]);
     oval(15,1,16,0,74,79,49,-.41,cut,(x,y,z)=>[x*(1-.35*y),y+.08*x,z]);
     if(cut){
       for(const [id,x,y,w,h,t] of [[16,-48,-15,28,25,-.2],[17,-26,34,25,41,-.66],[18,29,-17,30,22,.12],[19,27,42,21,42,-.45]]){
         oval(id,x,y,0,w,h,4,t,false,(x,y,z)=>[x*(1-.18*y),y,z,.77+.28*z])
       }
       for(const x of [-43,28])for(const dir of [-1,1])pipe(64,[[x+dir*15,1,6,3],[x+dir*6,12,6,1]]);
     }else{
       sweep(63,[[5,-37,39,3],[-13,-5,48,3],[-9,24,49,2.7],[10,56,44,2],[29,82,32,1]]);
       sweep(63,[[-11,14,48,2],[-32,21,43,2],[-43,34,34,1]]);
     }
   }
   if(type==='lungs'){
     for(const side of [-1,1]){
       oval(side<0?23:24,side*53,2,0,47,83,42,0,cut,(x,y,z)=>{
         const notch=side>0&&x<0?max(0,-x)**2*.36*exp(-((y-.33)**2)*7):0;
         const stripe=exp(-((y-.36+.33*side*x)**2)*520)+(side<0?exp(-((y+.05)**2)*420)*max(0,.6-x):0);
         return [x*(.96+.23*y)+notch+side*.045*y,y+.12*(1-x*x)*max(0,y)**2,z*(1-.045*stripe),1-.24*stripe+.024*sin(39*x+5*y)*cos(51*y)]
       },96);
     }
     sweep(25,[[0,-105,0,10],[0,-55,0,10],[0,-29,0,11]],0,.055,32);
     for(const s of [-1,1]){
       const f=cut?1:-1;
       sweep(26,[[0,-33,0,10],[s*22,-14,1*f,7.5],[s*44,6,3*f,6],[s*56,33,3*f,4],[s*56,60,3*f,1]]);
       for(const [a,b,x,y] of [[27,-10,44,-56],[43,5,79,-15],[53,25,81,39],[56,36,39,58]]){
         sweep(26,[[s*a,b,3*f,4],[s*(a+x)/2,(b+y)/2,3*f,2.8],[s*x,y,3*f,1]]);
         sweep(26,[[s*(a+x)/2,(b+y)/2,3*f,2.5],[s*((a+x)/2+11),(b+y)/2-8,3*f,1]]);
       }
     }
   }
   if(type==='liver'){
     oval(27,-37,-3,0,72,61,44,-.29,cut,(x,y,z)=>[x,y*(.92-.24*x)-.08*x,z]);
     oval(28,45,-22,-1,68,37,35,-.14,cut,(x,y,z)=>[x,y*(.95-.4*x),z]);
     oval(30,-39,50,12,15,28,13,.83);
     const z=cut?3:-7;
     sweep(29,[[-35,39,z,5],[-15,33,z,4],[-2,39,z,4],[4,72,z,5]]);
     sweep(29,[[-1,42,z,4],[-1,16,z,4],[-27,-5,z,4],[-65,-22,z,2]]);
     sweep(29,[[-1,15,z,4],[27,-10,z,4],[72,-19,z,2]]);
     if(cut)for(let s of [-1,1])for(let i=0;i<2;i++)pipe(29,[[s*(25+19*i),-7-6*i,3,3],[s*(36+17*i),i?10:-37,3,1]]);
   }
   if(type==='gallbladder'){
     sweep(33,[[22,-46,-3,11],[32,-64,-3,9],[53,-64,-4,8],[66,-86,-4,8],[82,-93,-4,8]]);
     const pear=(x,y,z)=>[x*(.86+.44*y),y,z*(.86+.4*y)];
     oval(31,-12,13,0,56,90,48,.51,cut,pear);
     if(cut)oval(32,-12,13,.5,48,82,4,.51,false,(x,y,z)=>[...pear(x,y,z),.89+.08*sin(48*x+3*sin(7*y))*cos(y*24)]);
   }
   if(type==='pancreas'){
     const lobes=(x,y,z)=>{const a=.06*sin(21*x+1.5*sin(6*y))*cos(13*y+3*x)+.03*sin(31*y+6*z);return [x*(1+a),y*(1+a),z*(1+a),1+.9*a]};
     oval(34,-65,22,0,34,49,26,-.27,cut,lobes,96);
     oval(35,-2,-4,-1,64,28,23,-.19,cut,lobes,112);
     oval(36,67,-22,-2,43,19,17,-.36,cut,lobes,88);
     if(cut){
       sweep(37,[[-94,39,3,4],[-71,33,3,4],[-60,8,3,3.8],[-15,0,3,3.5],[45,-15,3,3],[97,-35,3,1]]);
       for(let j=0;j<11;j++){
         const x=-54+j*13,y=2-.24*(x+20);
         for(let s of [-1,1])pipe(37,[[x,y,3,1.8],[x+8,y+s*(j<7?18:12),3,.7]]);
       }
     }
   }
   if(type==='spleen'){
     const bean=(x,y,z)=>[x+.34*max(0,-x)**2*exp(-7*y*y),y,z];
     oval(38,23,2,0,65,96,42,.35,cut,bean);
     if(cut){
       oval(39,23,2,0,58,87,3,.35,false,bean);
       for(let j=0;j<34;j++){
         const r=Math.sqrt((j+.5)/34)*.91,t=j*2.4,x=r*cos(t),y=r*sin(t);
         const [a,b]=bean(x,y,0);
         oval(40,23+54*a-30*b,2+20*a+81*b,3,3.6,3.4,2,0,false,undefined,12)
       }
     }
     for(const [id,s] of [[41,-1],[42,1]])sweep(id,[[-93,s*9,0,7],[-66,s*8,0,7],[-44,s*13,0,6],[-15,s*16,-3,5]]);
   }
   // A single centreline keeps the wall continuous across named segments.
   if(type==='small'){
     const path=[[5,-89,-8,11],[-28,-91,-6,11],[-45,-75,-4,11],[-34,-53,-4,11],[3,-54,-4,11],[28,-66,-4,11],
       [65,-76,1,11],[85,-60,2,11],[72,-40,4,11],[28,-37,4,11],[-9,-23,2,11],[-60,-31,2,11],[-85,-14,2,11],[-62,2,2,11],[-8,4,1,11],[43,-8,0,11],[81,-3,0,11],[86,15,0,11],[56,25,0,11],
       [18,25,1,10],[-24,41,3,10],[-66,29,3,10],[-85,41,4,10],[-66,58,4,10],[-30,67,3,10],[34,52,1,10],[71,64,3,10],[53,85,4,10],[6,80,2,10],[-46,93,0,10],[-86,82,0,10]];
     sweep(v=>v*30<5?43:v*30<18?44:45,path,46);
   }
   if(type==='large'){
     const path=[[-75,68,1,1],[-76,63,0,13],[-77,47,0,16],[-78,32,1,16],
       [-79,6,0,16],[-78,-25,-2,16],[-82,-54,0,16],[-68,-72,0,16],
       [-36,-67,6,16],[0,-58,11,16],[33,-64,10,16],[67,-83,3,15],
       [84,-65,0,15],[81,-32,-4,15],[78,0,-5,14],[76,37,0,14],
       [62,55,0,14],[28,44,5,14],[4,53,6,13],[25,76,3,12],[4,90,0,12],[1,109,0,12]];
     sweep(v=>v*21<3?47:v*21<7?48:v*21<11?49:v*21<15?50:51,path,52,.078,14);
     sweep(47,[[-70,58,0,5],[-63,73,3,4],[-50,79,6,3],[-42,74,7,2]]);
   }
   if(type==='brain'){
     sweep(55,[[0,5,-4,17],[1,39,-4,21],[14,63,-7,14],[23,100,-9,10]]);
     oval(54,56,41,-11,42,32,36,-.16,cut,(x,y,z)=>[x,y,z*(1+.04*cos(y*56)),.94+.08*cos(y*52+x*5)],88);
     for(const side of cut?[-1]:[-1,1]){
       oval(53,0,-22,side*33,105,68,34,-.03,false,(x,y,z)=>{
         const a=x*18+2*sin(8*y+5*x)+z*3,b=y*13+1.4*cos(7*x+3*y)+2*z;
         const groove=exp(-19*(sin(a)+.77*sin(b))**2);
         const f=1-.053*groove+.027*cos(b*2);
         return [x*f,y*f+.11*sin(4*x)*max(0,y),z*f,1-.28*groove]
       },180);
     }
     if(cut){
       oval(53,-1,-21,0,97,62,2,0,false,(x,y,z)=>[x,y,z,.93+.05*sin(14*x+sin(y*13))*sin(16*y+cos(x*12))]);
       sweep(56,[[-41,-8,3,6],[-46,-25,4,8],[-29,-38,4,7],[6,-40,4,7],[28,-34,3,8],[36,-22,3,9],[30,-15,3,6]]);
     }
   }
   if(type==='eye'){
     // Side view, cornea on the left. The shell opens along the visual axis.
     sweep(61,[[55,10,0,12],[80,11,0,12],[96,20,-7,11],[116,24,-15,11]]);
     function shell(id,r,a,b,tint){
       mesh(id,72,48,(u,v)=>{
         const t=PI*(cut?1+u:2*u),p=a+(b-a)*v;
         return [-9-r*cos(p),r*sin(p)*cos(t),r*sin(p)*sin(t),tint]
       })
     }
     shell(57,83,.57,PI,1);
     if(cut){
       shell(60,75,.78,PI,.98);
       for(const s of [-1,1])mesh(57,80,3,(u,v)=>[-9-(75+8*v)*cos(.57+u*(PI-.57)),s*(75+8*v)*sin(.57+u*(PI-.57)),0]);
       oval(59,-55,0,0,14,32,31,0,true);
     }
     if(cut){
       mesh(58,60,8,(u,v)=>{
         const t=PI*(1+u),r=13+32*v;
         return [-73-5*v,r*cos(t),r*sin(t),1+.08*sin(41*t)]
       })
     }
     if(!cut){
       // Iris and pupil as seen through the clear cornea.
       mesh(58,96,24,(u,v)=>{
         const r=v*36;
         return [-78-27*(1-r*r/2116),r*cos(TAU*u),r*sin(TAU*u),r<13?.13:.92+.11*sin(151*u)]
       });
     }
     mesh(62,60,16,(u,v)=>{
       const t=PI*(cut?1+u:2*u),r=cut?46*v:36+10*v;
       return [-78-27*(1-v*v),r*cos(t),r*sin(t),.95]
     });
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
   }else if(type==='artery'){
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
 function render(canvas,model,yaw,pitch,zoom,selected,quick,panX,panY,inside){
   // During rotation keep a smaller buffer. Once still, sample above device resolution.
   const css=canvas.getBoundingClientRect().width;
   const ratio=clamp(window.devicePixelRatio||1,1,3);
   const w=Math.round((quick?clamp(css*1.12,360,816):clamp(css*max(2.4,ratio*1.7),900,2328))/6)*6,h=w*5/6;
   if(canvas.width!==w){canvas.width=w;canvas.height=h}
   const ctx=canvas.getContext('2d'),image=ctx.createImageData(w,h);
   const pixels=image.data,depth=new Float32Array(w*h).fill(-1e5),pick=new Uint8Array(w*h).fill(255);
   const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch);
   const bowel=gut(model.type);
   const proj=model.buf??=new Float32Array(model.points.length*6);
   let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
   for(let i=0;i<model.points.length;i++){
     const p=model.points[i],k=i*6;
     const x=p[0]*cy+p[2]*sy,z=p[2]*cy-p[0]*sy,y=p[1]*cp-z*sp;
     const a=p[5]*cy+p[7]*sy,b=p[7]*cy-p[5]*sy,c=p[6]*cp-b*sp,d=b*cp+p[6]*sp,flip=d<0?-1:1;
     const light=max(0,(-.46*a-.56*c+.69*d)*flip),shine=max(0,(-.25*a-.32*c+.91*d)*flip);
     proj[k]=x;proj[k+1]=y;proj[k+2]=z*cp+p[1]*sp;
     proj[k+3]=p[3];proj[k+4]=p[4]*(.53+.54*light+.085*max(0,(a+.34*c)*flip));
     proj[k+5]=37*shine**28+24*max(0,1-Math.abs(d))**3;
     if(bowel){
       proj[k+4]=p[4]*(.60+.445*light+.09*max(0,(a+.34*c)*flip));
       proj[k+5]=18*shine**10+47*shine**62+30*max(0,1-Math.abs(d))**3;
     }
     left=min(left,x);top=min(top,y);right=max(right,x);bottom=max(bottom,y);
   }
   const scale=zoom*min(w*.86/(right-left),h*.88/(bottom-top));
   const cx=w*(.5+panX)-(left+right)*scale/2,cy0=h*(.5+panY)-(top+bottom)*scale/2;
   for(let k=0;k<proj.length;k+=6){proj[k]=proj[k]*scale+cx;proj[k+1]=proj[k+1]*scale+cy0}
   if(model.type==='both'){
     for(const pin of model.pins){
       const [x,y,z]=pin.xyz;
       const px=((x*cy+z*sy)*scale+cx)/w,py=((y*cp-(z*cy-x*sy)*sp)*scale+cy0)/h;
       pin.el.hidden=(selected!=null&&pin.id!==selected)||px<.046||px>.954||py<.054||py>.946;
       pin.el.style.left=px*100+'%';pin.el.style.top=py*100+'%';
     }
   }
   const faces=quick&&model.preview?model.preview:model.faces;
   const visible=layers[model.type]?.[inside?1:0];
   for(let i=0;i<faces.length;i+=3){
     const a=faces[i]*6,b=faces[i+1]*6,c=faces[i+2]*6;
     const x=proj[a],y=proj[a+1],u=proj[b]-x,v=proj[b+1]-y,s=proj[c]-x,t=proj[c+1]-y,d=u*t-v*s;
     if(Math.abs(d)<.00001)continue;
     const raw=proj[a+3],id=model.type==='liver'&&!inside&&raw!==76?78:raw,base=model.type==='eye'&&!inside&&id===59&&selected!==59?[28,39,45]:rgb[id],dim=selected==null||id===selected?1:.52;
     if(visible&&!visible.includes(id))continue;
     if(model.type==='eye'&&id===62&&selected!==62)continue;
     const lift=selected===id&&model.type?500:0;
     const x0=max(0,Math.ceil(min(x,proj[b],proj[c]))),x1=min(w-1,max(x,proj[b],proj[c]));
     const y0=max(0,Math.ceil(min(y,proj[b+1],proj[c+1]))),y1=min(h-1,max(y,proj[b+1],proj[c+1]));
     for(let j=y0;j<=y1;j++)for(let l=x0;l<=x1;l++){
       const dx=l-x,dy=j-y,p=(dx*t-dy*s)/d,q=(dy*u-dx*v)/d,r=1-p-q;
       if(p<-.00001||q<-.00001||r<-.00001)continue;
       const z=r*proj[a+2]+p*proj[b+2]+q*proj[c+2]+lift,k=j*w+l;
       if(z<depth[k])continue;
       depth[k]=z;pick[k]=id;
       const illum=dim*(r*proj[a+4]+p*proj[b+4]+q*proj[c+4]),spec=dim*(r*proj[a+5]+p*proj[b+5]+q*proj[c+5]);
       pixels[k*4]=base[0]*illum+spec;pixels[k*4+1]=base[1]*illum+spec;pixels[k*4+2]=base[2]*illum+spec;pixels[k*4+3]=255;
     }
   }
   if(!quick){
     // Paired depth samples darken concave folds without painting shadows on flat surfaces.
     const r=Math.round(w*.007),f=Math.round(w*.016),steps=[r,w*r,(w+1)*r,(w-1)*r,f,w*f];
     for(let y=f;y<h-f;y++)for(let k=y*w+f;k<(y+1)*w-f;k++){
       if(pick[k]===255)continue;
       let oc=0;
       for(let j=0;j<steps.length;j++){
         const a=depth[k+steps[j]]-depth[k],b=depth[k-steps[j]]-depth[k];
         if(a>-30&&b>-30&&a<55&&b<55)oc+=min(1,max(0,(a+b)*.17));
       }
       let contact=0;
       if(bowel){
         for(let j=0;j<steps.length;j++){
           const dz=depth[k-steps[j]]-depth[k];
           if(dz>3&&dz<96)contact+=min(1,(dz-3)*.10);
         }
       }
       const light=model.type==='eye'&&!inside&&pick[k]===57?1:1-.056*oc-.031*contact;
       for(let j=k*4;j<k*4+3;j++)pixels[j]*=light;
     }
   }
   ctx.putImageData(image,0,0);
   return pick;
 }
 function mount(box,initial,T){
   const language=T(0,1);
   let type=initial,yaw,pitch,size,cut=false,selected=null,scene,map,frame;
   const $=s=>box.querySelector(s);
   box.innerHTML='<div class="xp-picker"><button data-next="-1">←</button><select></select><button data-next="1">→</button><span></span></div><div class="xp-stage"><div><div class="xp-canvas"><canvas width="900" height="750" tabindex="0"></canvas><div class="xp-status" role="status" hidden></div><div class="xp-angles"><button data-turn="-1">↶</button><button data-turn="1">↷</button><button data-zoom="-1">−</button><button data-zoom="1">+</button><button data-pan aria-label="'+T('Pan model','Modell verschieben')+'" title="'+T('Pan model','Modell verschieben')+'"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="1.8"><path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/></svg></button><button data-fit>'+T('Reset','Zurücksetzen')+'</button></div></div><p class="xp-note">'+T('Drag to rotate. Use + to zoom and the four arrows to pan.','Zum Drehen ziehen. Mit + vergrößern und mit dem Pfeilkreuz verschieben.')+'</p></div><div><div class="xp-tabs"><button data-view="full">'+T('Atlas','Atlas')+'</button><button data-view="cut">'+T('Diagram','Schema')+'</button></div><div class="xp-fact" role="status"></div><div class="xp-legend"></div></div></div><small class="xp-caption"></small>';
   const canvas=$('canvas'),picker=$('.xp-picker select'),order=groups.flatMap(g=>g.slice(2));
   picker.setAttribute('aria-label',T('Select a 3D model','3D-Modell auswählen'));
   for(const [en,de,...keys] of groups){
     const label=document.createElement('optgroup');label.label=T(en,de);
     keys.forEach(k=>label.append(new Option(text[k][0][language],k)));
     picker.append(label);
   }
   const link=document.createElement('a');link.target='_blank';link.rel='noopener noreferrer';
   const source=document.createElement('div');source.className='xp-refs';source.append(link);box.append(source);
   picker.onchange=()=>{type=picker.value;setup()};
   box.querySelectorAll('[data-next]').forEach(b=>{
     const dir=+b.dataset.next;
     b.setAttribute('aria-label',dir>0?T('Next model','Nächstes Modell'):T('Previous model','Vorheriges Modell'));
     b.onclick=()=>{type=order[(order.indexOf(type)+dir+order.length)%order.length];setup()};
   });
   let inside=false,timer,token=0,panX=0,panY=0,panning=false,rows=[];
   const pan=$('[data-pan]'),panel=$('.xp-canvas'),status=$('.xp-status'),caption=$('.xp-caption');
   function paint(moving=false){
     cancelAnimationFrame(frame);clearTimeout(timer);
     if(!scene)return;
     frame=requestAnimationFrame(()=>{
       if(!canvas.isConnected)return;
       map=render(canvas,scene,yaw,pitch,size,selected,moving,panX,panY,inside);
       if(moving)timer=setTimeout(()=>paint(),135)
     });
   }
   const resize=new ResizeObserver(()=>paint());resize.observe(canvas);
   box.closest('dialog')?.addEventListener('close',()=>{resize.disconnect();clearTimeout(timer);cancelAnimationFrame(frame);token++},{once:true});
   const pair=document.createElement('button');
   pair.className='xp-pair';pair.textContent=T('Together','Zusammen');
   let together=false;
   pair.onclick=()=>{cut=false;setup('both')};
   const field=document.createElement('div');field.className='xp-bowel-field';
   const trail=document.createElement('div');trail.className='xp-trail';
   $('.xp-tabs').after(trail);
   const pins=[
     [43,[-5.4,-72.1,18.2],T('From stomach','Vom Magen')],
     [79,[-25.5,5.5,15.1],T('Junction','Übergang')],
     [80,[-5.5,79,-37],T('Rectum','Mastdarm')]
   ].map(([id,xyz,label],i)=>{
     const el=document.createElement('button'),btn=document.createElement('button');
     el.textContent=i+1;el.className='xp-gut-pin';el.title=label;el.setAttribute('aria-label',(i+1)+' · '+label);
     btn.textContent=label;btn.dataset.step=i+1;el.hidden=true;
     el.onclick=btn.onclick=()=>describe(selected===id?null:id);
     field.append(el);trail.append(btn);return {id,xyz,el,btn}
   });
   const peel=document.createElement('button');peel.className='xp-peel';
   peel.onclick=()=>{inside=!inside;setup(true)};
   $('[data-view="full"]').after(peel,pair);
   const info=document.createElement('details');info.className='xp-credits';box.append(info);
   function credits(){
     info.replaceChildren();
     const head=document.createElement('summary');head.textContent=T('Model source & licence','Modellquelle und Lizenz');info.append(head);
     const ref=(label,url)=>{const a=document.createElement('a');a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';a.href=url;info.append(a)};
     if(sources[type]){
       for(const refType of (together?['small','large']:[type])){
       const [name,v,year,doi]=sources[refType];
       info.append('Kristen Browne & Heidi Schlehlein ('+year+'). ');
       ref('3D Reference Organ for '+name+(type==='kidney'?'':', Male')+' v'+v,'https://doi.org/10.48539/HBM'+doi);
       info.append('. HuBMAP Human Reference Atlas. ');
       if(type==='brain')ref('Allen Human Reference Atlas · mirrored hemispheres','https://doi.org/10.1002/cne.24080');
       else info.append(refType==='large'?'Arie Kaufman, Stony Brook University · NLM Visible Human Male. ':'National Library of Medicine · Visible Human Male. ');
      }
       if(gut(type))info.append(T('Shared atlas coordinates, refined outer surfaces and illustrative colon folds. ','Gemeinsame Atlaskoordinaten, geglättete Außenflächen und schematisch betonte Dickdarmfalten. '));
     }else{
       ref('BodyParts3D','https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html');
       info.append(', © The Database Center for Life Science licensed under CC Attribution 4.0 International. ');
       ref('Mesh conversion · Human-Atlas','https://github.com/slorksmo/Human-Atlas/blob/5bb5713aab18d7fe9380c3339eb09f173491ea06/public/ATTRIBUTION.md');
     }
     info.append(' · ');ref('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/');
     info.append(T(' · Selected structures, simplified surfaces, adjusted scale and teaching colours. The cutaway is a separate schematic illustration.',' · Ausgewählte Strukturen, vereinfachte Oberflächen, angepasster Maßstab und Lehrfarben. Die Schnittansicht ist eine separate schematische Darstellung.'));
   }
   function describe(id){
     const part=rows.find(p=>p[0]===id);
     selected=part?id:null;
     box.querySelectorAll('[data-part-id]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.partId===selected));
     for(const {id,el,btn} of pins)for(const e of [el,btn])e.setAttribute('aria-pressed',selected===id);
     const fact=$('.xp-fact');
     fact.textContent=part?part[3+language]:together?T('Follow the numbered points from the stomach to the rectum. Markers stay visible through overlying tissue.','Folge den Zahlen vom Magen bis zum Mastdarm. Die Markierungen zeigen auch verdeckte Strukturen.'):T('Select a structure on the model or in the list.','Wähle eine Struktur am Modell oder in der Liste.');
     if(part){
       const label=document.createElement('strong');label.textContent=part[1+language];
       fact.prepend(label,document.createElement('br'));
       const clear=document.createElement('button');clear.className='xp-clear';clear.textContent=T('Clear selection','Auswahl aufheben');clear.onclick=()=>describe(null);fact.append(clear);
     }
     paint();
   }
   function setPan(on){
     panning=on;pan.setAttribute('aria-pressed',on);canvas.style.cursor=on?'move':'grab';
   }
   function reset(){
     [yaw,pitch]=cut?(type==='artery'?[-.45,-.45]:[-.1,-.07]):(views[together?'both':type]||[0,0]);
     size=1;panX=panY=0;setPan(false);describe(null);
   }
   async function setup(keep=false){
     if(keep!==true)inside=false;
     together=gut(type)&&keep==='both';
     pair.hidden=!gut(type);pair.setAttribute('aria-pressed',together);
     trail.hidden=true;
     for(const {el} of pins)el.hidden=true;
     if(together&&!field.parentNode){canvas.before(field);field.prepend(canvas)}
     else if(!together&&field.parentNode){field.before(canvas);field.remove()}
     peel.hidden=!layers[type];peel.textContent=T('Inside','Innen');
     peel.setAttribute('aria-pressed',inside);
     const generation=++token;
     picker.value=type;
     $('.xp-picker span').textContent=(order.indexOf(type)+1)+' / '+order.length;
     link.href='https://openstax.org/books/anatomy-and-physiology-2e/pages/'+chapter[type];
     link.textContent='OpenStax · '+text[type][0][language]+' ↗';
     credits();map=null;scene=null;rows=[];cancelAnimationFrame(frame);clearTimeout(timer);
     box.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',!inside&&!together&&(b.dataset.view==='cut')===cut));
     canvas.setAttribute('aria-label',together?T('Small and large intestines','Dünn- und Dickdarm'):text[type][0][language]+' · '+(cut?T('Illustrated section','Schematischer Schnitt'):'3D Atlas'));
     const legend=$('.xp-legend');legend.replaceChildren();
     $('.xp-fact').replaceChildren();status.hidden=cut;
     status.textContent=T('Loading model…','Modell wird geladen…');
     canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
     caption.textContent=cut?T('Schematic section. Shapes, structures and proportions are simplified.','Schematischer Schnitt. Formen, Strukturen und Proportionen sind vereinfacht.'):
       (sources[type]?'HuBMAP Human Reference Atlas':'BodyParts3D')+' · '+T('One reference anatomy. Colours aid identification. Selecting a structure reveals it through overlying tissue.','Beispielanatomie mit Lehrfarben. Die Auswahl macht auch verdeckte Strukturen sichtbar.');
     if(!cut&&type==='eye')caption.textContent+=T(' The clear cornea is shown when selected.',' Die durchsichtige Hornhaut wird bei Auswahl sichtbar.');
     if(!cut&&type==='kidney'&&inside)caption.textContent+=T(' The front of the cortex is hidden to reveal the pyramids.',' Die Rinde ist vorne ausgeblendet, damit die Pyramiden sichtbar sind.');
     try{
       if(!cut&&gut(type)){
         caption.textContent='HuBMAP Human Reference Atlas · '+T('Reference anatomy in teaching colours. ','Beispielanatomie in Lehrfarben. ')+(together||type==='large'?T('The pouch-like folds of the colon (haustra) are emphasised for teaching.','Die Ausbuchtungen des Dickdarms (Haustren) sind zur Veranschaulichung betont.'):T('Loop positions vary between people.','Die Lage der Darmschlingen ist individuell verschieden.'));
       }
       const next=cut?geometry(type,true):await atlas(together?'both':type);
       if(generation!==token||!canvas.isConnected)return;
       scene=next;status.hidden=true;
       if(together){scene.pins=pins;trail.hidden=false}
       rows=cut?text[type].slice(1).filter(p=>p[0]!==63):(layers[type]?.[inside?1:0]||scene.ids).map(id=>parts.get(id));
       if(gut(type)&&!cut){
         const path=[43,44,45,79,47,77,48,49,50,51,80];
         rows.sort((a,b)=>path.indexOf(a[0])-path.indexOf(b[0]));
       }
       for(const [id,en,de] of rows){
         const b=document.createElement('button');b.dataset.partId=id;b.textContent=T(en,de);
         b.style.setProperty('--swatch',palette[id]);b.onclick=()=>describe(selected===id?null:id);legend.append(b);
       }
       if(keep===true){if(type==='kidney')yaw=inside?.28:views.kidney[0];describe(null)}else reset();
     }catch(e){
       if(generation!==token)return;
       status.hidden=false;status.textContent=T('Atlas unavailable. Try again or open the schematic.','Atlas nicht verfügbar. Erneut versuchen oder das Schema öffnen.');
       const retry=document.createElement('button');retry.textContent=T('Retry','Erneut versuchen');retry.onclick=()=>setup(together?'both':false);status.append(retry)
     }
   }
   function turn(x,y){yaw+=x;pitch=clamp(pitch+y,-1.56,1.56);paint(true)}
   function scale(dir){size=clamp(size+dir*.25,.75,3);if(size<=1){panX=panY=0}paint()}
   function move(x,y){panX=clamp(panX+x,-size*.42,size*.42);panY=clamp(panY+y,-size*.42,size*.42);paint(true)}
   pan.onclick=()=>setPan(!panning);
   box.querySelectorAll('[data-turn]').forEach(b=>{b.setAttribute('aria-label',+b.dataset.turn<0?T('Turn left','Nach links'):T('Turn right','Nach rechts'));b.onclick=()=>turn(.35*b.dataset.turn,0)});
   box.querySelectorAll('[data-zoom]').forEach(b=>{b.setAttribute('aria-label',+b.dataset.zoom<0?T('Zoom out','Verkleinern'):T('Zoom in','Vergrößern'));b.onclick=()=>scale(+b.dataset.zoom)});
   box.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{cut=b.dataset.view==='cut';setup()});
   $('[data-fit]').onclick=reset;
   let drag;
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}};
   canvas.onpointermove=e=>{
     if(!drag||drag.id!==e.pointerId)return;
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
     if(!drag.moved&&hypot(dx,dy)<4)return;
     drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:true};if(panning||e.shiftKey)move(dx/canvas.clientWidth,dy/canvas.clientHeight);else turn(dx/100,-dy/100);
   };
   canvas.onpointerup=e=>{
     if(drag&&!drag.moved&&map){
       const r=canvas.getBoundingClientRect();
       const id=map[Math.floor((e.clientY-r.top)*canvas.height/r.height)*canvas.width+Math.floor((e.clientX-r.left)*canvas.width/r.width)];describe(selected===id?null:id);
     }
     drag=null;
   };
   canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
   canvas.onkeydown=e=>{
     const keys={ArrowUp:[0,.2],ArrowDown:[0,-.2],ArrowLeft:[-.2,0],ArrowRight:[.2,0]};
     if(keys[e.key]){e.preventDefault();if(panning)move(keys[e.key][0]*.35,-keys[e.key][1]*.35);else turn(...keys[e.key])}
     if(['+','=','-'].includes(e.key))scale(e.key==='-'?-1:1);
   };
   setup();
 }
 return {mount};
})();

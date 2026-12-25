(()=>{
'use strict';
const W=1600,H=900,PI=Math.PI,TAU=PI*2,{sin,cos,abs,min,max,sqrt}=Math;
let c,t=1;const sky='#72f8fa',mint='#55f1c0',white='#fffef6',blue='#163951',ink='#0c243b',sea='#087e86',sun='#ffb81e',red='#ff623c';
const clamp=v=>min(1,max(0,v)),mix=(a,b,u)=>a+(b-a)*u,smo=v=>v*v*(3-2*v),E=(a,b,u=t)=>smo(clamp((u-a)/(b-a))),Q=(a,b,u=t)=>clamp((u-a)/(b-a)),out=(a,b,u=t)=>1-(1-Q(a,b,u))**3,pulse=(a,b,d,f,u=t)=>E(a,b,u)*(1-E(d,f,u)),pop=(a,b,u=t)=>{let s=Q(a,b,u)-1;return 1+2.35*s*s*s+1.35*s*s};
function push(x=0,y=0,z=1,r=0,a=1){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(z,z);c.globalAlpha*=clamp(a)}
const end=()=>c.restore()
function fill(f,s,w=2){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function rect(x,y,w,h,f,r=0,s,l){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);fill(f,s,l)}
function oval(x,y,rx,ry,f,s,w){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);fill(f,s,w)}
const dot=(x,y,r,f,s,w)=>oval(x,y,r,r,f,s,w);
function path(d,f,s,w=2){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function line(x,y,x1,y1,s,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);fill(null,s,w)}
function arc(x,y,r,a,b,s,w){c.beginPath();c.arc(x,y,r,a,b);fill(null,s,w)}
function stops(g,colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
const lin=(x,y,X,Y,...f)=>stops(c.createLinearGradient(x,y,X,Y),f),v=(a,b,...f)=>lin(0,a,0,b,...f),h=(a,b,...f)=>lin(a,0,b,0,...f),gl=(x,y,r,...f)=>stops(c.createRadialGradient(x,y,0,x,y,r),f)
function txt(a,x,y,size,color=ink,font='system-ui,sans-serif',align='center'){c.fillStyle=color;c.textAlign=align;c.font='bold '+size+'px '+font;c.fillText(a,x,y)}
function light(x,y,r,col){dot(x,y,r,gl(x,y,r,col,col.slice(0,7)+'00'))}
function sh(x,y,rx,ry,a=.3){push(x,y,1,0,a);c.scale(1,ry/rx);light(0,0,rx,'#0e334b');end()}
function screw(x,y,r=5){dot(x,y+1,r+.7,'#ffffff95');dot(x,y,r,'#527381');dot(x,y-.5,r*.76,'#b3c7c9');line(x-r*.45,y+r*.45,x+r*.45,y-r*.45,blue,.28*r)}
function cross(x,y,r,f){rect(x-r,y-r*.32,2*r,.64*r,f,r*.12);rect(x-r*.32,y-r,.64*r,2*r,f,r*.12)}
function badge(x,y,r,f=white){push(x,y,r/22);rect(-9,-12,18,33,null,9,f,3.8);line(-12,-13,12,-13,f,4);path('M-6 2 Q-2 -2 6 2 L6 11 A6 6 0 0 1 -6 11Z',f);dot(1,-5,2,f);end()}
function check(x,y,r,col){push(x,y,r);path('M-.54 0 L-.16 .38 L.58 -.42',null,col,.18);end()}
function sparkle(x,y,r,f){push(x,y,r);path('M0 -1 Q.1 -.13 .9 0 Q.1 .13 0 1 Q-.1 .13 -.9 0 Q-.1 -.13 0 -1',f);end()}
function wheel(x,y,r,angle,near=true){
 push(x,y,r/64);c.scale(.87,1)
 dot(20,0,64,'#081926');rect(0,-64,21,128,v(-64,64,blue,ink,'#081420'))
 dot(0,0,64,v(-64,64,'#365067','#14263e','#071723'),'#091c30',2)
 push(0,0,1,angle);for(let n=0;n<28;n++){c.rotate(TAU/28);line(0,-58,0,-62,'#61788875',2.4)}end()
 dot(0,0,49,'#112538','#52667a',2)
 dot(0,0,42,v(-40,40,'#f9ffff','#b0c1c4','#627988'))
 dot(0,0,33,'#365467','#f6fbf3',2)
 push(0,0,1,angle);for(let n=0;n<5;n++){c.rotate(TAU/5);rect(-4,-31,8,21,'#7896a4',3);dot(0,-25,2.7,'#edfaff')}arc(0,0,38,-1.7,-.27,sun,6);end()
 dot(0,0,18,v(-18,20,'#fff78e',sun,'#ea7015'),ink,3);dot(0,0,6,blue);end()
}
function chip(x,y,size){
 push(x,y,size);for(let i=0;i<4;i++){c.rotate(PI/2);for(let j=-3;j<=3;j++)rect(j*10-2,-54,5,21,'#ffb838',2)}
 rect(-41,-41,82,82,v(-41,41,'#43627a','#0d2544'),10,'#829dab',2);rect(-28,-28,56,56,ink,7,sky,1.3);
 for(let i=0;i<3;i++){arc(0,0,7+6*i,-2.5+t*3,1.1+t*3,mint,2.5)}end()
}
function lidar(time,active=true){
 oval(0,0,66,21,'#0f2c46');rect(-66,-12,132,13,'#133752')
 oval(0,-13,66,20,'#3f5968','#092436',2)
 rect(-57,-44,114,34,h(-57,57,'#051324','#34516a','#11273d','#061428'),6)
 oval(0,-12,57,15,h(-57,57,'#051324','#34516a','#11273d','#061428'))
 oval(0,-40,63,18,'#0b293e');rect(-63,-52,126,14,h(-63,63,'#e47316','#ffca26','#ffa419','#f99515'))
 oval(0,-52,63,17,v(-69,-36,'#ffe57b','#ffb323'),'#ffec94',1.8)
 oval(0,-52,35,9,'#db8419');oval(0,-54,34,8,'#feb12b');
 for(let i=0;i<3;i++){let b=time*4+TAU*i/3;if(cos(b)>0){let x=sin(b)*53,y=-28+12*cos(b);oval(x,y,9*cos(b),7,ink);if(active){oval(x,y,6*cos(b),4,sky);light(x,y,17,'#5bfdf981')}}}
}
function eye(x,y,ry,happy=false){
 if(!happy) {oval(x,y,12,ry,gl(x-4,y-8,32,'#f0ffff',sky,'#19d7fa'));light(x,y,43,'#55fcff49')}
 else {arc(x,y+7,15,PI+.28,TAU-.28,sky,8);light(x,y,36,'#66ffff36')}
}
function cart(x,y,z=1){
 push(x,y,z);sh(0,0,235,32,.37)
 for(let dx of [-142,145]){dot(dx,-29,31,ink);dot(dx,-29,18,'#95b8bf');dot(dx,-29,7,ink);rect(dx-8,-69,16,39,'#597b85',5)}
 rect(-177,-337,354,277,v(-336,-51,'#f7f9ec','#afc6c7'),18,'#648c98',3)
 for(let j=0;j<3;j++){rect(-139,-305+j*79,274,71,v(-300+j*79,-243+j*79,'#ff9752','#eb623b'),9,'#be482a',2);rect(-40,-288+j*79,80,11,'#823325',5)}
 for(let i of [-164,164])rect(i-8,-337,16,273,h(i-8,i+8,'#5e8392',white,'#7393a2'),6)
 rect(-191,-85,382,32,blue,11)
 path('M-154 -320V-374 Q-154 -397 -181 -397 H-229',null,'#78929c',17)
 line(-239,-397,-186,-397,ink,23)
 rect(-187,-347,374,34,v(-347,-313,'#456679',ink),9)
 for(let i of [-1,1]){push(i*70,-350);rect(-58,-65,116,68,i<0?'#5eaeba':'#ffd35b',9);rect(-64,-72,128,17,white,5);rect(-21,-47,42,12,blue,5);end()}
 end()
}
function casing(x,y,z){
 const cargo=true
 push(x,y,z)
 rect(-159,-75,308,194,lin(-159,-65,133,99,'#edf7f4','#fffef3','#d7e7e8','#93b1bd'),55,'#678596',2)
 rect(-166,88,326,31,h(-166,160,'#c9dada','#fffef9','#bbd0d5','#7392a1'),14)
 line(-143,96,134,96,'#7898a3',2)
 rect(-145,-29,179,116,'#9bafb7',24);rect(-143,-28,175,111,lin(-133,-28,-5,87,'#fffdf3','#f2f7ef','#c8d8dd'),23,white,2)
 rect(-128,-14,142,64,v(-14,50,ink,'#14566a'),15,blue,2)
 if(cargo){for(let j=0;j<3;j++){push(-101+j*41,-2);rect(-9,1,18,45,'#adedef',9);rect(-6,18,12,25,j==1?'#ff8b54':'#f45852',6);rect(-11,-3,22,10,j==1?sun:'#fa5441',2);line(-5,9,-5,35,'#ffffffad',2);rect(-9,12,18,11,'#fffcf0',1);end()}}
 path('M-126 31L-99 -13H-72L-110 48H-116Q-126 47 -126 31M-89 49L-53 -13H-41L-77 49Z','#ffffff21')
 rect(-87,60,62,9,'#607e89',5);rect(-85,60,58,4,white,3)
 for(let i of [-125,12])screw(i,66,4)
 rect(59,-27,70,102,'#0c6979',28);rect(61,-27,66,95,v(-30,70,'#0fb0b2','#06818b'),25)
 cross(94,8,20,white);for(let j=0;j<3;j++)rect(76+j*13,44,10,6,mint,2)
 rect(-47,-97,95,58,blue,16);rect(-43,-91,87,28,ink,13);end()
}
function face(x,y,z,look){
 const power=1,happy=false,blink=false,alert=0,open=1-.93*Math.pow(max(0,cos(t*2.9+.3)),170)
 push(x,y,z)
 sh(0,-33,185,28,.32)
 rect(-181,-195,368,161,v(-184,-28,'#ffdf67','#fbae0a','#e7790b'),68,'#b96217',2)
 rect(-188,-211,366,167,lin(-108,-216,-68,-37,'#fff5b4','#ffd13f','#ffb313','#eb8415'),68,'#f69b19',2)
 path('M-179 -151 Q-172 -198 -119 -203 L47 -203 Q57 -201 38 -198 L-111 -193 Q-159 -190 -179 -151','#fffbcd')
 let dx=look*16;
 push(dx,0);
 rect(-118,-199,304,154,v(-199,-45,'#e48a13','#fcc13a','#ffe376'),61)
 rect(-115,-193,302,145,v(-192,-48,'#041323','#264358'),59)
 rect(-105,-183,282,123,v(-183,-60,'#34536a','#112e46','#06182d'),52,'#304b60',2)
 path('M-97 -141Q-89 -180 -44 -178H55L-21 -119Q-55 -94 -99 -106Z','#b9eff511')
 path('M-91 -150Q-79 -176 -45 -176L12 -176','#00000000','#cfeffe4d',4)
 if(power>0){push(look*28,-118+sin(t*2)*2,1,0,power);eye(-17,0,21*open*power,happy);eye(83,0,21*(blink?.1:open)*power,happy&&!blink);
 if(happy)path('M19 11 Q34 29 49 11',null,sky,5)
 else if(alert>0){push(35,14,alert);dot(0,0,7,sky);end()}
 else path('M23 13Q34 21 45 13',null,sky,4)
 end()}
 end()
 for(let j=0;j<3;j++)line(-158+j*10,-133,-158+j*10,-116,'#9f5215',4)
 screw(-147,-87,4);screw(-145,-160,4)
 end()
}
function base(x,y,z){
 const brake=false
 push(x,y,z)
 rect(-174,69,355,124,v(70,194,'#203d56','#172e43','#0c1829'),50)
 rect(-184,120,370,51,h(-180,181,'#19364d','#4b6170','#19324b','#0e253b'),23)
 rect(-161,151,313,8,h(-161,150,'#fc8018','#ffbe22','#ffda64'),4)
 for(let i=0;i<5;i++)rect(-46+i*12,166,6,12,'#071323',3)
 rect(128,133,40,9,brake?red:sky,4);rect(-172,132,18,8,'#ff7146',4)
 end()
}
function pcb(x,y,z,kind){
 push(x,y,z)
 const color=kind===1?'#008778':kind===6?'#185c87':'#643da3'
 sh(0,40,83,15)
 rect(-62,-37,124,82,blue,10)
 rect(-62,-41,124,82,color,10,blue,2)
 rect(-57,-36,114,72,null,7,'#adfff875',1)
 for(let s of [-1,1]) for(let n of [-1,1])screw(51*s,30*n,4)
 for(let side of [-1,1]){
  push(0,0);c.scale(side,1)
  for(let i=0;i<5;i++){
   let y=i*9-19
   line(54,y,39,y,'#ffffff70',1.8);line(39,y,24,y-6,'#ffffff70',1.8)
   rect(48,y-2,10,5,'#ffcb5c',2)
  }
  end()
 }
 if(kind===1){
  chip(0,0,.62)
  for(let j=0;j<3;j++)rect(-44+j*8,26,5,8,j===0?sky:sun,1)
 }else if(kind===6){
  rect(-41,-28,57,56,v(-30,25,'#ffffff','#91adb6'),5,ink,2)
  for(let i=0;i<4;i++)line(-31,11-i*5,4,11-i*5,'#577587',2)
  path('M17 25H25V-23H32V18H40V-22H46',null,'#ffe584',3.3)
  dot(-14,-14,5,sea)
 }else{
  for(const s of [-1,1]){
   rect(s*16-14,-20,28,44,ink,4)
   for(let j=0;j<4;j++)rect(s*16-11+j*6,-16,3,33,'#66859b',1)
   for(let j of [-1,1]){rect(s*38-7,j*12-9,15,18,'#37bbba',3);screw(s*38,j*12,5)}
  }
 }
 dot(0,-32,3.8,cos(t*6)>.3?'#dafff4':'#36e798')
 end()
}
function battery(x,y,z){
 push(x,y,z);sh(0,40,84,17)
 path('M11 -24C41 -80 62 -18 88 -51',null,'#ed5f41',5)
 path('M0 -22C29 -83 60 -34 86 -57',null,ink,5)
 rect(78,-65,20,19,'#46667c',4,ink,2)
 rect(-65,-34,130,79,v(-34,45,'#587a8b','#0b2338'),15,ink,2)
 rect(-64,-37,128,73,v(-37,34,'#22435e','#142b41'),13,'#6f98a2',2)
 for(let j=0;j<4;j++)rect(-52+j*27,-27,23,53,h(-52+j*27,-29+j*27,'#008280','#5ef0c8','#078c81'),6)
 rect(-65,-10,130,20,blue,4)
 path('M5 -20 L-13 3H-2L-5 20L13 -5H2Z',sun,ink,1)
 end()
}
function motor(x,y,z,r){
 push(x,y,z);sh(0,31,76,11)
 for(let k of [-1,1])line(-41,k*8,-60,k*14,k>0?red:blue,4)
 rect(-51,-24,87,48,v(-24,24,'#526e7f','#f6ffff','#a0bac5','#456279'),11,blue,2)
 rect(-49,-24,16,48,v(-24,24,'#4e6b7b','#223e53','#0f263c'),6)
 for(let i=0;i<4;i++)rect(-24+i*9,-11,5,18,blue,2)
 rect(11,-28,29,56,v(-28,28,'#ffec92','#ffb10c','#d86a10'),7,blue,2)
 oval(39,0,9,26,'#d4870b',blue,2)
 rect(37,-7,31,14,v(-7,7,'#fbffff','#819aaf'),3,blue,1.8)
 dot(68,0,7,'#354d65')
 line(66,-6*sin(r),70,6*sin(r),white,2)
 end()
}
// Each anchor has an assembled position and a separated position.
const layout=[
 [354,75,355,56,112,75,200,56],
 [264,252,151,186,112,216,49,186],
 [273,373,150,355,112,367,49,355],
 [457,381,569,355,608,367,671,355],
 [475,450,421,510,608,465,360,560],
 [249,487,201,510,112,495,49,510],
 [461,251,569,186,608,216,671,186]
]
function positions(u){return layout.map(([x,y,a,b,q,r,s,f])=>[mix(x,a,u),mix(y,b,u),mix(q,s,u),mix(r,f,u)])}
function board(u,i){
 const P=positions(u),z=mix(1,.67,u)
 sh(360,550,300,46,.26)
 if(u){
  push(0,0,1,0,u)
  c.setLineDash([6,8])
  for(const [x,y,a,b] of layout)line(x,y,a,b,'#639da4',2)
  for(let x of [278,440])line(x,245,x,512,'#639da4',2)
  line(355,56,355,205,'#639da4',2)
  end()
 }
 const [hx,hy]=P[i]
 light(hx,hy,115,'#fad9648a')
 const chassisY=mix(310,338,u)
 // Rear supports stay on the chassis while the two drive wheels move out.
 wheel(mix(456,438,u),mix(489,445,u),mix(57,23,u),0)
 wheel(mix(265,275,u),mix(481,445,u),mix(56,23,u),0)
 base(360,chassisY,z)
 casing(360,mix(310,288,u),z)
 face(360,mix(310,243,u),z,(hx-360)/570)
 push(P[0][0],P[0][1]+28*z,z);lidar(t);end()
 for(let n of [1,2,3,4,6]){
  let f=clamp(u*2.35-.35)
  if(i===n)f=1
  if(!f)continue
  let [x,y]=P[n]
  push(x,y,mix(.58,.88,u),0,f)
  if(n===4){
   motor(0,0,1,t*5)
   push(-138*u,0,1,0,u);c.scale(-1,1);motor(0,0,1,t*5);end()
  }else if(n===2)battery(0,0,1)
  else pcb(0,0,1,n)
  end()
 }
 const rot=i===5?t*1.6:0
 wheel(P[5][0],P[5][1],mix(62,53,u),rot)
 wheel(mix(417,518,u),mix(495,510,u),mix(54,53,u),rot)
 for(let n=0;n<P.length;n++){
  let [x,y,a,b]=P[n],d=a<x?1:-1
  let ex=x-d*(n===5?52:n===4?20:52)*mix(.86,1,u)
  let ey=y
  if(n===4){ex=x+27-30*u;ey=y+18*u}
  c.beginPath();c.moveTo(a,b);c.lineTo(a+(ex-a)*.53,b);c.lineTo(ex,ey)
  fill(null,'#ffffffdc',6);fill(null,n===i?'#006c63':'#628f98',n===i?3:2)
  dot(ex,ey,5,n===i?'#087467':'#547986',white,2)
  if(n===i){
   const radius=n===0?52:n===5?57:60
   push(x,y);c.setLineDash([10,6]);oval(0,0,radius+6,radius-4,null,'#007669',2.4);end()
  }
 }
 return P
}
function pulseLine(x,y,a,b,f,color){
 line(x,y,a,b,'#9cc8c7',2)
 if(f<0||f>1)return
 const dx=mix(x,a,f),dy=mix(y,b,f)
 push(dx,dy,1,Math.atan2(b-y,a-x))
 light(0,0,26,color+'80')
 path('M-16 -4H-3V-10L11 0L-3 10V4H-16Z',color,white,1.3);end()
}
function demo(i,sec,de){
 const T=(en,d)=>de?d:en,period=sec%4,p=period/4
 const label=(s,x,y,color=blue)=>{c.fillStyle=color;c.textAlign='center';c.font='bold 17px system-ui, sans-serif';c.fillText(s,x,y)}
 const teal='#00786d',amber='#bf5806',orange='#ef7915'
 if(i===0){
  push(96,100,.9);lidar(t);end()
  cart(411,143,.28)
  pulseLine(153,63,352,63,(p%0.5)*4,orange)
  pulseLine(352,90,153,90,(p%0.5)*4-1,teal)
  label(T('Light pulse','Lichtimpuls'),248,47,amber);label(T('Reflection','Reflexion'),248,119,teal)
  for(let n=0;n<3;n++)arc(337,76,15+n*7,-.85,.85,'#e58e32',2)
  label(T('Sensor','Sensor'),96,153);label(T('Cart','Wagen'),410,167)
 }else if(i===1){
  const stop=p>.45&&p<.91
  push(79,98,.68);lidar(t);end()
  pcb(253,75,1,1)
  pulseLine(129,75,187,75,(period%1),teal)
  pulseLine(319,75,376,75,(period%1),stop?orange:teal)
  wheel(418,75,44,4*(min(period,1.8)+max(period-3.64,0)))
  if(stop){dot(417,75,27,'#c7433a',white,3);rect(406,64,22,22,white,4)}
  label(stop?'20 cm':'90 cm',79,151);label(T('Program','Programm'),253,151);label(stop?T('Stop','Stopp'):T('Move','Fahren'),414,151,stop?'#b63530':teal)
 }else if(i===2){
  battery(105,86,1)
  for(const [a,b] of [[342,44],[342,112]]){
   line(179,80,252,80,teal,3);line(252,44,252,112,teal,3)
   line(252,b,a,b,teal,3)
   let k=(period*.85)%1
   for(let j=0;j<3;j++){let q=((k+j/3)%1)*3;dot(q<1?179+73*q:q<2?252:252+90*(q-2),q<1?80:q<2?mix(80,b,q-1):b,5,sun,amber,1)}
  }
  push(388,60,.55);lidar(t);end();pcb(388,113,.61,1)
  label(T('Battery','Akku'),103,155);label(T('Energy','Energie'),237,148,teal)
 }else if(i===3){
  const fast=p>.5
  pcb(77,78,.75,1);pcb(253,78,.95,3);motor(414,75,.73,t*5)
  pulseLine(126,77,190,77,(sec*1.3)%1,teal)
  line(315,77,364,77,'#82a3b2',2)
  let d=fast?8:3
  for(let n=0;n<4;n++)rect(316+12*n,68,d,18,orange,1)
  const angle=(Math.floor(sec/4)*16+min(period,2)*1.5+max(0,period-2)*6.5)
  wheel(464,76,33,angle)
  label(T('Signal','Signal'),76,153);label(T('Motor driver','Motortreiber'),251,153);label(fast?T('Faster','Schneller'):T('Slower','Langsamer'),419,153,teal)
 }else if(i===4){
  const r=t*3
  // Section through the rotor and the two permanent magnets.
  push(263,81);rect(-126,-51,223,105,v(-54,52,'#8297a9','#e3edf2','#45637a'),24,blue,3)
  rect(-107,-41,190,84,ink,13)
  rect(-96,-43,161,13,'#ed7454',5);rect(-96,29,161,13,'#408ad7',5)
  rect(-92,-8,256,16,v(-8,8,white,'#8eacbf','#42637b'),4)
  for(let j=0;j<3;j++){
   let f=r+j*TAU/3,y=sin(f)*16
   if(cos(f)<-.5)continue
   rect(-70,y-10,108,20,'#a24a17',7)
   for(let k=0;k<14;k++)rect(-66+k*7,y-10,5,20,v(y-10,y+10,'#ffc079','#ed8025','#aa4012'),2)
  }
  dot(162,0,9,blue);line(162-7*cos(r),-7*sin(r),162+7*cos(r),7*sin(r),white,3)
  arc(140,0,26,r,r+4,teal,4)
  end()
  for(let k of [-1,1]){line(62,81+k*15,137,81+k*15,k===1?blue:red,5);dot(65+70*(k<0?(sec*1.2)%1:1-(sec*1.2)%1),81+k*15,5,sun)}
  label(T('Current','Strom'),97,158);label(T('Rotor','Rotor'),247,158);label(T('Shaft','Welle'),413,158)
 }else if(i===5){
  // Top view. Equal angular speeds, then a smaller radius on the left.
  let f=smo(clamp((p-.10)/.75)),a=-f*1.1,x=324+76*(cos(a)-1),y=121+76*sin(a)
  c.setLineDash([6,6]);arc(248,121,76,-1.1,0,teal,4);c.setLineDash([])
  push(x,y,.76,a);rect(-37,-39,74,78,v(-39,39,'#fff5b4',sun),20,blue,3)
  path('M0 -31L-15 -9H-6V6H6V-9H15Z',blue)
  for(let j of [-1,1]){rect(j*39-9,-22,18,44,ink,6);for(let n=0;n<4;n++)rect(j*39-7,-21+((n*10+f*(j>0?153:67))%40),14,3,'#9bb2bb',1)}
  end()
  for(let j of [0,1]){wheel(72+j*99,79,36,f*(j?8:3.5));label(j?T('Right','Rechts'):T('Left','Links'),72+j*99,145);rect(46+j*99,22,j?58:25,7,j?orange:teal,4)}
  label(T('Left turn','Linkskurve'),419,101,teal)
 }else{
  pcb(103,82,1,6)
  rect(344,35,111,85,blue,10);rect(351,42,97,68,'#e9ffff',6)
  rect(389,120,21,12,blue);rect(365,130,68,6,blue,3)
  cross(399,71,16,teal)
  if(p>.45)check(430,95,16,teal)
  for(let j=1;j<=4;j++)arc(p<.5?332:178,77,j*31,(p<.5?PI:0)-.36,(p<.5?PI:0)+.36,j<=1+(period%2)*2?teal:'#b1d5d4',4)
  label(p<.5?T('New task','Auftrag'):T('Received','Empfangen'),253,30,teal)
  label('Lumi',104,157);label(T('Lab','Labor'),400,157)
 }
}
const units=[
 [['Distance sensor','The sensor sends out a pulse of light. The sooner the reflection returns from the cart, the closer the cart is.'],['Abstandssensor','Der Sensor sendet einen Lichtimpuls aus. Je schneller das Licht vom Wagen zurückkommt, desto näher steht er.']],
 [['Microcontroller','The chip runs a program. In this example, it tells the motors to stop when the cart is less than 30 cm away.'],['Mikrocontroller','Der Chip führt ein Programm aus. Hier gilt die Regel „Wenn der Abstand kleiner als 30 cm ist, stoppe die Motoren.“']],
 [['Battery','The battery stores energy. It supplies electricity to the sensor, the computer and the motors, even when Lumi is far from a socket.'],['Akku','Der Akku speichert Energie. Er liefert Strom für Sensor, Computer und Motoren, auch wenn keine Steckdose in der Nähe ist.']],
 [['Motor driver','The chip tells the driver how fast to turn the motor. The driver sends short bursts of power. Watch the wheel speed up as the bursts get longer.'],['Motortreiber','Der Chip gibt das Tempo vor. Der Treiber schaltet den Strom in kurzen Impulsen ein und aus. Beobachte, wie sich das Rad bei längeren Impulsen schneller dreht.']],
 [['Electric motors','Inside a motor, magnetic forces turn a part called the rotor. Its shaft carries this rotation to a wheel. Lumi has one motor for each drive wheel.'],['Elektromotoren','Magnetische Kräfte drehen den Rotor im Motor. Über eine Welle gelangt die Drehung zum Rad. Jedes Antriebsrad von Lumi hat einen eigenen Motor.']],
 [['Wheels','Look down at Lumi from above. When both wheels roll forward and the right wheel turns faster, Lumi curves to the left.'],['Räder','Schau von oben auf Lumi. Wenn beide Räder vorwärts rollen und sich das rechte schneller dreht, fährt Lumi eine Linkskurve.']],
 [['Communication module','The lab can send Lumi a task by radio. The module receives the message and sends back a confirmation. Lumi plans the route.'],['Funkmodul','Das Labor kann Lumi per Funk einen Auftrag schicken. Das Modul empfängt die Nachricht und bestätigt den Empfang. Den Weg plant Lumi selbst.']]
]
const symbols={
 whole:'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5m-9 5v10',
 split:'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 zoom:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 close:'M5 5l14 14M5 19 19 5',pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8Z'
}
const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='pause'?4:2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+symbols[k]+'"/></svg>'
const progress={index:0,seen:new Set(),split:true}
const css=`:host{display:block;color:#12383e;--ink:#12383e;--quiet:#426269;--line:#cbdedb;--panel:#fff;--sel:#096c62;--sub:#e1f3eb;--accent:#007368;--green:#00695c;--soft:#f1f8f6;container-type:inline-size;font:16px/1.48 system-ui,sans-serif}
:host([dark]){--ink:#effff8;--quiet:#c1dad8;--line:#466764;--panel:#162e31;--sub:#244542;--accent:#7fe1cc;--green:#94f3d9;--soft:#1d393d;color:#effff8}
*{box-sizing:border-box}
h2,h3,p{margin:0}
h2,h3{font-weight:720;letter-spacing:-.036em;line-height:1.14}
h2{font-size:clamp(25px,2.8cqw,35px)}
h3{font-size:clamp(21px,2cqw,27px);overflow-wrap:anywhere}
button{color:inherit;appearance:none;background:transparent;border:0;border-radius:12px;cursor:pointer;min-height:44px;font:inherit;font-weight:650;line-height:1.2;display:flex;align-items:center;justify-content:center;gap:7px;touch-action:manipulation;transition:background .16s,box-shadow .16s}
button:focus-visible{outline:3px solid #1668d7;outline-offset:3px}
svg{width:21px;height:21px;flex:none}
button:hover{box-shadow:0 2px 6px #14374428}
.kicker{font-size:11px;font-weight:750;letter-spacing:.15em;color:var(--green);text-transform:uppercase;margin-bottom:6px}
header,.title,.controls,.modes,.progress,.small{display:flex;gap:10px;align-items:center}
header{justify-content:space-between;margin-bottom:20px;gap:16px}
header p,.explain,footer{color:var(--quiet)}
header p{font-size:15px;margin-top:8px}
.progress{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:12px 17px;flex-direction:column;align-items:stretch;gap:7px;color:var(--green);font-size:14px;font-weight:700;white-space:nowrap;min-width:170px}
.segments{display:flex;gap:4px}
.segments i{flex:1;background:var(--line);border-radius:5px;height:6px}
.segments .found{background:var(--accent)}
.layout{display:grid;grid-template-columns:1.21fr 1fr;gap:clamp(14px,1.8cqw,25px)}
.frame,.detail,.list button{border:1px solid var(--line);background:var(--panel);border-radius:21px;min-width:0}
.frame{display:flex;flex-direction:column;padding:14px;gap:7px;background:radial-gradient(ellipse at 48% 48%,#fbfcf4 3%,#e0f3f0 90%);color:#163d4b}
.controls{justify-content:space-between}
.modes{padding:4px;border-radius:15px;background:#d3eae6;gap:4px}
.modes button{font-size:14px;padding:8px 14px;min-height:40px}
.modes [aria-pressed=true]{background:white;color:#005e55;box-shadow:0 2px 4px #163c4521}
.square{border:1px solid var(--line);background:var(--soft);width:44px;flex-shrink:0}
.expand{background:white;border-color:#c1dbd8}
.art{position:relative;width:100%;margin:auto;background-image:radial-gradient(#458f9323 1px, transparent 1px);background-size:18px 18px}
canvas{display:block;width:100%;height:auto}
.pin{position:absolute;transform:translate(-50%,-50%);padding:0;min-width:44px;min-height:44px;width:9%;aspect-ratio:1;border-radius:50%;font-weight:750}
.pin:hover{box-shadow:none}
.pin b{display:grid;place-items:center;width:77%;aspect-ratio:1;border-radius:50%;background:white;color:#13445b;border:2px solid #68a09e;box-shadow:0 3px 4px #19344a15;font-size:clamp(15px,1.5cqw,22px)}
.pin:hover b,.pin:focus-visible b{border-color:#006c63;background:#d7f8e9}
.pin[aria-pressed=true] b{color:#143249;background:#ffca3c;border-color:#fff;box-shadow:0 0 0 3px #085e61,0 4px 9px #073e5352}
.side{display:flex;flex-direction:column;gap:13px;min-width:0}
.detail{display:flex;flex-direction:column;flex:1;justify-content:space-between;padding:18px 20px;gap:13px}
.title{justify-content:space-between}
.small{color:var(--accent);font-size:12px;font-weight:750;letter-spacing:.1em}
.scene{background:#edf8f7;border-radius:13px;overflow:hidden}
.explain{font-size:clamp(15px,1.38cqw,17px);min-height:4.5em}
.list{display:grid;gap:8px;grid-template-columns:1fr 1fr}
.list button{overflow-wrap:anywhere;border-radius:13px;font-size:clamp(13px,1.2cqw,16px);min-height:50px;justify-content:flex-start;padding:8px 10px;text-align:left}
.list button:last-child{grid-column:span 2}
.list b{width:27px;height:27px;display:grid;place-items:center;border-radius:50%;font-size:14px;color:var(--green);background:var(--sub);flex-shrink:0}
.list [data-done] b{box-shadow:inset 0 0 0 2px var(--accent)}
.list button[aria-pressed=true]{color:white;border-color:var(--sel);background:var(--sel)}
.list [aria-pressed=true] b{background:#ffcf47;color:#17364a;box-shadow:none}
.list button:hover:not([aria-pressed=true]){background:var(--sub)}
footer{margin-top:13px;font-size:13px}
dialog{background:transparent;padding:0;border:0;width:min(94vw,96vh,1100px);max-width:96vw;max-height:96dvh;border-radius:20px}
dialog::backdrop{background:#072231c9}
dialog .pin b{font-size:clamp(16px,2.6vh,26px)}
.caption{display:none}
dialog .caption{display:block;text-align:center;font-size:18px;font-weight:720;margin-bottom:6px}
@container(max-width:940px){.layout{grid-template-columns:1fr 1fr}.frame{padding:9px}.modes button{padding:7px 10px;font-size:13px}.list button{padding:6px 7px;min-height:46px}.detail{padding:13px;gap:9px}.explain{min-height:0}.list{gap:6px}.side{gap:9px}}
@container(min-width:730px) and (max-width:880px){.modes svg{display:none}.modes button{padding:5px 8px}.list{grid-template-columns:1fr 1fr}.list button{font-size:13px}.list b{width:22px;height:22px}.controls{gap:4px}}
@container(max-width:729px){.layout{grid-template-columns:1fr}.art{max-width:635px}.frame{padding:12px}.list button{font-size:15px}.explain{font-size:16px}.scene canvas{max-width:520px;margin:auto}.pin b{font-size:17px}.detail{padding:17px}.progress{min-width:138px}.side{gap:12px}}
@container(max-width:550px){header{display:block;margin-bottom:12px}header p{font-size:14px}.progress{flex-direction:row;align-items:center;padding:0;background:none;border:0;white-space:normal;margin-top:9px;font-size:13px}.segments{flex:1}.frame{padding:7px}.modes{flex:1}.modes button{flex:auto;font-size:13px;gap:4px;padding:5px}.controls{gap:5px}.modes svg{width:17px}.detail{padding:13px}.list button{font-size:13px}.pin b{width:72%;font-size:15px}.explain{font-size:15px}.list b{font-size:13px;width:23px;height:23px}h3{font-size:20px}.small{font-size:11px}}
@container(max-width:400px){.modes svg{display:none}.modes button{font-size:12px;padding:4px}.list{grid-template-columns:1fr}.list button:last-child{grid-column:auto}.frame{padding:5px}.pin b{width:65%}.list button{font-size:14px}}
@media(prefers-reduced-motion:reduce){button{transition:none}}
.short{display:none}
@container(max-width:355px){.modes .short{display:inline}.modes .full{display:none}.modes button{font-size:13px}.modes{min-width:0}.controls{gap:4px}.scene{margin:0 -6px}.explain{font-size:14px}.pin{min-width:40px;min-height:40px}}
`
class LumiParts extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'})}
 el(s){return this.shadowRoot.querySelector(s)}
 all(s){return [...this.shadowRoot.querySelectorAll(s)]}
 connectedCallback(){
 const de=this.de=this.lang==='de',T=this.T=(a,b)=>de?b:a
 this.data=units.map(u=>u[de?1:0])
 this.quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
 this.paused=this.quiet;this.time=0;this.prevU=-1;this.u=+progress.split;this.index=progress.index
 this.shadowRoot.innerHTML=`<style>${css}</style>
 <header><div><div class="kicker">${T('Robot parts','Roboterteile')}</div>
 <h2>${T('What’s inside Lumi?','Was steckt in Lumi?')}</h2>
 <p>${T('Tap a number to see how a part works. Switch views to see where it fits.','Tippe auf eine Zahl und entdecke die Funktion. Wechsle die Ansicht, um zu sehen, wo das Teil sitzt.')}</p></div>
 <div class="progress"><span role="status"></span><div class="segments" aria-hidden="true">${units.map(()=>'<i></i>').join('')}</div></div></header>
 <div class="layout"><div class="frame"><div class="controls">
 <div role="group" aria-label="${T('Robot view','Roboteransicht')}" class="modes">
 <button data-view="0">${icon('whole')}<span class="full">${T('Assembled','Zusammengebaut')}</span><span class="short">${T('Whole','Ganz')}</span></button>
 <button data-view="1">${icon('split')}<span class="full">${T('Exploded view','Explosionsansicht')}</span><span class="short">${T('Apart','Zerlegt')}</span></button></div>
 <button class="expand square"></button></div>
 <div class="art"><canvas width="1440" height="1200" aria-hidden="true"></canvas>
 ${this.data.map(([name],j)=>`<button data-index="${j}" aria-label="${j+1}. ${name}" title="${name}" class="pin"><b>${j+1}</b></button>`).join('')}</div>
 <div class="caption" aria-live="polite"></div></div>
 <div class="side"><div class="detail">
 <div class="title"><div><div class="small"></div><h3></h3></div><button class="pause square"></button></div>
 <div class="scene"><canvas width="1040" height="356" aria-hidden="true"></canvas></div>
 <p class="explain" aria-live="polite"></p></div>
 <div class="list" role="group" aria-label="${T('Select a part','Bauteil auswählen')}">${this.data.map(([name],j)=>`<button data-index="${j}"><b>${j+1}</b>${name}</button>`).join('')}</div></div></div>
 <footer>${T('Lumi is a teaching model. The seven parts are shown at different scales.','Lumi ist ein Lernmodell. Die sieben Bauteile sind unterschiedlich stark vergrößert.')}</footer>
 <dialog aria-label="${T('Lumi up close','Lumi in Großansicht')}"></dialog>`
 const stage=this.el('.art canvas'),small=this.el('.scene canvas'),dlg=this.el('dialog'),frame=this.el('.frame')
 this.ctx=stage.getContext('2d');this.mini=small.getContext('2d')
 for(const g of [this.ctx,this.mini]){g.setTransform(2,0,0,2,0,0);g.lineCap=g.lineJoin='round'}
 this.pins=this.all('.pin')
 this.all('button').forEach(b=>b.type='button')
 this.all('[data-index]').forEach(b=>{
   b.onclick=()=>this.select(+b.dataset.index,true)
   b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!this.motion&&!dlg.open)this.hover=setTimeout(()=>this.select(+b.dataset.index,false),250)}
   b.onpointerleave=()=>clearTimeout(this.hover)
 })
 stage.onclick=e=>{
  const r=stage.getBoundingClientRect(),x=720*(e.clientX-r.left)/r.width,y=600*(e.clientY-r.top)/r.height
  const p=positions(smo(this.u))
  if(smo(this.u)>.5){p.push([300,510],[518,510])}else{p.push([417,495])}
  let best=75,k=-1
  p.forEach(([a,b],n)=>{const d=Math.hypot(a-x,b-y);if(d<best){best=d;k=n}})
  if(k!==-1)this.select(k<7?k:k===7&&this.u>.5?4:5,true)
 }
 this.all('[data-view]').forEach(b=>b.onclick=()=>{
  const target=+b.dataset.view
  if(target===+progress.split)return
  progress.split=!!target
  this.motion=this.quiet?null:{from:this.u,target,elapsed:0}
  if(!this.motion)this.u=target
  this.buttons();this.paint();this.start()
 })
 this.el('.pause').onclick=()=>{this.paused=!this.paused;this.last=null;this.buttons();this.start()}
 this.el('.expand').onclick=()=>{
  if(dlg.open){dlg.close();return}
  dlg.append(frame);dlg.showModal();this.buttons();this.paint()
 }
 dlg.onclose=()=>{this.el('.layout').prepend(frame);this.buttons();this.el('.expand').focus({preventScroll:true});this.paint()}
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
 const theme=()=>this.toggleAttribute('dark',document.documentElement.dataset.theme==='dark')
 theme();this.theme=new MutationObserver(theme)
 this.theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
 this.select(this.index,false)
 this.observer=new IntersectionObserver(([entry])=>{
   this.visible=entry.isIntersecting
   if(this.visible){this.start()}else{cancelAnimationFrame(this.raf);this.raf=0;this.last=null}
 })
 this.observer.observe(this)
 }
 disconnectedCallback(){
  clearTimeout(this.hover);this.theme?.disconnect();this.observer?.disconnect()
  cancelAnimationFrame(this.raf);this.raf=0
 }
 buttons(){
 const T=this.T
 this.all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.view===+progress.split))
 const set=(s,k,name)=>{const b=this.el(s);b.innerHTML=icon(k);b.title=name;b.setAttribute('aria-label',name)}
 const zoomed=this.el('dialog').open
 set('.expand',zoomed?'close':'zoom',zoomed?T('Close','Schließen'):T('Enlarge robot','Roboter vergrößern'))
 set('.pause',this.paused?'play':'pause',this.paused?T('Play animation','Animation abspielen'):T('Pause animation','Animation anhalten'))
 }
 select(i,mark){
  clearTimeout(this.hover)
  this.index=i;progress.index=i
  if(mark)progress.seen.add(i)
  this.time=this.paused?1.45:0
  const [name,explain]=this.data[i],T=this.T
  this.el('h3').textContent=name
  this.el('.caption').textContent=(i+1)+' · '+name
  this.el('.small').textContent=T('PART ','BAUTEIL ')+'0'+(i+1)+' / 07'
  this.el('.explain').textContent=explain
  this.el('[role=status]').textContent=progress.seen.size+' / 7 '+T('explored','entdeckt')
  this.all('.segments i').forEach((b,j)=>b.classList.toggle('found',progress.seen.has(j)))
  this.all('[data-index]').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.index===i);b.toggleAttribute('data-done',progress.seen.has(+b.dataset.index))})
  this.buttons();this.paint();this.start()
 }
 paint(){
  t=this.time+.72;c=this.ctx;c.clearRect(0,0,720,600)
  const p=board(smo(this.u),this.index)
  if(this.prevU!==this.u){
    this.pins.forEach((b,j)=>{b.style.left=p[j][2]/7.2+'%';b.style.top=p[j][3]/6+'%'})
    this.prevU=this.u
  }
  c=this.mini;c.clearRect(0,0,520,178)
  demo(this.index,this.time,this.de)
 }
 start(){
  if(!this.isConnected||!this.visible||this.raf||this.paused&&!this.motion)return
  this.raf=requestAnimationFrame(now=>{
   this.raf=0
   const dt=this.last==null?0:Math.min(250,now-this.last)
   if(this.last==null||dt>=32||this.motion){
    if(!this.paused)this.time+=dt/1000
    if(this.motion){
      this.motion.elapsed+=dt
      this.u=mix(this.motion.from,this.motion.target,clamp(this.motion.elapsed/780))
      if(this.motion.elapsed>=780)this.motion=null
    }
    this.paint();this.last=now
   }
   this.start()
  })
 }
}
customElements.define('lumi-parts',LumiParts)
})()

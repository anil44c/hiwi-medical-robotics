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
function bot(x,y,z,o={}){
 let {roll=0,look=0,tilt=0,boom=0,brake=false,happy=false,blink=false,power=1,alert=0,cargo=true}=o;
 let bob=sin(t*3)*2.1,open=1-.93*Math.pow(max(0,cos(t*2.9+.3)),170);
 push(x,y,z);sh(5,239,317,53,.42);sh(-9,236,227,22,.58)
 wheel(96,179,57,roll);wheel(-95,171,56,roll)
 rect(-174,69,355,124,v(70,194,'#203d56','#172e43','#0c1829'),50)
 rect(-184,120,370,51,h(-180,181,'#19364d','#4b6170','#19324b','#0e253b'),23)
 rect(-161,151,313,8,h(-161,150,'#fc8018','#ffbe22','#ffda64'),4)
 for(let i=0;i<5;i++)rect(-46+i*12,166,6,12,'#071323',3)
 rect(128,133,40,9,brake?red:sky,4);rect(-172,132,18,8,'#ff7146',4)
 wheel(-111,177,62,roll);wheel(57,185,54,roll*62/54)
 if(boom>.005){
  push(0,0,1,0,boom);for(let p of [-64,59]){c.setLineDash([6,8]);line(p,90,p,0,'#2cb4ba',2);line(p,-60,p,-175,'#2cb4ba',2);c.setLineDash([])}
  rect(-124,51,255,36,'#127d81',18);oval(3,53,126,21,'#199997');chip(0,47,.85);end()
 }
 push(0,-73*boom+bob*.3)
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
 push(0,-156*boom+bob,1,tilt);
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
 push(-6,-206-62*boom);lidar(t,power>0);end()
 if(alert>.01){push(184,-220,alert,.28);for(let j=-1;j<2;j++){push(0,0,1,j*.62);line(0,-18,0,-48,red,9);end()}end()}
 end();end()
}
function plant(x,y,s=1){
 push(x,y,s);sh(5,0,112,17);
 for(let i=0;i<10;i++){let a=sin(i*3.8)*1.12;push(0,-77,1+(i%3)*.17,a);
 path('M0 0 Q-64 -69 1 -163 Q57 -60 0 0',i%3==0?'#62b88a':i%2?'#158978':'#0d6868');line(0,0,1,-128,'#89d9a479',2);end()}
 path('M-65 -103H65L53 -12 Q49 5 0 4 Q-49 5 -53 -12Z',h(-65,65,'#8eb9bb','#fffdea','#b2ccc7'))
 rect(-68,-113,136,18,h(-68,68,'#b4d2d1',white,'#cddfdc'),6);end()
}
const BW=884,BH=623,X=i=>100+114*i,Y=i=>159+i*98,dir=[[1,0],[0,1],[-1,0],[0,-1]]
function windowArt(x){
 push(x,6)
 rect(-4,-6,182,98,'#8ebcbd',10);rect(0,-4,174,90,'#fffdf3',7);rect(6,-2,162,80,v(0,79,'#75d9f6','#def7f4'))
 for(let j=0;j<7;j++){
 let a=6+j*23,b=34+15*cos(j*22.9)
 rect(a,b,24,76-b,j%2?'#9fcedd':'#abdbe6')
 for(let z=b+5;z<60;z+=11)rect(a+6,z,6,6,'#ddfeff')
 }
 for(let j=0;j<11;j++)dot(15+j*14,71+6*cos(j*4),10,j%2?'#75c29d':'#9ed994')
 path('M17 77L57 -2H84L44 77ZM57 77L97 -2H105L65 77Z','#ffffff59')
 rect(83,0,7,82,white);rect(-10,78,194,12,'#7caead',5);rect(-10,74,194,11,'#fffefd',6);end()
}
function hospital(l,de){
 rect(0,0,BW,BH,v(0,120,'#97d1d2','#bcdfdd','#e5f5ec'))
 rect(0,97,BW,24,'#77afb4');rect(0,109,BW,10,'#427e88')
 windowArt(47);windowArt(276)
 push(576,0)
 rect(-102,6,204,115,'#518893',12);rect(-97,10,194,110,white,8)
 for(let i of [-1,1]){
 let a=i<0?-90:2
 rect(a,16,88,103,v(10,120,'#51b7ba','#16949d'),5)
 rect(a+18,36,52,54,'#08707f',9);rect(a+21,39,46,48,v(36,74,'#6fb3c9','#baecee'),7)
 }
 rect(-59,0,118,32,blue,8)
 cross(-36,16,10,mint);txt(l===2?'B 02':de?'LABOR':'LAB',10,23,19,white)
 end()
 rect(755,12,74,76,white,5,'#87b6b5',2);rect(760,17,64,66,'#def0d9',2)
 dot(792,51,24,'#27a894');cross(792,51,15,white)
 rect(0,119,BW,504,v(119,623,'#83babb','#a6d6cc','#86bbbe'))
 for(let i=0;i<5;i++) for(let j=0;j<7;j++){
 const x=X(j),y=Y(i)
 rect(x-56,y-46,112,97,'#699fa7',12);rect(x-56,y-48,112,95,v(y-45,y+47,'#e1f3ea','#c1e3df'),11,'#edfdf5',1.8)
 line(x-43,y+44,x+43,y+44,'#abd4d2',2)
 for(let z of [-1,1])dot(x+z*48,y+z*38,1.8,'#a4cdcb')
 }
 for(let i=0;i<2;i++)path('M'+(60+230*i)+' 112h184l-332 501H'+(-272+230*i)+'Z','#fffbe745')
 for(let j of [9,875]){rect(j-11,110,22,523,h(j-11,j+11,'#387885','#abcfd1','#5994a4'),8)}
 for(let j of [16,238,687,855])plant(j,126,.23)
}
function pod(x,y,w,hgt){
 sh(x+w/2+4,y+hgt+10,w*.78,39,.32)
 rect(x-1,y+6,w+2,hgt+10,'#48858d',15)
 rect(x,y-4,w,hgt+15,v(y,y+hgt+11,'#bee9e4','#95c6c6','#61acac'),15)
 rect(x,y-17,w,hgt+8,v(y-15,y+hgt,'#f1fffa','#c8e5de'),15,'#fcfff5',3)
 rect(x+7,y-10,w-14,hgt-6,'#acd5d0',11)
}
function bed(x,y,s){
 push(x,y,s)
 sh(0,38,78,21)
 rect(-68,-34,140,77,'#558e9e',15)
 rect(-70,-45,140,77,white,14,'#7baeb5',2)
 rect(-60,-38,121,63,'#e4f4ed',12)
 rect(-58,-32,37,54,'#c8dede',9);rect(-58,-35,37,51,white,10,'#c1d9d4',2)
 rect(-11,-43,71,79,v(-44,36,'#91e3ed','#51bdcf','#3898b5'),8)
 rect(-15,-42,15,78,'#aeedf0',6)
 line(32,-34,30,19,'#88dee3',3)
 for(let j of [-71,68]){rect(j-3,-48,9,83,'#578695',5);rect(j-3,-49,9,78,'#f8fffa',5)}
 end()
}
function desk(x,y,s){
 push(x,y,s);sh(5,38,96,23)
 rect(-89,-16,178,64,'#55969b',11);rect(-89,-28,178,65,white,11);rect(-83,-23,166,55,'#c7e9e3',9)
 rect(-49,-35,53,48,'#669ba2',5)
 rect(-67,-59,87,56,ink,8,'#53868d',3);rect(-61,-53,75,43,'#146478',5)
 path('M-55 -31H-39L-33 -40L-24 -20L-18 -44L-12 -31H8',null,mint,3)
 rect(-60,8,72,17,'#508796',4)
 for(let n=0;n<8;n++)for(let m=0;m<2;m++)rect(n*8-56,11+m*7,6,4,'#d0f7e8',.8)
 for(let j=0;j<3;j++){rect(32+j*15,-18,11,38,white,4);rect(32+j*15,-22,11,9,[sun,red,sea][j],2)}
 rect(28,7,49,10,'#45929c',2)
 end()
}
function island(col,row,w,n,style){
 let x=X(col)-49,y=Y(row)-33,W=114*w-17,H=98*n-22
 pod(x,y,W,H)
 c.save()
 rect(x+6,y-9,W-12,H-8,style==='garden'?'#78b195':'#b0d7d4',11)
 c.clip()
 if(style==='garden')for(let j=0;j<30*w*n;j++){
 let u=x+W*(.5+.47*sin(j*119)),v1=y+H*(.4+.46*cos(j*6.8))
 push(u,v1,.8,j*2.7);oval(0,0,10,18,['#349383','#b0d17a','#67b77c','#459879'][j%4]);end()
 }
 c.restore()
 const size=min(1,n*.88)
 if(style==='ward')for(let j=0;j<n;j++)bed(x+W*.43,y+H/n*(j+.5)-6,size)
 if(style==='desk')desk(x+W*.5,y+H*.47,.94)
 if(style==='plant')plant(x+W/2,y+H*.75,.39)
 if(style==='room') {desk(x+W*.34,y+65,.88);bed(x+W*.64,y+151,1);plant(x+W*.87,y+68,.33);plant(x+W*.11,y+166,.35)}
 if(style==='garden'){for(let i=0;i<w;i++)plant(x+(i+.5)*W/w,y+H*.7,.28)}
 else if(style==='ward')plant(x+W*.86,y+H*.62,.27)
}
function scenery(l,de){
 hospital(l,de)
 if(l===0){
 island(0,0,3,2,'room');island(3,0,1,2,'garden')
 island(4,0,1,1,'plant');island(6,0,1,1,'plant')
 island(0,2,1,2,'garden');island(1,2,3,1,'ward')
 island(4,2,1,1,'plant');island(6,2,1,2,'garden')
 island(0,4,2,1,'desk');island(2,4,3,1,'garden');island(5,4,2,1,'ward')
 }else if(l===1){
 island(0,0,4,1,'garden');island(4,0,1,1,'plant');island(6,0,1,1,'plant')
 island(0,1,2,2,'ward');island(3,2,2,2,'room');island(5,2,2,1,'desk')
 island(5,3,2,2,'ward');island(3,4,2,1,'garden')
 }else{
 island(0,0,1,3,'garden');island(0,3,1,2,'plant')
 island(2,0,1,1,'plant');island(3,0,3,1,'garden')
 island(6,0,1,3,'garden');island(6,3,1,2,'plant')
 island(2,3,3,2,'room')
 }
}
function target(x,y,de,done){
 push(x,y)
 rect(-55,-45,110,92,'#10877a',14);rect(-54,-47,108,88,v(-47,39,'#82f0c4','#23c19e'),12,white,3)
 let b=-21+sin(t*3)*3;sh(0,10,40,9)
 push(0,b)
 path('M-30 -8 A30 30 0 1 1 30 -8Q30 8 0 32Q-30 8 -30 -8Z',white,'#118377',2)
 if(done)check(0,-8,30,sea)
 else{
 path('M-6 -23V-11L-17 5Q-19 10 -13 10H13Q19 10 17 5L6 -11V-23',null,sea,4)
 line(-9,-24,9,-24,sea,4)
 path('M-8 -3L-14 6H14L8 -3Z','#10ba9d');dot(1,-8,2.4,sun)}
 end()
 rect(-43,11,86,30,blue,12);txt(de?'LABOR':'LAB',0,33,19,white)
 for(let j of [-1,1])sparkle(40*j,-24+9*j,8+4*sin(4*t+j),white)
 end()
}
function heading(x,y,angle){
 push(x,y,1,angle);let r=52+18*max(0,-sin(angle))+2*cos(t*5)
 push(r,0);path('M-6 -12L7 0L-6 12',null,white,13);path('M-6 -12L7 0L-6 12',null,'#0065cf',7);end();end()
}
function drawBoard(canvas,base,s){
 c=canvas.getContext('2d');c.save();c.scale(canvas.width/BW,canvas.height/BH);c.lineJoin='round';c.lineCap='round'
 c.drawImage(base,0,0,BW,BH)
 let [gx,gy]=s.map.goal
 const x=X(s.posX),y=Y(s.posY)
 let xy=s.trail.map(q=>[X(q[0]),Y(q[1])])
 if(xy.length){
 c.setLineDash([6,14]);c.beginPath();for(let [a,b] of xy)c.lineTo(a,b);c.lineTo(x,y);fill(null,'#1a998b',6);c.setLineDash([])
 for(let [a,b] of xy)dot(a,b,7,white,sea,3)}
 const [sx,sy]=s.map.start
 rect(X(sx)-53,Y(sy)-45,106,88,'#fff2bf',12,'#efaa22',3)
 if(s.trail.length>1)dot(X(sx),Y(sy),10,sun,white,4)
 if(s.level===2)cart(X(1),Y(s.cart)+38,.215)
 if(s.glow){const [tx,ty,block]=s.glow;rect(X(tx)-50,Y(ty)-42,100,81,block?'#ff775258':'#2ec7ad50',15,block?red:sea,4)}
 target(X(gx),Y(gy),s.de,s.mode==='won')
 if(s.mode==='won'){for(let j=0;j<45;j++){let f=(j*.147+t*.53)%1;push(437+425*sin(j*52+t*.4),-30+680*f,1,j+t*3);rect(-4,-9,8,18,[sun,mint,'#fd7767','#6a77fa'][j%4],3);end()}}
 bot(x,y-9,.214,{happy:s.mode==='won',roll:s.dist*8,tilt:.025*sin(t*3),look:cos(s.rot)*.52,alert:s.bump})
 if(s.mode!=='won'&&s.mode!=='pass')heading(x,y,s.rot)
 c.restore()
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
const levels=[
 {start:[1,3,0],goal:[5,1],tiles:['.....#.','....###','.....#.','.#####.','.......'],limit:8,palette:['F','L','R']},
 {start:[0,4,0],goal:[5,1],tiles:['.....#.','..#####','..#....','###....','###....'],limit:5,palette:['F','L','R','2','3']},
 {start:[1,4,3],goal:[5,4],tiles:['.#.....','.#####.','.#####.','.#...#.','.#...#.'],limit:4,palette:['F','L','R','I']}
]
function blocked(s,x,y){return s.map.tiles[y]?.[x]!=='#'||s.level===2&&x===1&&y===s.cart}
const glyphs={
 F:'M12 20V4m-7 7 7-7 7 7',L:'M18 20v-6a6 6 0 0 0-6-6H4m5-5L4 8l5 5',R:'M6 20v-6a6 6 0 0 1 6-6h8m-5-5 5 5-5 5',
 loop:'M4 11V8a3 3 0 0 1 3-3h12l-3-3m3 3-3 3m4 5v3a3 3 0 0 1-3 3H5l3 3m-3-3 3-3',
 I:'M4 20v-7q0-5 5-5h7m-4-4 4 4-4 4M20 3v10',run:'M6 4v16l14-8Z',pause:'M8 5v14m8-14v14',step:'M5 5v14l11-7zM20 4v16',
 reset:'M4 11a8 8 0 1 1 1 5M4 5v6h6',undo:'M4 11h10q6 0 6 6v2M10 5l-6 6 6 6',
 clear:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15m-9 4v7m4-7v7',
 help:'M9 9a3 3 0 1 1 4.5 2.6Q12 12 12 14m0 3v.1 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 bulb:'M9 18h6m-5 3h4m-5-6c0-2-3-2-3-7a6 6 0 0 1 12 0c0 5-3 5-3 7z',
 lab:'M9 3h6M10 3v6L4 18q-1 3 2 3h12q3 0 2-3l-6-9V3M7 14h10',
 close:'M6 6l12 12M6 18 18 6',ok:'M4 12l5 5L20 6',plus:'M5 12h14M12 5v14',
 flag:'M5 21V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1',code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 stop:'M5 5h14v14H5Z',eye:'M2 12Q12 -3 22 12Q12 27 2 12 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
}
const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="'+(['run','stop'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k==='pause'?4:2.2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>'
const css=`:host{display:block;color:#112f42;--navy:#112f42;--teal:#007669;--faint:#526d76;--edge:#d4e4e3;--paper:#fff;--soft:#f0f7f6;font:16px/1.35 "Lumi Sans",system-ui,sans-serif;container-type:inline-size;text-align:left}
:host(:not([standalone])){width:min(100%,clamp(920px,124vh,1280px));margin:0 auto 36px;scroll-margin-top:6px}
*{box-sizing:border-box}
h2,h3,p{margin:0}
h2,h3{font-weight:750;line-height:1.16;letter-spacing:-.04em}
h2{font-size:clamp(23px,2.52cqw,35px)}
h3{font-size:clamp(20px,1.94cqw,28px)}
button{cursor:pointer;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;line-height:1.15;font:inherit;font-weight:700;color:inherit;background:none;border:0;padding:0;touch-action:manipulation;border-radius:12px;transition:background .15s,filter .15s,transform .15s}
button:hover:enabled{filter:brightness(.96);transform:translateY(-1px)}
button:active:enabled{transform:translateY(2px);filter:brightness(.9)}
button:focus-visible{outline:3px solid #1974d5;outline-offset:3px;z-index:2}
button:disabled{opacity:.48;cursor:default}
button svg{flex-shrink:0}
[hidden]{display:none!important}
.game{max-width:1280px;margin:0 auto}
.top,.brand,.levels,.tools,.switch,.row,.goal,.editbar,.runbar,.feedback,.result{display:flex;align-items:center}
.top{justify-content:space-between;gap:12px;margin-bottom:clamp(14px,2.1cqw,28px)}
.brand{gap:9px}
.avatar{display:block;width:60px;height:60px;object-fit:contain}
.levels,.switch{border-radius:16px;background:#dfedea;padding:5px;gap:4px}
.levels button,.switch button{min-height:44px;padding:7px 15px;font-size:15px;color:#425e67}
.levels button b{display:grid;place-items:center;background:#fff9;color:#44646c;border-radius:50%;width:26px;height:26px;font-size:14px}
.levels b svg{width:16px}
.levels button[aria-pressed=true]{color:white;background:#096f67;box-shadow:0 3px 6px #005b5e1c}
.levels button[aria-pressed=true] b{background:#ffcf54;color:#203a41}
.switch{border-radius:13px;padding:4px;gap:0}
.switch button{font-size:14px;min-height:36px;padding:5px 11px;border-radius:10px}
.switch [aria-pressed=true]{color:var(--navy);background:white;box-shadow:0 1px 5px #11584921}
.tools{gap:10px}
.bordered{border:1.5px solid var(--edge);background:var(--paper);min-width:44px;min-height:44px}
.layout{display:grid;grid-template-columns:1.48fr 1fr;align-items:stretch;gap:clamp(16px,2cqw,28px)}
.world,.workbench{min-width:0;background:var(--paper);box-shadow:0 10px 24px #204a5409,0 3px 1px #1948420b;border:1px solid var(--edge);border-radius:26px}
.world{padding:clamp(13px,1.45cqw,21px);display:flex;flex-direction:column;justify-content:space-between;gap:16px}
.goal{gap:12px;padding:3px 3px 0}
.target,.feedback i,.medal{display:grid;place-items:center;flex:none}
.target{width:45px;height:45px;border-radius:15px;background:#d7f6e8;color:#047565}
.target svg{width:26px;height:26px}
.goal span,.faint,.count,.editbar,.feedback span,.reward{font-size:15px;color:var(--faint)}
.goal span{display:block;margin-top:3px}
.hint{margin-left:auto;background:#fff4cb;border:1px solid #f3de87;color:#75500c;font-size:15px;min-height:42px;padding:7px 14px;gap:5px}
.board{position:relative;overflow:hidden;border-radius:17px;background:#cbe9df;isolation:isolate}
.board canvas{width:100%;height:auto;display:block}
.feedback{min-height:74px;padding:12px 15px;gap:13px;border-radius:15px;background:var(--soft);color:var(--navy)}
.feedback i{width:38px;height:38px;border-radius:50%;background:#daedea;color:#077166}
.feedback strong,.feedback span{display:block}
.feedback span{margin-top:3px}
.feedback.good{background:#d8f6e6;color:#0a5743}
.feedback.warn{background:#fff0d3;color:#7a4009}
.feedback.warn i{color:#8f4e1f;background:#ffe0ad}
.feedback:is(.warn,.good) span{color:inherit}
.workbench{padding:clamp(18px,2.1cqw,30px);display:flex;flex-direction:column;gap:clamp(15px,1.7cqw,24px)}
.row{justify-content:space-between;gap:8px}
.faint,.count{font-size:14px;font-weight:700}
.count{background:var(--soft);padding:5px 11px;border-radius:15px}
.palette{display:grid;grid-template-columns:repeat(6,1fr);gap:13px 10px}
.block,.slot{position:relative;background:var(--bg);color:var(--fg);border:1.5px solid var(--rim);box-shadow:0 4px 0 var(--rim);border-radius:15px}
.block{grid-column:span 2;display:flex;flex-direction:column;gap:7px;font-size:clamp(14px,1.35cqw,18px);padding:14px 3px 12px;line-height:1.16;min-height:86px}
.block svg,.slot svg{width:30px;height:30px;stroke-width:2.55}
.block.k2,.block.k3,.block.kI{grid-column:span 3;flex-direction:row;min-height:48px;padding:9px 5px}
.block.kI{grid-column:span 6}
.block b{display:none}
.kF{--bg:#cceaff;--fg:#134d90;--rim:#87c5f6}
.kL{--bg:#e6dcff;--fg:#5832a4;--rim:#c1a8f4}
.kR{--bg:#ffe3bf;--fg:#8b420b;--rim:#ffb36b}
.k2,.k3{--bg:#d5f7ea;--fg:#00624c;--rim:#86d3bd}
.kI{--bg:#ffe0ea;--fg:#9e2354;--rim:#ee99b3}
.editor{border-top:1px solid var(--edge);padding-top:clamp(14px,2cqw,27px);margin-top:5px;flex:auto;display:flex;flex-direction:column;gap:14px}
.slots{display:grid;grid-template-columns:repeat(4,1fr);gap:13px;flex:auto;align-content:stretch;grid-auto-rows:minmax(64px,1fr);max-height:225px}
.slots:has(:nth-child(5):last-child){grid-template-columns:repeat(3,1fr)}
.slots:not(:has(:nth-child(5))){max-height:98px}
.slot{display:flex;align-items:center;justify-content:center;padding:11px 1px 0;max-height:116px;gap:1px}
.slot small{font-weight:700;font-size:13px;position:absolute;left:8px;top:5px}
.slot b{font-size:15px}
.slot.blank{color:#789097;background:#f5f9f8;box-shadow:none;border:2px dashed #c9dbda}
.slot.blank:has(svg){background:#e8f7f1;border-color:#65ada4;color:#107564}
.slot:disabled{opacity:.85}
.slot.now{outline:3px solid #006e68;outline-offset:3px;opacity:1}
.slot.bad{outline-color:#ea5227}
.editbar{justify-content:space-between;margin-top:3px}
.editbar button{font-size:15px;min-height:40px;padding:4px 6px}
.editbar svg{width:19px}
.runbar{gap:10px}
.runbar button,.go,.next{font-size:17px;min-height:55px;gap:8px;border-radius:15px}
.runbar .step{flex:1}
.runbar .reset{width:54px}
.run,.go,.next{color:white;background:#00766a;box-shadow:0 4px 0 #00564c;flex:1.5}
.run:disabled{background:#528580;opacity:.76}
.go,.next{padding:9px 21px;flex:none}
.result{position:absolute;gap:13px;top:5%;left:5%;width:90%;background:var(--paper);box-shadow:0 7px 15px #1c3e5538;padding:15px;border-radius:18px;border:2px solid #56c598}
.result .medal{color:#124635;background:#ffd066;border-radius:50%;width:48px;height:48px}
.result .next{margin-left:auto;min-height:42px}
.result strong{font-size:19px}
dialog{background:var(--paper);color:inherit;border:0;box-shadow:0 25px 65px #0e474352;padding:26px;border-radius:22px;width:min(90vw,480px)}
dialog p{margin:14px 0}
dialog li{margin-bottom:13px}
dialog::backdrop{background:#102e41aa}
dialog .go{width:100%}
:host([dark]){--paper:#163133;--navy:#edfcf9;--soft:#244345;--edge:#396060;--faint:#c4d7d4;color:#ecfcf9}
:host([dark]) .slot.blank{background:#213e41;color:#acd0cb;border-color:#617f83}
@container(max-width:1060px){
.layout{grid-template-columns:1.32fr 1fr}.world{gap:12px}.levels button{padding:6px 10px}.brand{gap:4px}.avatar{width:47px;height:47px}.slots{gap:10px;max-height:184px}.top{gap:6px}.workbench{gap:15px}.target{display:none}.goal span,.feedback span{font-size:14px}
}
@container(max-width:910px){
.top{flex-wrap:wrap;gap:11px}.levels{order:3;flex-basis:100%}.levels button{flex:1;padding:5px;min-height:38px}.layout{grid-template-columns:1.2fr 1fr}.workbench{padding:14px}.goal h3,.row h3{font-size:19px}.hint{padding:5px 9px}.feedback{gap:8px;padding:9px}.feedback i{display:none}.runbar{gap:5px}.runbar button{font-size:15px}.block{font-size:14px;min-height:76px;padding:10px 1px}.editor{gap:10px}.slots{grid-auto-rows:minmax(60px,1fr)}.result{left:2%;width:96%;padding:10px;gap:7px}.medal{display:none}.next{padding:5px 8px;font-size:14px}.result strong{font-size:16px}
}
@container(max-width:730px){
.layout{grid-template-columns:1fr;gap:12px}.top{margin-bottom:12px}.avatar{width:43px;height:43px}.brand h2{font-size:22px}.world,.workbench{border-radius:19px;padding:12px;gap:10px}.world{padding:10px}.board{border-radius:12px}.levels button{font-size:14px;gap:5px;min-height:38px}.levels button b{width:22px;height:22px}.switch button{padding:4px 8px}.tools{gap:5px}.slot{min-height:55px;padding-top:8px}.slot small{font-size:12px;top:2px;left:5px}.slots{grid-template-columns:repeat(8,1fr);gap:6px;grid-auto-rows:55px}.slots:has(:nth-child(5):last-child){grid-template-columns:repeat(5,1fr)}.slots:not(:has(:nth-child(5))){grid-template-columns:repeat(4,1fr)}.block,.slot{border-radius:11px}.block{min-height:54px;flex-direction:row;padding:7px 3px;gap:4px}.block svg,.slot svg{width:23px;height:23px}.block.k2,.block.k3,.block.kI{min-height:44px}.editor{padding-top:10px;gap:8px}.editbar button{min-height:36px;font-size:14px}.runbar button{min-height:46px}.palette{gap:9px 7px}.feedback{min-height:61px}.feedback strong{font-size:14px}.goal span{font-size:14px}.faint{font-size:13px}.row h3{font-size:18px}.help{min-width:40px;min-height:40px}
}
@container(max-width:490px){
.slots:has(:nth-child(8)){grid-template-columns:repeat(4,1fr);gap:8px;grid-auto-rows:48px}.slot{min-height:48px}.levels button{font-size:13px;gap:4px;padding:3px}.palette{gap:9px 6px}.levels{gap:2px}.levels b{font-size:12px!important}.brand h2{font-size:20px}.block{min-height:59px;flex-direction:column;gap:2px}.block.kI,.block.k2,.block.k3{flex-direction:row}.feedback{min-height:65px}.result .next{font-size:13px}.reward{font-size:13px}.goal h3{font-size:18px}.goal span{font-size:13px}.hint{font-size:14px}.switch button{font-size:13px;padding:3px 6px}.top{gap:7px}
}
@container(max-width:348px){.levels button{flex-direction:column;min-height:52px;font-size:12px}.brand h2{font-size:18px}.avatar{width:36px;height:36px}.faint{display:none}.tools{gap:4px}.switch{padding:2px}.switch button{min-height:32px}.help{min-width:33px;min-height:36px}.slot svg{width:19px;height:19px}.hint svg{display:none}.result{padding:7px}.result strong{font-size:14px}}
@container(min-width:310px) and (max-width:490px){
.slots:has(:nth-child(8)){grid-template-columns:repeat(8,1fr);gap:5px;grid-auto-rows:51px}
.slots:has(:nth-child(8)) .slot{padding-top:13px;border-radius:9px}
.slots:has(:nth-child(8)) .slot svg{width:20px;height:20px}
.slot small{font-size:11px;top:2px;left:4px}
.workbench{padding:10px;gap:8px}.editor{padding-top:7px;gap:6px}
.world{gap:7px}.layout{gap:9px}.top{margin-bottom:8px;row-gap:6px}
.result{padding:9px;gap:8px;top:4%;left:3%;width:94%}.result strong{font-size:15px}.result .medal{display:none}.result .next{padding:6px 9px}
}
`
// The station replaces its content on language changes. Keep the child's blocks in memory.
let pendingProgram
class ProgramLumi extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this.level=0;this.programs=[[],[],[]];this.done=[false,false,false];this.history=[[],[],[]];this.de=false;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches}
 connectedCallback(){
 if(pendingProgram&&!this.hasAttribute('standalone'))Object.assign(this,pendingProgram)
 this.de=this.getAttribute('lang')==='de'
 const updateTheme=()=>this.toggleAttribute('dark',document.documentElement.dataset.theme==='dark')
 this.theme=new MutationObserver(updateTheme)
 this.theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
 updateTheme()
 this.render()
 this.watch=new IntersectionObserver(entries=>{this.visible=entries[0].isIntersecting;if(this.visible)this.draw();else{this.cancel();if(this.mode==='run'){this.mode='pause';this.sync()}}})
 this.watch.observe(this)
 }
 disconnectedCallback(){
 this.theme?.disconnect();this.watch?.disconnect();this.cancel()
 if(!this.hasAttribute('standalone')){
 const {level,programs,history,done}=this
 const snapshot=pendingProgram={level,programs,history,done}
 queueMicrotask(()=>{if(pendingProgram===snapshot)pendingProgram=null})
 }
 }
 cancel(){cancelAnimationFrame(this.frame);this.frame=0}
 get map(){return levels[this.level]}
 get code(){return this.programs[this.level]}
 get log(){return this.history[this.level]}
 _(en,de){return this.de?de:en}
 el(q){return this.shadowRoot.querySelector(q)}
 all(q){return [...this.shadowRoot.querySelectorAll(q)]}
 render(){
 this.cancel()
 const T=this._.bind(this),i=this.level
 this.labels={F:T('Forward','Vorwärts'),L:T('Turn left','Links drehen'),R:T('Turn right','Rechts drehen'),2:T('2 × Forward','2 × vorwärts'),3:T('3 × Forward','3 × vorwärts'),I:T('If blocked, turn right','Wenn blockiert, rechts drehen')}
 this.levelNames=[T('First steps','Erste Schritte'),T('Loops','Schleifen'),T('Sensors','Sensoren')]
 this.hints=[
 [T('Follow the blue arrow. Each Forward moves Lumi one tile.','Folge dem blauen Pfeil. Jeder Vorwärtsschritt bewegt Lumi um ein Feld.'),T('Go four tiles to the right. Then turn to face the lab.','Fahre vier Felder nach rechts. Drehe Lumi dann zum Labor.'),T('Try four steps forward, a left turn, then two more steps.','Versuche vier Schritte vorwärts, eine Linksdrehung und zwei weitere Schritte.')],
 [T('Count the tiles until the first turn. Can one loop cover them?','Zähle die Felder bis zur ersten Kurve. Reicht eine Schleife?'),T('Go two tiles, turn left and go three tiles up.','Fahre zwei Felder, drehe nach links und fahre drei Felder nach oben.'),T('Use 2 × Forward, left, 3 × Forward, right and 3 × Forward.','Nutze 2 × vorwärts, links, 3 × vorwärts, rechts und 3 × vorwärts.')],
 [T('The cart moves between tests. Let the sensor check the next tile each time.','Der Wagen steht im zweiten Test woanders. Prüfe jedes Mal das nächste Feld.'),T('A turn should only happen if the path is blocked.','Lumi soll sich nur drehen, wenn der Weg blockiert ist.'),T('First add “If blocked, turn right”. Then add Forward. The program repeats.','Zuerst „Wenn blockiert, rechts drehen“, dann „Vorwärts“. Das Programm wiederholt sich.')]
 ][i]
 this.explain=[T('An algorithm is an ordered set of steps. Tap commands to build one, then press Run.','Ein Algorithmus ist eine Folge von Schritten. Tippe auf Befehle und dann auf Start.'),T('A loop repeats a command. Use it to reach the lab with only five blocks.','Eine Schleife wiederholt einen Befehl. Erreiche das Labor mit nur fünf Blöcken.'),T('A condition checks what’s ahead. Your program repeats until Lumi reaches the lab.','Eine Bedingung prüft den Weg. Dein Programm wiederholt sich bis zum Labor.')][i]
 this.shadowRoot.innerHTML=`<style>${css}</style><section class="game" aria-label="${T('Program Lumi','Programmiere Lumi')}">
 <div class="top">
 <div class="brand"><canvas width="185" height="185" class="avatar" aria-hidden="true"></canvas><h2>${T('Program Lumi','Programmiere Lumi')}</h2></div>
 <div role="group" aria-label="${T('Levels','Level')}" class="levels">${this.levelNames.map((n,j)=>`<button data-l="${j}" aria-pressed="${i===j}"><b>${this.done[j]?icon('ok'):j+1}</b>${n}</button>`).join('')}</div>
 <div class="tools">${this.hasAttribute('standalone')?`<div class="switch"><button data-lang="en" aria-pressed="${!this.de}">EN</button><button data-lang="de" aria-pressed="${this.de}">DE</button></div>`:''}<button class="help bordered" aria-label="${T('How to play','Spielanleitung')}">${icon('help')}</button></div></div>
 <div class="layout">
 <section class="world">
 <div class="goal"><div class="target">${icon('lab')}</div><div><h3>${[T('Deliver the samples','Bring die Proben ins Labor'),T('Take a shortcut with loops','Mit Schleifen zum Ziel'),T('Find a way around the cart','Finde den Weg um den Wagen')][i]}</h3><span>${[T('Guide Lumi to the green lab tile.','Fahre mit Lumi zum grünen Laborfeld.'),T('Reach the lab with five blocks or fewer.','Nutze höchstens fünf Blöcke.'),T('One program must work on both routes.','Ein Programm für beide Wege.')][i]}</span></div><button class="hint">${icon('bulb')}${T('Hint','Tipp')}</button></div>
 <div class="board"><canvas width="1768" height="1246" role="img"></canvas><div class="result" hidden><div class="medal">${icon('ok')}</div><div><strong></strong><div class="reward"></div></div><button class="next"></button></div></div>
 <div class="feedback" aria-live="polite" aria-atomic="true"><i>${icon('code')}</i><div><strong></strong><span></span></div></div>
 </section>
 <section class="workbench">
 <div class="row"><h3>${T('Commands','Befehle')}</h3><span class="faint">${T('Tap to add','Antippen zum Hinzufügen')}</span></div>
 <div class="palette">${this.map.palette.map(k=>`<button class="block k${k}" data-k="${k}">${this.face(k)}<span>${this.labels[k]}</span></button>`).join('')}</div>
 <div class="editor">
 <div class="row"><h3>${T('My program','Mein Programm')}</h3><span class="count"></span></div>
 <div class="slots" role="group" aria-label="${T('Commands in order','Befehle der Reihe nach')}"></div>
 <div class="editbar"><button class="undo">${icon('undo')}${T('Undo','Zurück')}</button><button class="clear">${icon('clear')}${T('Clear','Leeren')}</button></div>
 </div>
 <div class="runbar"><button class="run"></button><button class="step bordered">${icon('step')}${T('Step','Schritt')}</button><button class="reset bordered" aria-label="${T('Back to start','Zur Startposition')}">${icon('reset')}</button></div>
 </section></div></section>
 <dialog><div class="row"><h3>${T('How to play','So geht’s')}</h3><button class="bordered close" aria-label="${T('Close','Schließen')}">${icon('close')}</button></div>
 <p>${this.explain}</p>
 <ol><li>${T('Tap a block to add it. The numbers show the order. Tap a block in your program to remove it.','Tippe auf einen Block, um ihn anzufügen. Die Zahlen zeigen die Reihenfolge. Tippe im Programm auf einen Block, um ihn zu entfernen.')}</li>
 <li>${T('Forward moves one tile in the direction of the blue arrow. Left and right rotate Lumi in place by a quarter turn.','Vorwärts bewegt Lumi ein Feld in Pfeilrichtung. Links und rechts drehen Lumi auf der Stelle um eine Vierteldrehung.')}</li>
 <li>${T('Run plays the whole program. Step shows just one action. Reset returns Lumi to the start and keeps your blocks.','Start führt das Programm aus. Schritt zeigt eine einzelne Aktion. Zurücksetzen bringt Lumi zum Start und behält die Blöcke.')}</li></ol>
 <button class="go">${T('Got it','Verstanden')}</button></dialog>`
 const a=this.el('.avatar')
 c=a.getContext('2d');c.save();c.lineCap='round';c.lineJoin='round';bot(91,124,.443,{happy:true});c.restore()
 this.board=this.el('.board canvas')
 if(window.devicePixelRatio<=1.2){this.board.width=1326;this.board.height=935}
 this.bg=document.createElement('canvas');this.bg.width=1768;this.bg.height=1246
 c=this.bg.getContext('2d');c.scale(2,2);c.lineJoin=c.lineCap='round';scenery(i,this.de)
 this.all('button').forEach(b=>{b.type='button';b.title=this.labels[b.dataset.k]||b.getAttribute('aria-label')||b.textContent.trim()})
 this.all('[data-l]').forEach(b=>b.onclick=()=>{if(+b.dataset.l!==this.level){this.level=+b.dataset.l;this.render();this.el('[data-l][aria-pressed=true]').focus({preventScroll:true})}})
 this.all('[data-lang]').forEach(b=>b.onclick=()=>{this.de=b.dataset.lang==='de';this.setAttribute('lang',b.dataset.lang);document.documentElement.lang=b.dataset.lang;this.render()})
 this.all('[data-k]').forEach(b=>b.onclick=()=>this.edit([...this.code,b.dataset.k]))
 this.el('.undo').onclick=()=>{if(this.log.length)this.edit(this.log.pop(),true)}
 this.el('.clear').onclick=()=>this.edit([])
 this.el('.reset').onclick=()=>this.reset()
 this.el('.run').onclick=()=>this.run()
 this.el('.step').onclick=()=>this.run(true)
 this.el('.hint').onclick=()=>{this.message(T('Hint','Tipp')+' '+(this.hint+1),this.hints[this.hint]);this.hint=(this.hint+1)%3}
 this.el('.help').onclick=()=>{if(this.mode==='run')this.run();this.el('dialog').showModal()}
 for(let b of this.all('.close,.go'))b.onclick=()=>this.el('dialog').close()
 this.el('.next').onclick=()=>{if(i===2){this.reset();return}this.level++;this.render()}
 this.hint=0;this.reset();this.draw()
 }
 face(k){return k==='2'||k==='3'?icon('loop')+'<b>×'+k+'</b>':icon(k)}
 message(title,detail,kind=''){
 const e=this.el('.feedback');e.className='feedback '+kind;e.querySelector('strong').textContent=title;e.querySelector('span').textContent=detail
 e.querySelector('i').innerHTML=icon(kind==='warn'?'eye':kind==='good'?'ok':'code')
 }
 initPos(cart=0){
 const [x,y,a]=this.map.start
 Object.assign(this,{x,y,a,posX:x,posY:y,rot:a*PI/2,cart,dist:0,bump:0,pc:0,activeIndex:0,repeatIndex:0,loops:0,glow:null,anim:null,trail:[[x,y]]})
 }
 reset(){
 this.initPos();this.mode='edit';this.el('.result').hidden=true
 this.message(this._('How it works','So funktioniert’s'),this.explain)
 this.slots();this.sync();this.paint()
 }
 edit(program,undo=false){
 if(this.mode==='run'||this.mode==='single'||program.length>this.map.limit)return
 if(!undo){this.log.push(this.code);if(this.log.length>60)this.log.shift()}
 this.programs[this.level]=program;this.reset()
 if(program.length===1)this.message(this._('First command','Erster Befehl'),this._('Add more blocks or try Step to see what the first one does.','Füge weitere Blöcke hinzu oder teste den ersten mit Schritt.'))
 if(program.length===this.map.limit)this.message(this._('Ready to test','Bereit zum Testen'),this._('Press Run. To change the order, move a block or tap it to remove it.','Drücke Start. Verschiebe einen Block oder tippe ihn an, um ihn zu entfernen.'))
 }
 slots(){
 let slots=this.el('.slots');slots.innerHTML=''
 for(let i=0;i<this.map.limit;i++){
 const k=this.code[i],b=document.createElement(k?'button':'div')
 b.className=k?'slot k'+k:'slot blank';b.innerHTML='<small>'+(i+1)+'</small>'+(k?this.face(k):i===this.code.length?icon('plus'):'')
 if(k){
 b.type='button';b.title=(i+1)+'. '+this.labels[k]+this._(' · Tap to remove',' · Tippen zum Entfernen');b.setAttribute('aria-label',b.title)
 b.onclick=()=>{let z=this.code.slice();z.splice(i,1);this.edit(z);this.el('.slots button:last-of-type')?.focus({preventScroll:true})}
 b.draggable=true;b.ondragstart=e=>{this.moving=i;e.dataTransfer.setData('text/plain',k)}
 b.ondragend=()=>{this.moving=null}
 const move=(from,to)=>{let z=this.code.slice();z.splice(to,0,z.splice(from,1)[0]);this.edit(z);this.all('.slot')[to]?.focus({preventScroll:true})}
 b.ondragover=e=>{if(this.moving!=null)e.preventDefault()}
 b.ondrop=e=>{e.preventDefault();if(this.moving!=null){move(this.moving,i);this.moving=null}}
 b.onkeydown=e=>{let j=i+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0);if(j!==i&&j>=0&&j<this.code.length){e.preventDefault();move(i,j)}}
 }else b.setAttribute('aria-hidden','true')
 slots.append(b)
 }
 }
 sync(){
 const n=this.code.length,play=this.mode==='run',lock=play||this.mode==='single',paused=this.mode==='pause'
 this.all('[data-k]').forEach(b=>b.disabled=lock||n>=this.map.limit)
 this.all('.slot:not(.blank)').forEach((b,i)=>{b.disabled=lock;b.classList.toggle('now',this.activeIndex===i&&(lock||paused||this.mode==='error'));b.classList.toggle('bad',this.pc===i&&this.mode==='error')})
 this.el('.count').textContent=n+' / '+this.map.limit
 this.el('.undo').disabled=lock||!this.log.length;this.el('.clear').disabled=lock||!n;this.el('.step').disabled=lock||!n
 const btn=this.el('.run')
 btn.disabled=!n||this.mode==='single'
 btn.innerHTML=icon(play?'pause':'run')+(play?this._('Pause','Pause'):paused?this._('Resume','Weiter'):this._('Run','Start'))
 btn.title=btn.textContent
 this.el('.hint').disabled=lock
 this.board.setAttribute('aria-label',this._('Lumi, column '+(this.x+1)+', row '+(this.y+1)+', facing '+['right','down','left','up'][this.a]+'. Lab at column '+(this.map.goal[0]+1)+', row '+(this.map.goal[1]+1)+'.','Lumi, Spalte '+(this.x+1)+', Zeile '+(this.y+1)+', Richtung '+['rechts','unten','links','oben'][this.a]+'. Labor in Spalte '+(this.map.goal[0]+1)+', Zeile '+(this.map.goal[1]+1)+'.'))
 }
 run(single=false){
 if(this.mode==='run'){this.mode='pause';this.sync();return}
 if(!this.code.length||this.mode==='single')return
 if(!['pause','edit'].includes(this.mode))this.reset()
 this.mode=single?'single':'run';this.last=performance.now()
 if(!this.anim)this.begin()
 this.sync();this.draw()
 }
 fail(title,msg){this.mode='error';this.message(title,msg,'warn');this.sync()}
 begin(){
 this.activeIndex=this.pc
 const T=this._.bind(this),k=this.code[this.pc],loop=this.level===2
 let x=this.x+dir[this.a][0],y=this.y+dir[this.a][1],wall=blocked(this,x,y)
 let turn=k==='R'?1:k==='L'?-1:k==='I'&&wall?1:0
 let forward=k==='F'||k==='2'||k==='3'
 this.glow=k==='I'?[x,y,wall]:null
 let info=forward&&wall?T('The path is blocked.','Der Weg ist blockiert.'):k==='I'?(wall?T('Blocked! Turn right.','Blockiert! Nach rechts drehen.'):T('Path clear. Skip the turn.','Weg frei. Nicht drehen.')):k==='2'||k==='3'?T('Repeat','Wiederholung')+' '+(this.repeatIndex+1)+' / '+k:this.labels[k]
 this.message(loop?T('Route ','Weg ')+(this.cart+1)+' / 2 · '+T('Cycle ','Runde ')+(this.loops+1):T('Step ','Schritt ')+(this.pc+1)+' / '+this.code.length,info)
 this.anim={k,ms:0,dt:this.reduced?380:loop?460:630,turn,forward,wall,x,y,startRot:this.rot}
 this.sync()
 }
 tick(dt){
 const a=this.anim;if(!a)return
 a.ms+=dt;let f=clamp(a.ms/a.dt),g=this.reduced?+(f>=1):smo(f)
 if(a.pass){
 if(f>=1){this.initPos(1);this.message(this._('Route 2','Weg 2'),this._('The cart moved! Try the same program.','Der Wagen steht jetzt woanders. Teste dasselbe Programm.'));if(this.mode==='single')this.mode='pause';else this.begin();this.sync()}
 return
 }
 if(a.forward){
 const amount=a.wall?.12*sin(g*PI):g
 this.posX=mix(this.x,a.x,amount);this.posY=mix(this.y,a.y,amount);this.dist=this.trail.length-1+amount
 if(a.wall)this.bump=sin(g*PI)
 }else this.rot=a.startRot+a.turn*g*PI/2
 if(f<1)return
 this.anim=null;this.bump=0;this.glow=null
 const T=this._.bind(this)
 if(a.forward&&a.wall){this.fail(T('Lumi stopped safely','Lumi hat angehalten'),T('Step '+(this.pc+1)+' leads into an obstacle. Change the program and run it again.','Schritt '+(this.pc+1)+' führt in ein Hindernis. Ändere das Programm und starte erneut.'));return}
 if(a.forward){this.x=a.x;this.y=a.y;this.trail.push([this.x,this.y])}
 else this.a=(this.a+a.turn+4)%4
 if(this.x===this.map.goal[0]&&this.y===this.map.goal[1]){
 if(this.level===2&&!this.cart){
 this.message(T('First delivery complete!','Erste Lieferung geschafft!'),T('Now the cart moves to a different tile.','Jetzt wechselt der Wagen seinen Platz.'),'good');this.anim={pass:true,ms:0,dt:1500};return
 }
 this.win();return
 }
 if(++this.repeatIndex>=Number(a.k)||a.k!=='2'&&a.k!=='3'){this.repeatIndex=0;this.pc++}
 if(this.pc===this.code.length){
 if(this.level!==2){
 this.mode='short';this.message(T('End of the program','Programmende'),this.code.length===this.map.limit?T('Change a block to reach the lab. Try a hint if you get stuck.','Ändere einen Block, um das Labor zu erreichen. Ein Tipp kann helfen.'):T('Lumi follows only your commands. Add another step and run again.','Lumi folgt nur deinen Befehlen. Füge einen Schritt hinzu und starte erneut.'),'warn');this.sync();return
 }
 this.pc=0
 if(++this.loops>=16||!this.code.includes('F')&&this.loops>=2){this.fail(T('Going in circles?','Im Kreis?'),T('Check the path first, then move forward.','Prüfe zuerst den Weg und fahre dann vorwärts.'));return}
 }
 if(this.mode==='single'){this.mode='pause';this.sync()}else this.begin()
 }
 win(){
 const T=this._.bind(this)
 this.mode='won';this.done[this.level]=true;this.el('[data-l][aria-pressed=true] b').innerHTML=icon('ok')
 this.el('.result').hidden=false
 this.el('.result strong').textContent=this.level===2?T('Both routes solved!','Beide Wege geschafft!'):T('Samples delivered!','Proben geliefert!')
 this.el('.reward').textContent=this.level===2?T('One program, two routes.','Ein Programm, zwei Wege.'):T('Blocks used','Verwendete Blöcke')+' · '+(this.pc+1)
 this.el('.next').textContent=this.level===2?T('Replay','Nochmal'):T('Next level','Nächstes Level')
 this.message(T('You did it!','Geschafft!'),[T('The same commands in a different order can lead somewhere else.','Dieselben Befehle in anderer Reihenfolge können woanders hinführen.'),T('With loops, a few blocks can tell Lumi to take many steps.','Mit Schleifen reichen wenige Blöcke für viele Schritte.'),T('Your sensor rule let Lumi adjust to both routes.','Mit deiner Sensorregel findet Lumi auf beiden Wegen das Ziel.')][this.level],'good');this.sync()
 }
 paint(){drawBoard(this.board,this.bg,this)}
 draw(){
 if(this.frame||!this.isConnected||this.visible===false)return
 const update=now=>{
 this.frame=0
 const active=['run','single'].includes(this.mode)
 if(active)this.tick(min(680,max(0,now-this.last)))
 this.last=now
 if(!this.reduced)t=now/1000
 if(active||!this.prev||now-this.prev>(this.mode==="won"?50:110)){this.paint();this.prev=now}
 if(this.visible!==false&&(active||!this.reduced))this.frame=requestAnimationFrame(update)
 }
 this.frame=requestAnimationFrame(update)
 }
}
customElements.define('program-lumi',ProgramLumi)
})()

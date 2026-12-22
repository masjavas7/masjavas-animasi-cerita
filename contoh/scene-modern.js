const cv=document.getElementById('c'),x=cv.getContext('2d'),W=540,H=960;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eo=t=>1-Math.pow(1-t,3);
const eob=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const seg=(t,a,b)=>clamp((t-a)/(b-a));
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function circ(a,b,r,c){x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()}
function ell(a,b,rx,ry,c,rot=0){x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,rot,0,7);x.fill()}
function grad(a,b,c,d,stops){const g=x.createLinearGradient(a,b,c,d);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
const R=i=>{const v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)};
function sky(t){
  x.fillStyle=grad(0,0,0,H,[[0,'#6fb3d9'],[.35,'#a5d2e8'],[.58,'#f7b267'],[.72,'#ffd98a'],[1,'#8a7a68']]);
  x.fillRect(0,0,W,H);
  const sg=x.createRadialGradient(400,520,10,400,520,340);
  sg.addColorStop(0,'rgba(255,214,140,.95)');sg.addColorStop(.25,'rgba(255,170,90,.45)');sg.addColorStop(1,'rgba(255,170,90,0)');
  x.fillStyle=sg;x.fillRect(0,120,W,700);circ(400,520,44,'#ffe3a3');
  for(let i=0;i<6;i++){const cx=((R(i)*700+t*(4+i*2))%760)-110,cy=70+R(i+9)*210,s=.7+R(i+3)*.9;
    ell(cx,cy,52*s,15*s,'rgba(255,240,220,.65)');ell(cx+34*s,cy+5,38*s,12*s,'rgba(255,240,220,.55)');ell(cx-36*s,cy+6,34*s,11*s,'rgba(255,240,220,.5)')}
  x.strokeStyle='rgba(20,35,55,.8)';x.lineWidth=2.4;x.lineCap='round';
  for(let i=0;i<5;i++){const bx=((i*137+t*26)%640)-50,by=120+i*34+Math.sin(t*2+i)*6,f=Math.sin(t*9+i*2)*5;
    x.beginPath();x.moveTo(bx-11,by+f);x.quadraticCurveTo(bx,by-6,bx+2,by);x.quadraticCurveTo(bx+8,by-6,bx+15,by+f);x.stroke()}
}
function skyline(off,base,col,seed,hMin,hMax){
  for(let i=-1;i<9;i++){const bw=64+R(seed+i)*54,bx=i*78-(off%78),bh=hMin+R(seed+i+40)*(hMax-hMin);
    x.fillStyle=col;rr(bx,base-bh,bw,bh+4,5);x.fill();
    for(let wy=base-bh+14;wy<base-16;wy+=24)for(let wx=bx+9;wx<bx+bw-12;wx+=19)
      if(R(seed+wx*3+wy)>.45){x.globalAlpha=.35+R(wx+wy)*.6;x.fillStyle='rgba(255,216,145,.95)';x.fillRect(wx,wy,9,12)}
    x.globalAlpha=1}
}
function street(camX){
  x.fillStyle=grad(0,600,0,H,[[0,'#767e8f'],[.25,'#565d6d'],[1,'#333845']]);x.fillRect(0,600,W,H-600);
  x.fillStyle='#5d6474';x.fillRect(0,600,W,16);
  x.fillStyle='rgba(255,209,102,.9)';
  for(let i=0;i<7;i++){const p=((i/7)+(camX*.0009))%1,yy=640+p*p*330,ww=6+p*46,hh=5+p*30;
    x.save();x.translate(W/2+(p-.5)*40,yy);x.transform(1,0,-.18,1,0,0);x.fillRect(-ww/2,0,ww,hh);x.restore()}
  for(let i=0;i<3;i++){const lx=70+i*200-(camX*.4%200);const g=x.createRadialGradient(lx,650,4,lx,650,120);
    g.addColorStop(0,'rgba(255,190,100,.35)');g.addColorStop(1,'rgba(255,190,100,0)');x.fillStyle=g;x.fillRect(lx-120,530,240,240)}
}
function tree(tx,ty,s,t,seed){
  x.strokeStyle='#4a3220';x.lineWidth=9*s;x.lineCap='round';
  x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(tx+4*s,ty-52*s,tx-3*s,ty-92*s);x.stroke();
  const sway=Math.sin(t*1.3+seed)*3*s,cols=['#1e5c3a','#2a7a48','#35975a','#43b06a'];
  for(let i=0;i<9;i++){const a=i/9*6.28,rad=(26+R(seed+i)*24)*s;
    circ(tx+sway+Math.cos(a)*rad*.75,ty-118*s+Math.sin(a)*rad*.55,(24+R(seed+i+20)*17)*s,cols[i%4])}
  circ(tx+sway,ty-132*s,34*s,'#2f8a52');
  x.fillStyle='rgba(120,220,140,.85)';
  for(let i=0;i<4;i++){const p=((t*.14)+R(seed+i*7))%1,lx=tx+Math.sin(p*9+i)*34*s,ly=ty-150*s+p*150*s;
    x.save();x.translate(lx,ly);x.rotate(p*7+i);x.fillRect(-4,-2,8,4);x.restore()}
}
function lamp(lx,ly,s,t){
  x.strokeStyle='#22262f';x.lineWidth=6*s;x.beginPath();x.moveTo(lx,ly);x.lineTo(lx,ly-190*s);
  x.quadraticCurveTo(lx,ly-208*s,lx+34*s,ly-208*s);x.stroke();
  const fl=.9+Math.sin(t*23+lx)*.06+(R(Math.floor(t*8)+lx)>.93?-.35:0);
  const g=x.createRadialGradient(lx+40*s,ly-202*s,2,lx+40*s,ly-202*s,80*s);
  g.addColorStop(0,`rgba(255,220,150,${.9*fl})`);g.addColorStop(1,'rgba(255,190,90,0)');
  x.fillStyle=g;x.fillRect(lx-50*s,ly-290*s,180*s,180*s);circ(lx+40*s,ly-202*s,9*s,'#ffe9b0');
}
function particles(t,n=46,area=[0,240,W,720]){
  for(let i=0;i<n;i++){const p=(R(i*3)+t*(.012+R(i)*.03))%1;
    const px=area[0]+((R(i+50)*area[2]+Math.sin(t*.7+i)*22)%area[2]),py=area[3]-p*(area[3]-area[1]);
    x.globalAlpha=.12+.5*Math.abs(Math.sin(t*1.7+i*2));circ(px,py,1+R(i+8)*2.6,'#ffe6b0')}
  x.globalAlpha=1;
}
function foreground(){
  x.save();x.filter='blur(7px)';
  ell(-40,60,130,74,'rgba(10,38,30,.55)',.5);ell(70,-30,120,66,'rgba(12,48,36,.5)',-.4);
  ell(580,120,110,70,'rgba(10,38,30,.5)',.7);ell(600,900,150,90,'rgba(8,20,26,.55)',.4);
  ell(-60,930,140,84,'rgba(8,20,26,.55)',-.5);
  for(let i=0;i<7;i++)circ(R(i+90)*W,80+R(i+30)*760,10+R(i)*22,'rgba(255,205,130,.16)');
  x.restore();
}
function basket(bx,by,s,tilt=0){
  x.save();x.translate(bx,by);x.rotate(tilt);x.scale(s,s);
  x.fillStyle=grad(0,-8,0,44,[[0,'#c98d4e'],[1,'#8a5a2b']]);
  x.beginPath();x.moveTo(-46,-6);x.lineTo(46,-6);x.lineTo(36,42);x.lineTo(-36,42);x.closePath();x.fill();
  x.strokeStyle='rgba(90,55,20,.65)';x.lineWidth=3;
  [-30,-15,0,15,30].forEach(v=>{x.beginPath();x.moveTo(v,-6);x.lineTo(v*.8,42);x.stroke()});
  x.beginPath();x.moveTo(-43,12);x.lineTo(43,12);x.moveTo(-40,28);x.lineTo(40,28);x.stroke();
  [[-28,-16],[-4,-24],[22,-15]].forEach((p,i)=>{ell(p[0],p[1],21,14,i?'#e8a856':'#f0b968',-.15);
    x.strokeStyle='rgba(150,90,35,.8)';x.lineWidth=2.4;
    [-8,0,8].forEach(o=>{x.beginPath();x.moveTo(p[0]+o-4,p[1]-7);x.lineTo(p[0]+o+3,p[1]+2);x.stroke()})});
  x.restore();
}
function wallet(wx,wy,s,rot,open=0,glow=0){
  x.save();x.translate(wx,wy);x.rotate(rot);x.scale(s,s);
  if(glow>0){const g=x.createRadialGradient(0,0,8,0,0,150);
    g.addColorStop(0,`rgba(255,215,120,${.75*glow})`);g.addColorStop(1,'rgba(255,190,80,0)');
    x.fillStyle=g;x.fillRect(-160,-160,320,320)}
  x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;x.shadowOffsetY=10;
  x.fillStyle=grad(-70,-46,70,50,[[0,'#8a5427'],[.5,'#6e3f1c'],[1,'#4e2a10']]);
  rr(-74,-48,148,96,16);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;
  if(open>0){for(let i=0;i<5;i++){x.save();x.translate(-46+i*23,-44);x.rotate((i-2)*.13*open);
    x.fillStyle=i%2?'#f3e5c0':'#e9d9ae';rr(-17,-58*open,34,62*open,3);x.fill();
    x.strokeStyle='#b49b5e';x.lineWidth=2;rr(-13,-52*open,26,48*open,2);x.stroke();
    circ(0,-30*open,8,'rgba(160,130,70,.55)');x.restore()}}
  x.fillStyle=grad(-70,-48,70,10,[[0,'#9c6330'],[1,'#71431e']]);rr(-74,-48,148,52,16);x.fill();
  x.strokeStyle='rgba(255,220,160,.75)';x.lineWidth=2.4;x.setLineDash([7,6]);rr(-64,-38,128,76,12);x.stroke();x.setLineDash([]);
  x.fillStyle='#3c2008';rr(26,-14,48,30,8);x.fill();
  x.fillStyle=grad(30,-14,70,16,[[0,'#ffe08a'],[1,'#d99a2b']]);rr(58,-9,13,20,4);x.fill();
  x.restore();
}
function raka(cx,cy,s,t,pose,expr,flip=1){
  const walk=pose==='walk'?Math.sin(t*7.2):0,bob=pose==='walk'?Math.abs(Math.sin(t*7.2))*-7:Math.sin(t*1.9)*2.2;
  const squash=pose==='walk'?1+Math.sin(t*14.4)*.035:1+Math.sin(t*1.9)*.012;
  x.save();x.translate(cx,cy+bob*s);x.scale(s*flip,s*squash);
  ell(0,6,58,11,'rgba(0,0,0,.34)');
  const kneel=pose==='kneel'?34:0,legSwing=pose==='walk'?walk*30:0;
  x.lineCap='round';x.strokeStyle='#8a5a38';x.lineWidth=17;
  x.beginPath();x.moveTo(-13,-78+kneel);x.lineTo(-15+legSwing,-38+kneel*.4);x.lineTo(-16+legSwing*1.25,-6);x.stroke();
  x.beginPath();x.moveTo(14,-78+kneel);x.lineTo(16-legSwing,-38+kneel*.4);x.lineTo(17-legSwing*1.25,-6);x.stroke();
  ell(-14+legSwing*1.25,-4,19,8,'#e8e4da');ell(19-legSwing*1.25,-4,19,8,'#d8d2c4');
  circ(30-legSwing*1.25,-7,4.5,'#8a5a38');
  x.fillStyle=grad(0,-112,0,-66,[[0,'#5a6274'],[1,'#3c4252']]);rr(-34,-114+kneel,68,50,12);x.fill();
  x.fillStyle=grad(-42,-196,42,-100,[[0,'#22b8cf'],[.55,'#1293ad'],[1,'#0b6e8c']]);
  x.beginPath();x.moveTo(-40,-108+kneel);x.quadraticCurveTo(-48,-180,-30,-198+kneel*.6);
  x.quadraticCurveTo(0,-212+kneel*.6,30,-198+kneel*.6);x.quadraticCurveTo(48,-180,40,-108+kneel);
  x.quadraticCurveTo(0,-96+kneel,-40,-108+kneel);x.fill();
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;x.beginPath();x.moveTo(0,-200+kneel*.6);x.lineTo(0,-112+kneel);x.stroke();
  x.fillStyle='rgba(0,60,80,.35)';rr(-24,-132+kneel,48,24,8);x.fill();
  const armSwing=pose==='walk'?-walk*22:0;
  x.strokeStyle='#0f84a0';x.lineWidth=19;
  let handL=[-58,-104+kneel],handR=[58,-104+kneel];
  if(pose==='walk'){handL=[-56+armSwing,-102];handR=[56-armSwing,-102]}
  if(pose==='shout'){handL=[-64,-150+Math.sin(t*6)*6];handR=[60,-96]}
  if(pose==='hold'){handL=[-34,-128];handR=[36,-128]}
  if(pose==='kneel'){handL=[-40,-70];handR=[44,-58+Math.sin(t*2.4)*4]}
  x.beginPath();x.moveTo(-34,-186+kneel*.6);x.quadraticCurveTo(-56,-150+kneel*.6,handL[0],handL[1]);x.stroke();
  x.beginPath();x.moveTo(34,-186+kneel*.6);x.quadraticCurveTo(56,-150+kneel*.6,handR[0],handR[1]);x.stroke();
  circ(handL[0],handL[1],10,'#a06a3e');circ(handR[0],handR[1],10,'#a06a3e');
  const hy=-238+kneel*.6,tilt=expr==='shock'?Math.sin(t*17)*.02:(pose==='walk'?Math.sin(t*7.2)*.045:Math.sin(t*1.4)*.03);
  x.save();x.translate(0,hy);x.rotate(tilt);
  circ(-40,4,10,'#a06a3e');circ(40,4,10,'#a06a3e');
  const hg=x.createRadialGradient(-14,-16,8,0,0,52);hg.addColorStop(0,'#c98d5a');hg.addColorStop(1,'#9c6636');
  x.fillStyle=hg;x.beginPath();x.ellipse(0,0,41,46,0,0,7);x.fill();
  ell(-24,16,10,6,'rgba(240,140,110,.45)');ell(24,16,10,6,'rgba(240,140,110,.45)');
  x.fillStyle='#241a12';x.beginPath();x.ellipse(0,-30,42,24,0,Math.PI,0);x.fill();
  x.fillStyle=grad(0,-62,0,-30,[[0,'#f0564a'],[1,'#c93327']]);
  x.beginPath();x.ellipse(0,-34,44,26,0,Math.PI,0);x.fill();
  ell(30,-30,34,9,'#a8261c',.12);circ(0,-58,7,'#8f1f16');
  const blink=(t%3.4)>3.28?.12:1,wide=expr==='shock'||expr==='awe'?1.35:1;
  [-16,16].forEach(ex=>{ell(ex,-2,7.5,9*blink*wide,'#fff');
    if(blink>.5){circ(ex+1,0,4.2,'#241a12');circ(ex+2.6,-2.4,1.6,'#fff')}});
  x.strokeStyle='#241a12';x.lineWidth=4;x.lineCap='round';
  const browY=expr==='shock'||expr==='awe'?-22:expr==='worried'?-15:-17;
  x.beginPath();x.moveTo(-25,browY+(expr==='worried'?5:0));x.quadraticCurveTo(-16,browY-4,-7,browY);x.stroke();
  x.beginPath();x.moveTo(7,browY);x.quadraticCurveTo(16,browY-4,25,browY+(expr==='worried'?5:0));x.stroke();
  x.strokeStyle='rgba(120,70,35,.8)';x.lineWidth=3;x.beginPath();x.moveTo(1,4);x.quadraticCurveTo(5,10,0,13);x.stroke();
  if(expr==='shock'||expr==='awe'){ell(0,26,9,12,'#6e2a1e');ell(0,31,6,5,'#c96a5a')}
  else if(expr==='shout'){ell(0,25,13,10,'#6e2a1e');x.fillStyle='#fff';rr(-11,16,22,6,3);x.fill()}
  else if(expr==='worried'){x.strokeStyle='#6e2a1e';x.lineWidth=4;x.beginPath();x.arc(0,34,11,Math.PI*1.15,Math.PI*1.85);x.stroke()}
  else{x.strokeStyle='#6e2a1e';x.lineWidth=4.4;x.beginPath();x.arc(0,17,14,Math.PI*.15,Math.PI*.85);x.stroke()}
  x.restore();x.restore();
  return{handL:[cx+handL[0]*s*flip,cy+(handL[1]+bob)*s],handR:[cx+handR[0]*s*flip,cy+(handR[1]+bob)*s]};
}
function car(cx,cy,s,t){
  x.save();x.translate(cx,cy);x.scale(s,s);
  x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=4;x.lineCap='round';
  for(let i=0;i<6;i++){const yy=-58+i*17;x.beginPath();x.moveTo(150,yy);x.lineTo(150+70+R(i)*90,yy);x.stroke()}
  ell(0,44,150,14,'rgba(0,0,0,.4)');
  x.fillStyle=grad(0,-80,0,40,[[0,'#3d4a63'],[.5,'#232d42'],[1,'#131a29']]);
  x.beginPath();x.moveTo(-150,30);x.quadraticCurveTo(-156,-16,-108,-26);x.quadraticCurveTo(-78,-74,-24,-80);
  x.lineTo(52,-80);x.quadraticCurveTo(104,-72,128,-28);x.quadraticCurveTo(156,-18,152,30);
  x.quadraticCurveTo(0,44,-150,30);x.fill();
  x.fillStyle=grad(0,-76,0,-26,[[0,'#bfe3f2'],[1,'#5d87a3']]);
  x.beginPath();x.moveTo(-66,-32);x.quadraticCurveTo(-48,-68,-16,-70);x.lineTo(2,-70);x.lineTo(2,-32);x.closePath();x.fill();
  x.beginPath();x.moveTo(12,-70);x.lineTo(48,-70);x.quadraticCurveTo(84,-64,100,-32);x.lineTo(12,-32);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.75)';x.fillRect(-140,-6,272,5);
  ell(-146,8,12,7,'#ffe9a8');ell(146,8,10,6,'#ff7a6a');
  const hg=x.createRadialGradient(-160,8,2,-160,8,90);hg.addColorStop(0,'rgba(255,230,160,.8)');hg.addColorStop(1,'rgba(255,230,160,0)');
  x.fillStyle=hg;x.fillRect(-260,-80,200,180);
  [-92,92].forEach(wx=>{circ(wx,36,27,'#14161c');circ(wx,36,14,'#9aa4b5');
    x.strokeStyle='#5a6474';x.lineWidth=4;for(let i=0;i<5;i++){const a=t*22+i*1.257;
      x.beginPath();x.moveTo(wx,36);x.lineTo(wx+Math.cos(a)*13,36+Math.sin(a)*13);x.stroke()}});
  x.restore();
}
function kineticText(txt,cy,t,a,b,size=64,col='#ffd166'){
  const p=seg(t,a,a+.45),out=seg(t,b-.3,b);if(p<=0||out>=1)return;
  const sc=eob(p)*(1-out*.2);x.save();x.translate(W/2,cy);x.scale(sc,sc);x.rotate(-.03);
  x.globalAlpha=p*(1-out);x.font=`900 ${size}px "Archivo Black","Arial Black",sans-serif`;
  x.textAlign='center';x.lineWidth=10;x.strokeStyle='rgba(20,14,4,.9)';x.strokeText(txt,0,0);
  x.fillStyle=col;x.fillText(txt,0,0);x.restore();x.globalAlpha=1;
}
function cityScene(t,camX,camScale=1,camY=0){
  x.save();x.translate(W/2,H/2+camY);x.scale(camScale,camScale);x.translate(-W/2,-H/2);
  sky(t);
  skyline(camX*.12,640,'rgba(130,170,200,.55)',11,180,380);
  skyline(camX*.3,652,'rgba(95,135,170,.85)',31,140,320);
  skyline(camX*.55,668,'#4d6f8f',57,100,260);
  street(camX);
  tree(52-(camX*.8%560),700,1.05,t,3);
  const tx2=492-(camX*.8%560);tree(tx2<-80?tx2+560:tx2,712,1.15,t,8);
  lamp(96,716,.92,t);lamp(452,724,1,t);
  particles(t);
  x.restore();
}
function draw(t){
  x.clearRect(0,0,W,H);
  if(t<5.38){
    const p=eio(seg(t,0,5.38));
    cityScene(t,t*14,lerp(1.25,1.02,p),lerp(30,0,p));
    const ws=lerp(1.95,.95,eo(seg(t,.4,3.2)));
    raka(270,lerp(900,792,p),lerp(1.5,1.12,p),t,'hold','shock');
    wallet(270,lerp(600,688,p)+Math.sin(t*13)*2.2,ws,Math.sin(t*9)*.035,seg(t,1.1,2.2),seg(t,1.3,2.4));
    kineticText('Rp300 JUTA!',300,t,1.35,4.6,66);
    if(t>1.2&&t<2.6){x.strokeStyle=`rgba(255,230,170,${.55*(1-seg(t,1.2,2.6))})`;x.lineWidth=4;x.lineCap='round';
      for(let i=0;i<14;i++){const a=i/14*6.28,r1=190+seg(t,1.2,2.6)*90;
        x.beginPath();x.moveTo(270+Math.cos(a)*r1,600+Math.sin(a)*r1*.8);
        x.lineTo(270+Math.cos(a)*(r1+44),600+Math.sin(a)*(r1+44)*.8);x.stroke()}}
  } else if(t<9.35){
    const lt=t-5.38;cityScene(t,80+lt*150,1.04,Math.sin(lt*2)*4);
    const h=raka(258,806,1.14,t,'walk','smile');
    basket(h.handL[0]-8,h.handL[1]+34,1.02,Math.sin(t*7.2)*.07);
    kineticText('RAKA, 12 TAHUN',252,t,5.7,8.6,46,'#ffffff');
  } else if(t<13.76){
    const lt=t-9.35;cityScene(t,680+lt*26,lerp(1.05,1.16,eio(seg(lt,0,4.4))),0);
    ell(38,880,64,120,'rgba(16,24,38,.88)');circ(44,742,34,'rgba(16,24,38,.88)');
    ell(508,892,70,128,'rgba(16,24,38,.85)');circ(500,750,36,'rgba(16,24,38,.85)');
    const h=raka(270,812,1.22,t,'shout','shout');
    basket(h.handR[0]+14,h.handR[1]+38,1.05,Math.sin(t*6)*.05);
    for(let i=0;i<3;i++){const p=((t*.9)+i/3)%1;x.strokeStyle=`rgba(255,209,102,${.85*(1-p)})`;x.lineWidth=6-p*3;
      x.beginPath();x.arc(196,512,26+p*96,Math.PI*.72,Math.PI*1.28);x.stroke();
      x.beginPath();x.arc(344,512,26+p*96,-Math.PI*.28,Math.PI*.28);x.stroke()}
    kineticText('ROTI! ROTI!',238,t,10.9,13.4,58);
  } else if(t<18.0){
    const lt=t-13.76;
    x.fillStyle=grad(0,0,0,H,[[0,'#3a2a3e'],[.55,'#6b4250'],[1,'#241a26']]);x.fillRect(0,0,W,H);
    const wg=x.createRadialGradient(392,300,20,392,300,420);
    wg.addColorStop(0,'rgba(255,196,120,.85)');wg.addColorStop(1,'rgba(255,196,120,0)');
    x.fillStyle=wg;x.fillRect(0,0,W,H);
    x.fillStyle='#f7c873';rr(330,150,150,230,10);x.fill();
    x.fillStyle='#e8956a';x.fillRect(398,150,10,230);x.fillRect(330,258,150,10);
    circ(438,205,24,'#fff0d2');
    x.fillStyle='#2e2130';rr(48,190,110,140,8);x.fill();x.strokeStyle='#c98d4e';x.lineWidth=5;rr(48,190,110,140,8);x.stroke();
    circ(103,248,26,'#e8b48a');ell(103,308,34,24,'#7a9e7e');
    x.fillStyle='rgba(150,60,70,.85)';
    x.beginPath();x.moveTo(318,140);x.quadraticCurveTo(340+Math.sin(t*1.6)*8,270,326,400);x.lineTo(300,400);x.lineTo(300,140);x.closePath();x.fill();
    x.fillStyle='#3d2b33';x.fillRect(0,700,W,260);
    ell(270,842,240,64,'#7a3b46');ell(270,842,196,48,'#96505c');
    x.fillStyle='#5a3d2e';rr(52,640,330,26,10);x.fill();rr(52,560,26,120,10);x.fill();
    x.fillStyle='#e8ddcb';rr(70,612,300,44,16);x.fill();
    x.fillStyle=grad(120,600,380,680,[[0,'#8a6aa8'],[1,'#624a82']]);
    x.beginPath();x.moveTo(128,656);x.quadraticCurveTo(190,596,280,606);x.quadraticCurveTo(370,612,378,656);x.closePath();x.fill();
    circ(118,600,34,'#c98d5a');
    x.fillStyle='#f2e7f5';x.beginPath();x.ellipse(112,592,38,40,0,Math.PI*.85,Math.PI*2.05);x.fill();
    x.strokeStyle='#6e2a1e';x.lineWidth=3.4;x.lineCap='round';
    x.beginPath();x.arc(108,600,7,Math.PI*.1,Math.PI*.9);x.stroke();
    x.beginPath();x.arc(130,600,7,Math.PI*.1,Math.PI*.9);x.stroke();
    ell(250,626+Math.sin(t*1.5)*3,86,20,'rgba(255,255,255,.14)');
    raka(452,838,.98,t,'kneel','worried',-1);
    basket(452,884,.8,.04);
    particles(t,26,[40,180,460,620]);
    kineticText('UNTUK OBAT IBU',226,t,14.2,17.6,44,'#ffd9a0');
  } else if(t<21.72){
    const lt=t-18;
    cityScene(t,820+lt*60,1.06,0);
    const h=raka(150,812,1.1,t,'stand','smile');
    basket(h.handL[0]-6,h.handL[1]+34,1,0);
    car(lerp(760,-260,eio(seg(lt,.25,2.95))),700,1.02,t);
    if(lt>1.95){const dp=seg(lt,1.95,2.7),bounce=Math.abs(Math.sin(dp*Math.PI*2.2))*(1-dp)*46;
      wallet(lerp(392,352,dp),lerp(668,806,eo(dp))-bounce,lerp(.62,.8,dp),lerp(.7,.18,dp),0,seg(lt,2.2,3.2)*.8);
      if(dp>.92)ell(352,824,54+Math.sin(t*6)*6,12,'rgba(255,220,150,.16)')}
    kineticText('DOMPET JATUH!',300,t,20.6,21.7,52);
  } else {
    const lt=t-21.72,p=eio(seg(lt,0,4.4));
    cityScene(t,1040,lerp(1.08,1.3,p),lerp(0,26,p));
    for(let i=0;i<70;i++)circ(R(i+200)*W,700+R(i+260)*240,1.6+R(i)*2.6,'rgba(255,255,255,.12)');
    const reach=seg(lt,1.4,2.6);
    raka(lerp(168,216,eio(reach)),812,1.16,t,reach>.15?'kneel':'stand',reach>.5?'awe':'shock');
    basket(120,858,.92,-.05);
    const lift=eio(seg(lt,2.6,3.9));
    wallet(lerp(356,300,lift),lerp(812,676,lift)+Math.sin(t*11)*1.6*lift,lerp(.92,1.28,lift),lerp(.16,-.05,lift),seg(lt,3.2,4.3),seg(lt,3.0,4.2));
    kineticText('BERAT SEKALI...',286,t,24.9,26.12,50,'#ffffff');
    particles(t,60,[60,300,420,620]);
  }
  [5.38,9.35,13.76,18,21.72].forEach(ct=>{const d=Math.abs(t-ct);
    if(d<.14){x.fillStyle=`rgba(255,244,220,${.5*(1-d/.14)})`;x.fillRect(0,0,W,H);
      x.fillStyle=`rgba(20,30,50,${.35*(1-d/.14)})`;
      for(let i=0;i<8;i++)x.fillRect(0,i*130-40,W,26)}});
  foreground();
  const vg=x.createRadialGradient(W/2,H/2,H*.32,W/2,H/2,H*.78);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,8,16,.36)');
  x.fillStyle=vg;x.fillRect(0,0,W,H);
  x.fillStyle=grad(0,760,0,H,[[0,'rgba(8,10,18,0)'],[1,'rgba(8,10,18,.42)']]);x.fillRect(0,760,W,200);
}
window.draw=draw;draw(0);

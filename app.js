import * as T from 'three'
const $=s=>document.querySelector(s), r=new T.WebGLRenderer({antialias:true}),s=new T.Scene,c=new T.PerspectiveCamera(54,1,.05,160)
document.body.append(r.domElement);r.xr.enabled=true;r.xr.setReferenceSpaceType('local');r.xr.setFramebufferScaleFactor(.85)
s.background=new T.Color(0x030615)
const world=new T.Group;s.add(world)
function texture(w,h,paint){let a=document.createElement('canvas');a.width=w;a.height=h;paint(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
const rand=Math.random, tau=Math.PI*2
function cloud(pos,col,size){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));return new T.Points(g,new T.PointsMaterial({vertexColors:true,size,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))}
let pos=[],col=[]
for(let i=0;i<18000;i++){pos.push(...new T.Vector3().randomDirection().multiplyScalar(35+rand()*65).toArray());let l=rand()**5+.05;col.push(l*.73,l*.85,l)}
s.add(cloud(pos,col,.115))
const glow=texture(256,256,x=>{let g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'white');g.addColorStop(.38,'#ffffff55');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,256,256)})
function halo(parent,color,width,opacity,x,y,z){let a=new T.Sprite(new T.SpriteMaterial({map:glow,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));a.scale.setScalar(width);a.position.set(x,y,z);parent.add(a)}
for(let i=0;i<95;i++){let a=rand()*tau;halo(s,i%3?0x305cbf:0x9c519e,15+rand()*35,.095,48*Math.sin(a),15*Math.sin(a)+rand()*13-7,-48*Math.cos(a))}
let sun=new T.DirectionalLight(0xfff3df,3.8);sun.position.set(-5,4,1);s.add(sun,new T.AmbientLight(0x889afa,.24))
const stops=[
['Saturn','Seine Ringe bestehen vor allem aus Eis. Manche Teilchen sind winzig wie Staub, andere so groß wie Häuser.'],
['Neptun','In seiner Atmosphäre rasen Winde mit über 2.000 Kilometern pro Stunde.'],
['Spiralgalaxie','In den Spiralarmen leuchten viele junge, heiße Sterne blau. Im Zentrum überwiegen ältere Sterne.']]
const models=stops.map((_,i)=>{
let m=new T.Group;world.add(m);m.rotation.z=.32;m.rotation.x=.32
if(i===2){pos=[];col=[]
for(let j=0;j<32000;j++){let d=rand()**1.5*3.4,a=d*1.95+j%3*tau/3+rand()**3*1.6,h=rand()*rand();pos.push(Math.sin(a)*d,(rand()-.5)*(.16+.48/(1+d*5)),Math.cos(a)*d);col.push(h*(d<.9?1:.32),h*.55,h*(d<.9?.25:1))}
m.rotation.x=.69;m.add(cloud(pos,col,.022));halo(m,0xffbb77,2,1,0,0,0);halo(m,0xffffff,.75,1,0,0,0);return m}
let map=texture(1024,1024,x=>{for(let y=0;y<1024;y++){let k=y/1024,l=51+16*Math.sin(k*3.14)+5*Math.sin(k*52)+3*Math.cos(k*126)+rand()*4
x.fillStyle=i?'hsl(220,85%,'+(l-15)+'%)':'hsl('+(35+6*Math.cos(k*28))+',58%,'+l+'%)';x.fillRect(0,y,1024,1)}
for(let j=0;j<5000;j++){x.fillStyle='rgba(255,255,255,.046)';x.fillRect(rand()*1024,rand()*1024,rand()*120,rand()*3)}})
let ball=new T.Mesh(new T.SphereGeometry(i?1.95:1.54,96,64),new T.MeshStandardMaterial({map}));ball.scale.y=i?.98:.91;m.add(ball);halo(m,i?0x358aff:0xffae62,6,.45,0,0,0)
if(!i){let g=new T.RingGeometry(1.84,3.53,256),p=g.attributes.position
for(let j=0;j<p.count;j++)g.attributes.uv.setXY(j,(Math.hypot(p.getX(j),p.getY(j))-1.84)/1.69,.5)
let ring=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,map:texture(1024,2,x=>{for(let j=0;j<1024;j++){x.fillStyle='rgba(239,210,177,'+((j>692&&j<738?.035:j<220?.23:j>900?.37:.79)*(.45+rand()*.55+.14*Math.cos(j*.17)))+')';x.fillRect(j,0,1,2)}})}));ring.rotation.x=Math.PI/2;m.add(ring)}
return m})
let index=0,vr=false,label=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false}));label.scale.set(2,.5,1);label.position.set(0,-.94,-2);label.renderOrder=10;s.add(label)
function go(n){index=(n+3)%3;models.forEach((m,i)=>m.visible=i===index);world.rotation.set(0,0,0)
let [name,info]=stops[index];$('small').textContent='STATION  0'+(index+1)+' / 03';$('h1').textContent=name;$('p').textContent=info;$('#next').textContent=stops[(index+1)%3][0]+'　→'
label.material.map?.dispose();label.material.map=texture(1024,256,x=>{x.textAlign='center';x.fillStyle='#070d20dc';x.fillRect(0,0,1024,256);x.fillStyle='#94f5df';x.font='bold 44px sans-serif';x.fillText(name,512,57);x.fillStyle='white';x.font='29px sans-serif';let a='';let y=106;for(let w of info.split(' ')){if(x.measureText(a+w).width>950){x.fillText(a,512,y);a='';y+=36}a+=w+' '}x.fillText(a,512,y);x.fillStyle='#94f5df';x.fillText('← Linker Trigger      •      Rechter Trigger →',512,231)});label.material.needsUpdate=true}
go(0)
$('#prev').onclick=()=>go(index-1);$('#next').onclick=()=>go(index+1)
onkeydown=e=>{if(e.key==='ArrowRight')go(index+1);if(e.key==='ArrowLeft')go(index-1)}
r.domElement.onpointermove=e=>{if(e.buttons){world.rotation.y+=e.movementX*.01;world.rotation.x+=e.movementY*.01}}
function layout(){label.visible=vr;if(vr){world.position.set(0,.35,-6);return}
c.position.set(0,0,0);c.rotation.set(0,0,0);c.fov=54;let w=innerWidth,h=innerHeight;c.aspect=w/h;c.updateProjectionMatrix();r.setSize(w,h);r.setPixelRatio(Math.min(devicePixelRatio,2));world.position.set(...(c.aspect>1.1?[.17*c.aspect*8,0,-Math.max(8,10.6/c.aspect)]:[0,1.34,-Math.max(9,7/c.aspect)]))}
onresize=layout;layout()
$('#vr').onclick=async()=>{try{if(!navigator.xr)throw Error();let session=await navigator.xr.requestSession('immersive-vr');session.addEventListener('select',e=>go(index+(e.inputSource.handedness==='left'?-1:1)));session.addEventListener('end',()=>{vr=false;setTimeout(layout,50)});await r.xr.setSession(session);vr=true;layout();$('#msg').textContent=''}catch{$('#msg').textContent='Öffne diese Seite per HTTPS im Quest-Browser und erlaube VR. Am Bildschirm kannst du die Pfeile nutzen.'}}
r.setAnimationLoop(t=>{models[index].children[0].rotation.y=t*.000045;r.render(s,c)})

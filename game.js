import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
import {t, ornamentCount, initializeLanguage, setLanguage} from './i18n.js';
import {roomOptions, roomsById, validRoom, roomImage, fitRoomTexture, createBackdropLoader} from './rooms.js';

const $=id=>document.getElementById(id);
initializeLanguage();
let refreshGameLanguage=()=>{};
$('language').addEventListener('change',e=>{if(setLanguage(e.target.value))refreshGameLanguage();});
const TAU=Math.PI*2, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const KEY='teli-muhely-v1';
const items=[
 {id:'red',cat:'baubles',type:'ball',color:'#b9182c',gloss:94},
 {id:'gold',cat:'baubles',type:'ball',color:'#d5a448',gloss:88},
 {id:'silver',cat:'baubles',type:'ball',color:'#d1d9df',gloss:95},
 {id:'blue',cat:'baubles',type:'ball',color:'#214eaa',gloss:90},
 {id:'pearl',cat:'baubles',type:'ball',color:'#f0dfc2',gloss:55},
 {id:'ribbed',cat:'baubles',type:'ribbed',color:'#b76e46',gloss:70},
 {id:'warm',cat:'lights',type:'lights',color:'#ffd08a',gloss:90},
 {id:'multi',cat:'lights',type:'lights',color:'#ff9c45',multi:true,gloss:90},
 {id:'ice',cat:'lights',type:'lights',color:'#b9eaff',gloss:90},
 {id:'bowred',cat:'ribbons',type:'bow',color:'#9b2031',gloss:25},
 {id:'bowgold',cat:'ribbons',type:'bow',color:'#d8ab56',gloss:68},
 {id:'bowwhite',cat:'ribbons',type:'bow',color:'#efe3c9',gloss:46},
 {id:'star',cat:'toppers',type:'star',color:'#e4b54e',gloss:85},
 {id:'spire',cat:'toppers',type:'spire',color:'#b32b37',gloss:95},
 {id:'snowflake',cat:'figures',type:'flake',color:'#d4e5e8',gloss:90},
 {id:'candy',cat:'figures',type:'candy',color:'#d3313e',gloss:70},
 {id:'bell',cat:'figures',type:'bell',color:'#d2a44d',gloss:85},
 {id:'giftred',cat:'gifts',type:'gift',color:'#a72736',gloss:28},
 {id:'giftgreen',cat:'gifts',type:'gift',color:'#245c42',gloss:30},
 {id:'giftcream',cat:'gifts',type:'gift',color:'#dac7a4',gloss:32}
];
const byId=Object.fromEntries(items.map(i=>[i.id,i]));
let preset={item:'red',color:byId.red.color,size:1,angle:0,gloss:94};
let category='baubles',mode='place',selected=null,moving=false,mood='day',roomId='studio',blink=false,sway=true;
let decorations=[],history=[],nextId=1,toastTimer,ready=false,needsRender=true,lastDraw=0;
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});}
catch(e){$('loading').querySelector('.spinner')?.remove();$('loadingText').dataset.i18n='webglError';$('loadingText').textContent=t('webglError');throw e;}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
$('viewport').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#a89a87');scene.fog=new THREE.FogExp2('#a89a87',.047);
const camera=new THREE.PerspectiveCamera(40,1,.1,80);camera.position.set(6.4,3.8,8.5);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,2.38,0);controls.enableDamping=true;controls.dampingFactor=.075;controls.enablePan=false;controls.minDistance=5.0;controls.maxDistance=16;controls.minPolarAngle=.25;controls.maxPolarAngle=Math.PI/2-.025;controls.autoRotateSpeed=.65;controls.update();
const room=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);const env=pmrem.fromScene(room,.035);scene.environment=env.texture;room.dispose();pmrem.dispose();
const hemi=new THREE.HemisphereLight('#fff2d6','#425248',1.25);scene.add(hemi);
const key=new THREE.DirectionalLight('#fff0cc',2.5);key.position.set(-4,7,5);key.castShadow=true;key.shadow.mapSize.set(768,768);key.shadow.camera.left=-4;key.shadow.camera.right=4;key.shadow.camera.top=5;key.shadow.camera.bottom=-4;key.shadow.normalBias=.035;key.shadow.bias=-.00015;key.shadow.radius=4;scene.add(key);
const fill=new THREE.DirectionalLight('#d5e9ff',.95);fill.position.set(5,4,-4);scene.add(fill);
const nightLamp=new THREE.PointLight('#ffbb7a',0,14,2);nightLamp.position.set(-2.2,3.8,2);scene.add(nightLamp);
const treeGroup=new THREE.Group(),decorGroup=new THREE.Group();scene.add(treeGroup,decorGroup);
const baseMat=new THREE.MeshStandardMaterial({color:'#75523b',roughness:.9});
let seed=47622;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
function woodTexture(){
 const c=document.createElement('canvas');c.width=c.height=1024;const ctx=c.getContext('2d');
 for(let i=0;i<8;i++){const x=i*128;ctx.fillStyle=['#a77b51','#b18a62','#98704b','#b9936e'][i%4];ctx.fillRect(x,0,128,1024);
 for(let j=0;j<180;j++){const pos=x+rnd()*128;ctx.strokeStyle=rnd()>.5?'#5c392022':'#f6deb52b';ctx.lineWidth=.25+rnd()*2.2;ctx.beginPath();ctx.moveTo(pos,0);ctx.bezierCurveTo(pos+18*(rnd()-.5),240,pos+22*(rnd()-.5),720,pos,1024);ctx.stroke();}ctx.fillStyle='#422d2766';ctx.fillRect(x,0,2,1024);for(let y=100+(i%3)*130;y<1024;y+=380)ctx.fillRect(x,y,128,2);}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,10);t.anisotropy=8;return t;
}
const floor=new THREE.Mesh(new THREE.PlaneGeometry(50,50),new THREE.MeshStandardMaterial({map:woodTexture(),roughness:.8,metalness:.03}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const photoShadow=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.ShadowMaterial({color:'#231b16',opacity:.23,depthWrite:false}));photoShadow.rotation.x=-Math.PI/2;photoShadow.position.y=.003;photoShadow.receiveShadow=true;photoShadow.visible=false;scene.add(photoShadow);
const roomLoader=createBackdropLoader();let roomRequest=0;
function rugTexture(){const c=document.createElement('canvas');c.width=c.height=768;const ctx=c.getContext('2d');const g=ctx.createRadialGradient(384,384,0,384,384,384);g.addColorStop(0,'#772e2f');g.addColorStop(.8,'#863637');g.addColorStop(.83,'#c29c61');g.addColorStop(.86,'#552822');g.addColorStop(.9,'#b5864e');g.addColorStop(1,'#602627');ctx.fillStyle=g;ctx.fillRect(0,0,768,768);for(let i=0;i<80000;i++){ctx.fillStyle=rnd()>.5?'rgba(255,230,190,.07)':'rgba(30,8,7,.13)';ctx.fillRect(rnd()*768,rnd()*768,1+rnd()*2,.8+rnd());}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const rug=new THREE.Mesh(new THREE.CircleGeometry(2.45,100),new THREE.MeshStandardMaterial({map:rugTexture(),roughness:.98}));rug.rotation.x=-Math.PI/2;rug.position.y=.018;rug.receiveShadow=true;scene.add(rug);
const stand=new THREE.Mesh(new THREE.CylinderGeometry(.33,.51,.22,40),new THREE.MeshStandardMaterial({color:'#ab7844',roughness:.55,metalness:.5}));stand.position.y=.13;stand.castShadow=true;stand.receiveShadow=true;treeGroup.add(stand);
const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.045,.15,4.35,12),baseMat);trunk.position.y=2.28;trunk.castShadow=true;treeGroup.add(trunk);
// Fenyőtűk: determinisztikus, térbeli geometria, nem textúrázott kúp.
const pos=[],cols=[],norms=[],branchPos=[];
const colorDark=new THREE.Color('#143c24'),colorLight=new THREE.Color('#70914c'),colorMid=new THREE.Color('#285a32');
function needle(start,dir,length,width){
 const end=start.clone().addScaledVector(dir,length);
 let side=new THREE.Vector3().crossVectors(dir,V(0,1,0)).normalize();if(side.lengthSq()<.001)side.set(1,0,0);side.multiplyScalar(width);
 const a=start.clone().add(side),b=start.clone().sub(side),n=new THREE.Vector3().crossVectors(b.clone().sub(a),end.clone().sub(a)).normalize();
 const c=colorDark.clone().lerp(colorMid,.4+rnd()*.6), tip=colorMid.clone().lerp(colorLight,.15+rnd()*.7);
 for(const [p,col] of [[a,c],[b,c],[end,tip]]){pos.push(p.x,p.y,p.z);norms.push(n.x,n.y,n.z);cols.push(col.r,col.g,col.b);}
}
function shoot(a,b,baseLength,density=1){
 branchPos.push(a.x,a.y,a.z,b.x,b.y,b.z);
 const axis=b.clone().sub(a),d=axis.clone().normalize(),u=new THREE.Vector3().crossVectors(d,V(0,1,0)).normalize(),w=new THREE.Vector3().crossVectors(d,u).normalize();if(u.lengthSq()===0){u.set(1,0,0);w.set(0,0,1);}
 const steps=Math.max(4,Math.ceil(axis.length()*19*density));
 for(let k=0;k<steps;k++){const t=(k+.2+rnd()*.7)/steps;const center=a.clone().addScaledVector(axis,t);for(let j=0;j<5;j++){const ang=j*TAU/5+rnd()*.65;const dir=u.clone().multiplyScalar(Math.cos(ang)).addScaledVector(w,Math.sin(ang)).multiplyScalar(.86).addScaledVector(d,.4+rnd()*.38).normalize();needle(center,dir,baseLength*(.68+rnd()*.65)*(1-t*.23),.0035+rnd()*.0018);}}
}
function radius(y){return Math.max(.035,1.66*Math.pow(clamp((4.55-y)/3.95,0,1),.8));}
for(let tier=0;tier<19;tier++){
 const y=.53+tier*.207;const r=radius(y)*( .93+rnd()*.13),count=Math.max(5,Math.round(9-tieR(tier)));const shift=tier*2.399;
 for(let j=0;j<count;j++){
  const theta=shift+j*TAU/count+(rnd()-.5)*.24;const radial=V(Math.cos(theta),0,Math.sin(theta)),side=V(-Math.sin(theta),0,Math.cos(theta));const a=V(0,y+.215,0),b=radial.clone().multiplyScalar(r*(.88+rnd()*.17)).add(V(0,y+(rnd()-.5)*.1,0));
  shoot(a,b,.125,.9);
  for(let k=0;k<9;k++){const t=.15+k*.092;const c=a.clone().lerp(b,t);for(const sign of [-1,1]){const spread=r*(.19+(1-t)*.22)*( .72+rnd()*.48);const tip=c.clone().addScaledVector(side,spread*sign).addScaledVector(radial,spread*.72).add(V(0,.035+rnd()*.13,0));shoot(c,tip,.11+(1-t)*.05,1.1);if(k<7){const mid=c.clone().lerp(tip,.5);const short=mid.clone().addScaledVector(radial,spread*.45).addScaledVector(side,spread*.16*sign).add(V(0,.06,0));shoot(mid,short,.105,.9);}}}
 }
}
function tieR(t){return t*.23;}
shoot(V(0,4.1,0),V(0,4.65,0),.1,1.8);
const needleGeo=new THREE.BufferGeometry();needleGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));needleGeo.setAttribute('normal',new THREE.Float32BufferAttribute(norms,3));needleGeo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));needleGeo.computeBoundingSphere();
const foliage=new THREE.Mesh(needleGeo,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.89,metalness:0}));foliage.castShadow=true;foliage.receiveShadow=false;treeGroup.add(foliage);
const branchGeo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(branchPos,3));const twigs=new THREE.LineSegments(branchGeo,new THREE.LineBasicMaterial({color:'#4a4230'}));treeGroup.add(twigs);
// Project a desired position onto a real generated twig, not the ideal cone.
function nearestBranch(target){
 let best=Infinity,anchor=V();
 for(let i=0;i<branchPos.length;i+=6){
  const ax=branchPos[i],ay=branchPos[i+1],az=branchPos[i+2];
  const dx=branchPos[i+3]-ax,dy=branchPos[i+4]-ay,dz=branchPos[i+5]-az;
  const lengthSq=dx*dx+dy*dy+dz*dz;
  const u=lengthSq?clamp(((target.x-ax)*dx+(target.y-ay)*dy+(target.z-az)*dz)/lengthSq,0,1):0;
  const x=ax+u*dx,y=ay+u*dy,z=az+u*dz;
  const dist=(x-target.x)**2+(y-target.y)**2+(z-target.z)**2;
  if(dist<best){best=dist;anchor.set(x,y,z);}
 }
 return anchor;
}
function placementAnchor(item,target){
 const type=byId[item].type;
 if(type==='lights')return V();
 if(type==='star'||type==='spire')return V(0,4.65,0);
 if(type==='gift')return V(target.x,.018,target.z);
 return nearestBranch(target);
}
// The ornament's local hanging point stays fixed when its size, angle or sway changes.
function hangingPoint(type){
 switch(type){
  case 'ball':case 'ribbed':return V(0,.193,0);
  case 'bell':return V(0,.19,0);
  case 'flake':return V(0,.23,0);
  case 'candy':return V(.025,.09,0);
  case 'star':return V(0,-.16,0);
  case 'spire':return V(0,-.21,0);
  default:return V();
 }
}
const goldMat=new THREE.MeshStandardMaterial({color:'#d5b16b',roughness:.27,metalness:.8});
const blackGreen=new THREE.MeshStandardMaterial({color:'#26432f',roughness:.82});
const geoms={ball:new THREE.SphereGeometry(.145,32,24),cap:new THREE.CylinderGeometry(.041,.045,.045,14),ring:new THREE.TorusGeometry(.026,.007,8,16)};
function material(d,metal=.55){return new THREE.MeshStandardMaterial({color:d.color,roughness:Math.max(.09,1-d.gloss/100),metalness:metal,envMapIntensity:1.55});}
function mesh(g,m,p,group){const o=new THREE.Mesh(g,m);if(p)o.position.copy(p);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;}
function makeBow(group,mat,scale=1){const loopGeo=new THREE.TorusGeometry(.105,.038,12,32);for(const sign of [-1,1]){const loop=mesh(loopGeo,mat,V(sign*.1,.015,0),group);loop.scale.set(1.0,.62,.48);loop.rotation.z=sign*.25;const tail=mesh(new THREE.BoxGeometry(.061,.18,.018),mat,V(sign*.062,-.105,0),group);tail.rotation.z=sign*.36;}mesh(new THREE.SphereGeometry(.048,18,14),mat,V(),group);group.scale.setScalar(scale);}
function makeStar(group,mat){const s=new THREE.Shape();for(let i=0;i<10;i++){let a=Math.PI/2+i*Math.PI/5,r=i%2?.115:.26;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();const geo=new THREE.ExtrudeGeometry(s,{depth:.045,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.014,bevelThickness:.014});geo.translate(0,0,-.0225);mesh(geo,mat,V(),group);}
const lightPalette=['#ff4549','#f6d46e','#7cde8e','#689cff','#f190d7'];
function makeLightStrand(d,group,thumb=false){
 const opt=byId[d.item],points=[],n=thumb?13:100;
 for(let i=0;i<n;i++){const t=i/(n-1),y=thumb?.15*Math.sin(t*TAU):.77+t*3.47,theta=thumb?t*TAU*1.25:t*TAU*5.2+(d.angle||0)*Math.PI/180,r=thumb?.2:radius(y)*1.02+.06;const target=V(Math.cos(theta)*r,y,Math.sin(theta)*r);points.push(thumb?target:nearestBranch(target));}
 const curve=new THREE.CatmullRomCurve3(points);mesh(new THREE.TubeGeometry(curve,thumb?40:220,thumb?.007:.008,5,false),blackGreen,V(),group);
 const bulbGeo=new THREE.SphereGeometry(thumb?.038:.038,10,8);const bulbs=[];
 const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=64;const ctx=glowCanvas.getContext('2d');const gradient=ctx.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,'rgba(255,255,255,.9)');gradient.addColorStop(.2,'rgba(255,255,255,.42)');gradient.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64);const tex=glowTexture||(glowTexture=new THREE.CanvasTexture(glowCanvas));
 points.forEach((p,i)=>{const color=opt.multi?lightPalette[i%lightPalette.length]:d.color;const m=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:2.6,roughness:.25});const bulb=mesh(bulbGeo,m,p,group);bulb.castShadow=false;const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));sprite.position.copy(p);sprite.scale.setScalar(thumb?.18:.22);group.add(sprite);bulbs.push({bulb,sprite});});
 group.userData.bulbs=bulbs;
}
let glowTexture=null;
function model(d,thumb=false){
 const opt=byId[d.item],g=new THREE.Group(),m=material(d,opt.type==='gift'||opt.type==='bow'||opt.type==='candy'?.08:.6);
 switch(opt.type){
 case 'ball':case 'ribbed':{let geometry=geoms.ball;if(opt.type==='ribbed'){geometry=geoms.ball.clone();const p=geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),k=1+.07*Math.cos(Math.atan2(z,x)*12);p.setXYZ(i,x*k,p.getY(i),z*k);}geometry.computeVertexNormals();}mesh(geometry,m,V(),g);mesh(geoms.cap,goldMat,V(0,.155,0),g);mesh(geoms.ring,goldMat,V(0,.193,0),g);break;}
 case 'bow':makeBow(g,m);break;
 case 'star':makeStar(g,m);break;
 case 'spire':{const points=[V(0,-.27),V(.06,-.25),V(.11,-.13),V(.09,-.03),V(.04,.04),V(.025,.15),V(0,.35)].map(p=>new THREE.Vector2(p.x,p.y));mesh(new THREE.LatheGeometry(points,32),m,V(),g);break;}
 case 'flake':{for(let i=0;i<6;i++){const a=i*TAU/6;const arm=new THREE.Group();arm.rotation.z=a;mesh(new THREE.CylinderGeometry(.012,.012,.22,8),m,V(0,.12,0),arm);for(const sign of [-1,1]){const o=mesh(new THREE.CylinderGeometry(.009,.009,.095,6),m,V(sign*.031,.154,0),arm);o.rotation.z=sign*.76;}g.add(arm);}mesh(new THREE.SphereGeometry(.025,12,10),m,V(),g);break;}
 case 'candy':{const p=[];for(let i=0;i<8;i++)p.push(V(-.06,-.19+i*.04,0));for(let i=1;i<=16;i++){const a=Math.PI-i*Math.PI/16;p.push(V(.025+Math.cos(a)*.085,.09+Math.sin(a)*.085,0));}const c=new THREE.CatmullRomCurve3(p);for(let i=0;i<20;i++){const piece=new THREE.CatmullRomCurve3([c.getPoint(i/20),c.getPoint((i+.5)/20),c.getPoint((i+1)/20)]);mesh(new THREE.TubeGeometry(piece,4,.028,10,false),i%2?m:new THREE.MeshStandardMaterial({color:'#fff3df',roughness:.24}),V(),g);}break;}
 case 'bell':{const ps=[[0,.17],[.04,.16],[.07,.08],[.09,-.07],[.15,-.14],[.14,-.16],[.095,-.16]].map(p=>new THREE.Vector2(...p));mesh(new THREE.LatheGeometry(ps,32),m,V(),g);mesh(new THREE.SphereGeometry(.045,16,12),goldMat,V(0,-.155,0),g);mesh(geoms.ring,goldMat,V(0,.19,0),g);break;}
 case 'gift':{mesh(new THREE.BoxGeometry(.43,.34,.39),m,V(0,.17,0),g);mesh(new THREE.BoxGeometry(.45,.065,.41),m,V(0,.34,0),g);mesh(new THREE.BoxGeometry(.063,.38,.416),goldMat,V(0,.19,0),g);mesh(new THREE.BoxGeometry(.456,.38,.063),goldMat,V(0,.19,0),g);const bow=new THREE.Group();makeBow(bow,goldMat,.72);bow.rotation.x=-Math.PI/2;bow.position.y=.383;g.add(bow);break;}
 case 'lights':makeLightStrand(d,g,thumb);break;
 }
 return g;
}
function makeThumbs(){
 const r=renderer,ratio=r.getPixelRatio(),exposure=r.toneMappingExposure;const shadow=r.shadowMap.enabled;const oldAlpha=r.getClearAlpha(),oldColor=r.getClearColor(new THREE.Color());r.setPixelRatio(1);r.setSize(144,144,false);r.setClearColor('#26382d',1);r.shadowMap.enabled=false;r.toneMappingExposure=1.25;
 const s=new THREE.Scene();s.environment=scene.environment;
 s.add(new THREE.HemisphereLight('#fff8e9','#839c87',3));const l=new THREE.DirectionalLight('#fff0cf',4);l.position.set(2,3,4);s.add(l);
 const cam=new THREE.PerspectiveCamera(36,1,.05,10),out={};
 for(const item of items){const obj=model({item:item.id,color:item.color,gloss:item.gloss},true);s.add(obj);const bounds=new THREE.Box3().setFromObject(obj);const center=bounds.getCenter(V()),extent=bounds.getSize(V()).length();cam.position.copy(center).add(V(.2,.15,1).normalize().multiplyScalar(extent*1.7));cam.lookAt(center);r.render(s,cam);out[item.id]=r.domElement.toDataURL();s.remove(obj);}
 r.setPixelRatio(ratio);r.toneMappingExposure=exposure;r.shadowMap.enabled=shadow;r.shadowMap.needsUpdate=true;r.setClearColor(oldColor,oldAlpha);resize();return out;
}
let thumbs={};
let lastToast=null;
const itemName=id=>t('item.'+id);
function toastText(key,params){return t(key,params.itemId?{...params,name:itemName(params.itemId)}:params);}
function snapshot(){return {decorations:decorations.map(({object,...d})=>({...d,position:[...d.position]})),mood,roomId,blink,sway};}
function remember(){history.push(snapshot());if(history.length>35)history.shift();$('undo').disabled=false;}
function storeLocal(show=false){try{localStorage.setItem(KEY,JSON.stringify(snapshot()));if(show)toast('saved');}catch(e){if(show)toast('saveError');}}
function toast(key,params={}){lastToast={key,params};$('toast').textContent=toastText(key,params);$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').classList.remove('show');lastToast=null;},2300);}
function disposeModel(obj){obj.traverse(o=>{if(o.isMesh){if(o.geometry&& !Object.values(geoms).includes(o.geometry))o.geometry.dispose();if(![goldMat,blackGreen].includes(o.material))o.material.dispose();}if(o.isSprite)o.material.dispose();});}
function rebuild(d){
 needsRender=true;renderer.shadowMap.needsUpdate=true;
 if(d.object){decorGroup.remove(d.object);disposeModel(d.object);}
 const shell=new THREE.Group(),obj=model(d),typ=byId[d.item].type;
 if(typ==='lights')shell.add(obj);
 else {
  const pivot=new THREE.Group();
  obj.position.copy(hangingPoint(typ).negate());
  pivot.add(obj);shell.add(pivot);
 }
 shell.position.fromArray(d.position);shell.scale.setScalar(typ==='lights'?1:d.size);
 if(typ==='lights')shell.rotation.y=0; // the light path is itself rotated and re-anchored
 else if(typ!=='gift')shell.rotation.y=Math.atan2(d.position[0],d.position[2])+d.angle*Math.PI/180;
 else shell.rotation.y=d.angle*Math.PI/180;
 shell.userData.decorationId=d.id;decorGroup.add(shell);d.object=shell;return d;
}
function add(item,position,options=preset,save=true){
 if(decorations.length>=300){toast('maxDecorations');return null;}if(save)remember();const d={id:nextId++,item,position:placementAnchor(item,position).toArray(),color:options.color,size:options.size,angle:options.angle,gloss:options.gloss};if(['star','spire'].includes(byId[item].type)){const old=decorations.filter(x=>['star','spire'].includes(byId[x.item].type));for(const x of old)remove(x,false);}decorations.push(d);rebuild(d);updateCounter();storeLocal();return d;
}
function remove(d,save=true){needsRender=true;renderer.shadowMap.needsUpdate=true;if(save)remember();decorGroup.remove(d.object);disposeModel(d.object);decorations=decorations.filter(x=>x!==d);if(selected===d)selected=null;updateCounter();storeLocal();syncSettings();}
function clearAll(){moving=false;needsRender=true;renderer.shadowMap.needsUpdate=true;for(const d of decorations){decorGroup.remove(d.object);disposeModel(d.object);}decorations=[];selected=null;updateCounter();}
function updateCounter(){$('counter').textContent=ornamentCount(decorations.length);$('deleteSelected').disabled=!selected;}
function restore(data){
 clearAll();nextId=1;
 for(const d of (Array.isArray(data?.decorations)?data.decorations:[]).slice(0,300)){if(!byId[d.item]||!Array.isArray(d.position)||d.position.length!==3||!d.position.every(Number.isFinite))continue;const clean={id:nextId++,item:d.item,position:placementAnchor(d.item,V(...d.position.map(x=>clamp(x,-8,8)))).toArray(),color:/^#[0-9a-f]{6}$/i.test(d.color)?d.color:byId[d.item].color,size:clamp(Number(d.size)||1,.6,1.7),angle:clamp(Number(d.angle)||0,0,360),gloss:clamp(Number(d.gloss)||0,0,100)};decorations.push(clean);rebuild(clean);}
 blink=!!data.blink;sway=data.sway!==false;roomId=validRoom(data.roomId);setMood(data.mood==='night'?'night':'day',false);$('blink').checked=blink;$('sway').checked=sway;updateCounter();syncSettings();
}
function renderCategories(){const host=$('categories');host.replaceChildren();for(const name of new Set(items.map(i=>i.cat))){const b=document.createElement('button');b.className='category'+(category===name?' active':'');b.textContent=t('cat.'+name);b.setAttribute('aria-pressed',String(category===name));b.onclick=()=>{category=name;renderCategories();renderPalette();};host.append(b);}}
function renderPalette(){const host=$('palette');host.replaceChildren();for(const i of items.filter(x=>x.cat===category)){const b=document.createElement('button');b.className='ornament'+(preset.item===i.id&&mode==='place'?' active':'');b.setAttribute('aria-pressed',String(preset.item===i.id&&mode==='place'));const img=document.createElement('img');img.alt='';if(thumbs[i.id])img.src=thumbs[i.id];const label=document.createElement('span');label.textContent=itemName(i.id);b.append(img,label);b.onclick=()=>{preset={item:i.id,color:i.color,size:1,angle:0,gloss:i.gloss};setMode('place');if(i.type==='lights'){add(i.id,V(),preset);toast('lightsAdded');}else if(['star','spire'].includes(i.type)){add(i.id,V(0,4.66,0),preset);toast('topperAdded');}renderPalette();syncSettings();};host.append(b);}}
function setMode(m){moving=false;mode=m;if(m==='place')selected=null;$('placeMode').classList.toggle('active',m==='place');$('editMode').classList.toggle('active',m==='edit');$('placeMode').setAttribute('aria-pressed',String(m==='place'));$('editMode').setAttribute('aria-pressed',String(m==='edit'));syncSettings();renderPalette();}
function syncSettings(){const d=mode==='edit'?selected:preset;$('settingsTitle').textContent=mode==='edit'?t('selected'):t('settings');$('selectionLabel').textContent=d?itemName(d.item):t('noSelection');for(const id of ['color','size','angle','gloss','restoreColor'])$(id).disabled=!d;if(d){$('color').value=d.color;$('size').value=Math.round(d.size*100);$('angle').value=d.angle;$('gloss').value=d.gloss;}$('sizeVal').textContent=d?Math.round(d.size*100)+'%':'—';$('angleVal').textContent=d?d.angle+'°':'—';$('glossVal').textContent=d?d.gloss+'%':'—';$('deleteSelected').disabled=!selected;
 const type=d?byId[d.item].type:'';$('moveSelected').disabled=!selected||['lights','star','spire'].includes(type);$('moveSelected').setAttribute('aria-pressed',String(moving));$('moveSelected').textContent=moving?t('cancelMove'):t('moveSelected');$('size').disabled=!d||type==='lights';$('hint').textContent=mode==='edit'?(selected?t('hintSelected'):t('hintEdit')):(type==='gift'?t('hintGift'):type==='lights'?t('hintLights'):['star','spire'].includes(type)?t('hintTop'):t('hintPlace'));if(moving)$('hint').textContent=t('hintMove');}
function updateOption(key,val){const d=mode==='edit'?selected:preset;if(!d)return;d[key]=val;if(mode==='edit'){rebuild(d);storeLocal();}syncSettings();}
for(const [id,key,convert] of [['color','color',v=>v],['size','size',v=>Number(v)/100],['angle','angle',Number],['gloss','gloss',Number]]){$(id).addEventListener('pointerdown',()=>{if(mode==='edit'&&selected)remember();});$(id).addEventListener('input',e=>updateOption(key,convert(e.target.value)));$(id).addEventListener('keydown',e=>{if(mode==='edit'&&selected&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))remember();});}
$('restoreColor').onclick=()=>{const d=mode==='edit'?selected:preset;if(!d)return;if(mode==='edit')remember();updateOption('color',byId[d.item].color);};
$('moveSelected').onclick=()=>{if(!selected)return;moving=!moving;syncSettings();};
$('placeMode').onclick=()=>setMode('place');$('editMode').onclick=()=>setMode('edit');$('deleteSelected').onclick=()=>{if(selected){remove(selected);toast('removed');}};
$('undo').onclick=()=>{if(history.length){restore(history.pop());storeLocal();$('undo').disabled=!history.length;toast('undone');}};
$('save').onclick=()=>storeLocal(true);
$('photo').onclick=()=>{renderer.render(scene,camera);renderer.domElement.toBlob(blob=>{if(!blob){toast('photoError');return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=t('photoFilename');a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('photoReady');},'image/png');};
$('clear').onclick=()=>{if(!decorations.length)return;if(confirm(t('confirmClear'))){remember();clearAll();setMode('place');storeLocal();toast('cleared');}};
$('decorate').onclick=()=>{if(decorations.length&&!confirm(t('confirmDecorate')))return;remember();clearAll();let k=0;for(let y=.95;y<4.2;y+=.45){let n=Math.max(3,Math.round(radius(y)*6));for(let j=0;j<n;j++){let a=j*TAU/n+k*.77,r=radius(y)*.98;let i=byId[['red','gold','pearl','ribbed'][k++%4]];add(i.id,V(Math.cos(a)*r,y,Math.sin(a)*r),{color:i.color,size:.8+Math.random()*.4,angle:0,gloss:i.gloss},false);}}
 add('warm',V(),{color:byId.warm.color,size:1,angle:0,gloss:90},false);add('star',V(0,4.66,0),{color:byId.star.color,size:1,angle:0,gloss:85},false);for(let i=0;i<4;i++){const a=i*1.43;const x=byId[['giftred','giftgreen','giftcream'][i%3]];add(x.id,V(Math.cos(a)*1.32,.025,Math.sin(a)*1.32),{color:x.color,size:1,angle:i*30,gloss:x.gloss},false);}storeLocal();toast('decorated');};
function renderRoomPicker(){
 const host=$('roomPicker');host.replaceChildren();
 // The six photographic rooms come first; the original neutral stage is still available.
 for(const room of [...roomOptions.filter(r=>r.id!=='studio'),roomOptions[0]]){
  const button=document.createElement('button');button.type='button';button.className='room-option'+(room.id==='studio'?' room-simple':'');button.dataset.room=room.id;button.classList.toggle('active',room.id===roomId);button.setAttribute('aria-pressed',String(room.id===roomId));
  if(room.id!=='studio'){const img=document.createElement('img');img.src=roomImage(room.id,mood);img.alt='';img.loading='lazy';img.decoding='async';button.append(img);}
  const label=document.createElement('span');label.textContent=t('room.'+room.id);button.append(label);button.onclick=()=>setRoom(room.id);host.append(button);
 }
 $('roomSelection').textContent=t('room.'+roomId);
}
function roomLoading(loading){
 $('roomStatus').hidden=!loading;
 $('roomPicker').setAttribute('aria-busy',String(loading));
 $('photo').disabled=loading;
}
function applyRoomLight(){
 const profile=roomsById[roomId],night=mood==='night',studio=roomId==='studio';
 hemi.color.set(night?profile.evening:profile.day);hemi.groundColor.set(profile.ground);hemi.intensity=night?(studio?.48:.73):1.25;
 key.color.set(night?profile.evening:profile.day);key.intensity=night?(studio?1.08:1.75):2.5;
 fill.color.set(profile.fill);fill.intensity=night?.85:.95;
 nightLamp.color.set(profile.evening);nightLamp.intensity=night?(studio?19:13):0;
 renderer.toneMappingExposure=night?.93:1.1;rug.material.color.set(profile.rug);
 renderer.shadowMap.needsUpdate=true;needsRender=true;
}
function showSimpleBackdrop(){
 scene.background=new THREE.Color(mood==='night'?'#263b3d':'#a89a87');scene.backgroundIntensity=1;
 scene.fog.color.copy(scene.background);scene.fog.density=.047;floor.visible=true;photoShadow.visible=false;
 needsRender=true;
}
function showPhotoBackdrop(texture){
 // Background and tree share the renderer: the selected image survives PNG export.
 scene.background=texture;scene.backgroundIntensity=1;
 scene.fog.density=0;floor.visible=false;photoShadow.visible=true;
 fitRoomTexture(texture,camera.aspect);needsRender=true;renderer.shadowMap.needsUpdate=true;
}
function applyBackdrop(){
 const request=++roomRequest,selectedRoom=roomId,selectedMood=mood;applyRoomLight();
 const url=roomImage(selectedRoom,selectedMood);
 if(!url){showSimpleBackdrop();roomLoading(false);return;}
 const cached=roomLoader.peek(url);
 if(cached){showPhotoBackdrop(cached);roomLoading(false);return;}
 roomLoading(true);
 // Leave the previous complete scene on screen until the selected photo is ready.
 roomLoader.load(url).then(texture=>{
  if(request!==roomRequest)return;
  showPhotoBackdrop(texture);roomLoading(false);
 }).catch(()=>{
  if(request!==roomRequest)return;
  roomId='studio';showSimpleBackdrop();applyRoomLight();renderRoomPicker();roomLoading(false);storeLocal();toast('roomLoadError');
 });
}
function setRoom(id){
 if(!Object.hasOwn(roomsById,id)||roomId===id)return;
 remember();roomId=id;renderRoomPicker();applyBackdrop();storeLocal();
}
function setMood(m,save=true){
 if(save)remember();mood=m==='night'?'night':'day';
 document.querySelectorAll('.mood').forEach(b=>{b.classList.toggle('active',b.dataset.mood===mood);b.setAttribute('aria-pressed',String(b.dataset.mood===mood));});
 renderRoomPicker();applyBackdrop();if(save)storeLocal();
}
document.querySelectorAll('.mood').forEach(b=>b.onclick=()=>setMood(b.dataset.mood));
$('blink').onchange=e=>{remember();blink=e.target.checked;needsRender=true;storeLocal();};$('sway').onchange=e=>{remember();sway=e.target.checked;needsRender=true;storeLocal();};
function zoom(f){const delta=camera.position.clone().sub(controls.target).multiplyScalar(f);delta.setLength(clamp(delta.length(),controls.minDistance,controls.maxDistance));camera.position.copy(controls.target).add(delta);controls.update();}
$('zoomIn').onclick=()=>zoom(.87);$('zoomOut').onclick=()=>zoom(1.15);$('resetView').onclick=()=>{camera.position.set(6.4,3.8,8.5);controls.target.set(0,2.38,0);controls.update();};$('rotate').onclick=()=>{controls.autoRotate=!controls.autoRotate;$('rotate').setAttribute('aria-pressed',String(controls.autoRotate));};
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),floorPlane=new THREE.Plane(V(0,1,0),-.018);
ray.params.Line.threshold=.035;
function pickBranch(){
 const hits=ray.intersectObjects([foliage,twigs],false);
 return hits.length?nearestBranch(hits[0].point):null;
}
let down=null,activePointers=new Set();
renderer.domElement.addEventListener('pointerdown',e=>{activePointers.add(e.pointerId);if(activePointers.size===1&&e.button===0)down={x:e.clientX,y:e.clientY,id:e.pointerId};else down=null;});
renderer.domElement.addEventListener('pointercancel',e=>{activePointers.delete(e.pointerId);down=null;});
window.addEventListener('pointerup',e=>{activePointers.delete(e.pointerId);if(!down||e.pointerId!==down.id)return;const d=down;down=null;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>7||!ready||decorations.length>=300&&mode==='place'){if(decorations.length>=300)toast('maxDecorations');return;}const rect=renderer.domElement.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)return;ndc.set((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1);ray.setFromCamera(ndc,camera);
 if(mode==='edit'&&moving&&selected){let p=V();if(byId[selected.item].type==='gift'){if(!ray.ray.intersectPlane(floorPlane,p)||Math.hypot(p.x,p.z)>2.33)return;}else{p=pickBranch();if(!p)return;}remember();selected.position=placementAnchor(selected.item,p).toArray();rebuild(selected);moving=false;syncSettings();storeLocal();toast('moved');return;}
 if(mode==='edit'){const hits=ray.intersectObjects(decorGroup.children,true);let o=hits.find(h=>h.object.isMesh)?.object;while(o&&o.userData.decorationId===undefined)o=o.parent;selected=decorations.find(d=>d.id===o?.userData.decorationId)||null;syncSettings();if(selected)toast('ornamentSelected',{itemId:selected.item});return;}
 const i=byId[preset.item];if(i.type==='lights'){add(i.id,V());return;}if(['star','spire'].includes(i.type)){add(i.id,V(0,4.66,0));return;}if(i.type==='gift'){const p=V();if(ray.ray.intersectPlane(floorPlane,p)&&Math.hypot(p.x,p.z)<2.33){if(Math.hypot(p.x,p.z)<.62){p.x=.92;p.z=.65;}add(i.id,p);}return;}
 const p=pickBranch();if(p)add(i.id,p);
});
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)){e.preventDefault();$('undo').click();}if(e.key==='Delete'&&mode==='edit'&&selected&&document.activeElement?.tagName!=='INPUT')$('deleteSelected').click();});
controls.addEventListener('change',()=>{needsRender=true;});
const resize=()=>{needsRender=true;const rect=$('viewport').getBoundingClientRect();camera.aspect=rect.width/Math.max(1,rect.height);camera.updateProjectionMatrix();renderer.setSize(rect.width,Math.max(1,rect.height),false);if(scene.background?.isTexture)fitRoomTexture(scene.background,camera.aspect);};new ResizeObserver(resize).observe($('viewport'));resize();
function tick(t){requestAnimationFrame(tick);controls.update();const animated=decorations.length&&(sway||blink);if(!needsRender&&(!animated||t-lastDraw<45))return;if(t-lastDraw<30)return;lastDraw=t;needsRender=false;for(const d of decorations){const g=d.object.children[0];if(byId[d.item].type==='lights'){const intensity=blink?1.4+1.3*(.5+.5*Math.sin(t*.004+d.id)):2.6;for(const b of g.userData.bulbs){b.bulb.material.emissiveIntensity=intensity;b.sprite.material.opacity=intensity/3;}}else if(!['gift','star','spire'].includes(byId[d.item].type)){g.rotation.z=sway?Math.sin(t*.0015+d.id*1.7)*.036:0;}}renderer.render(scene,camera);}
refreshGameLanguage=()=>{renderCategories();renderPalette();renderRoomPicker();syncSettings();updateCounter();if(lastToast)$('toast').textContent=toastText(lastToast.key,lastToast.params);};
refreshGameLanguage();setMood('day',false);$('undo').disabled=true;
try {const saved=localStorage.getItem(KEY);if(saved)restore(JSON.parse(saved));}catch(e){console.warn('Mentés nem olvasható.',e);}
requestAnimationFrame(()=>{try{thumbs=makeThumbs();}catch(e){console.warn('Előnézet hiba',e);}renderPalette();$('loading').hidden=true;ready=true;requestAnimationFrame(tick);});

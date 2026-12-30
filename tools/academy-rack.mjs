import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const canvas=document.querySelector('#rack'),button=document.querySelector('#motion'),stage=canvas.parentElement
let r=new T.WebGLRenderer({canvas,alpha:true,antialias:true}),s=new T.Scene(),cam=new T.OrthographicCamera(-5,5,4,-4,.1,100)
cam.position.set(0,2.8,15);cam.lookAt(0,0,0)
s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.035).texture
let unit=new T.Group();s.add(unit);
let light=new T.DirectionalLight(0xfff8eb,2.1);light.position.set(-4,8,3);s.add(light)
let materials=[0x232729,0xbfc4c8,0x101417,0xe57836,0x233935,0xe7b667,0x697278,0x484e51,0x92bd39].map((color,i)=>new T.MeshStandardMaterial({color,metalness:[.55,.86,.25,.77,.28,.8,.82,.55,.2][i],roughness:i===1?.27:.43}))
materials[8].emissive.setHex(0x304500)
const parts=materials.map(()=>[])
function put(geo,x,y,z,m){geo.translate(x,y,z);parts[m].push(geo.index?geo.toNonIndexed():geo)}
function box(x,y,z,w,h,d,m,b=0){put(b?new RoundedBoxGeometry(w,h,d,1,b):new T.BoxGeometry(w,h,d),x,y,z,m)}
function cable(points,m,radius){
const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
put(new T.TubeGeometry(curve,18,radius,6,false),0,0,0,m)}
box(0,0,0,2.17,7.9,3.92,2,.03)
for(let a of [-1,1]){
box(0,a*3.95,0,2.35,.14,4.18,0,.025)
for(let b of [-1,1]){
box(a*1.11,0,b*2,.13,7.85,.16,6,.015)
box(a*1.12,0,b*2.09,.065,7.8,.025,0)
for(let i=-40;i<=40;i++)box(a*1.12,i*.094,b*2.11,.03,.046,.008,2)
}
box(a*1.1,0,0,.05,7.72,3.76,0,.02)
for(let j=-1;j<2;j++){
box(a*1.136,j*2.54,0,.035,2.5,3.69,7,.015)
box(a*1.16,j*2.54,0,.015,2.45,3.64,0)
for(let i=0;i<36;i++)box(a*1.175,j*2.54+1-i*.057,-1.35,.012,.019,.58,2)
}
for(let i=-2;i<=2;i++)box(a*1.18,0,1.42+i*.078,.043,7.77,.045,i===0?6:2)
for(let j=0;j<9;j++){
let y=a*(.85+j*.217)
box(0,y,2,2.07,.206,.12,6,.01)
box(0,y,2.067,2,.184,.02,2)
for(let b of [-1,1]){
box(b*.969,y,2.12,.055,.156,.1,1,.012)
for(let h=0;h<4;h++){
let x=b*(.13+h*.223)
box(x,y,2.091,.18,.124,.04,7)
box(x,y,2.119,.155,.089,.025,2)
box(x,y+.066,2.125,.028,.013,.01,h===1?8:5)
if(h<2)continue
box(x,y,2.154,.09,.052,.087,1)
cable([[x,y,2.18],[x,y-.03,2.33],[b*.91,y-.125,2.37],[b*(1.23+.022*h),y-.18,2.19],[b*1.24,y*.87,1.95]],h===3?0:7,.022)
}
}
}
for(let j=0;j<4;j++){
let y=a*(2.82+j*.24)
box(0,y,2,2.04,.22,.19,0)
for(let h=-3;h<=3;h++){
let x=h*.284
box(x,y,2.1,.27,.2,.045,6)
box(x,y,2.13,.24,.17,.02,2)
for(let n=-3;n<=3;n++)box(x+n*.027,y,2.15,.009,.135,.014,7)
box(x+.095,y+.07,2.165,.017,.013,.01,8)
}}
box(0,a*3.72,2.04,2.04,.15,.13,7)
for(let h=-12;h<=12;h++)box(h*.077,a*3.72,2.12,.059,.062,.036,2)
}
for(let j=-4;j<=4;j++){
box(0,j*.167,2.02,2.06,.151,.195,6)
box(0,j*.167,2.13,2,.13,.03,2)
for(let i=-10;i<=10;i++)box(i*.09,j*.167,2.16,.057,.09,.035,7)
box(-.84,j*.167,2.19,.13,.048,.02,8)
}
parts.forEach((p,i)=>{if(p.length){unit.add(new T.Mesh(mergeGeometries(p),materials[i]));p.length=0}})
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function draw(t){
unit.rotation.y=-(.52+(.5*Math.pow(1-t,3)))
cam.position.y=2.2+2*(1-t)**2
cam.lookAt(0,0,0)
r.render(s,cam)}
let phase=reduced?1:0
function fit(){
let w=stage.clientWidth,h=stage.clientHeight
if(!w||!h)return
let k=Math.max(4.82,3.23*h/w)
r.setSize(w*Math.min(devicePixelRatio,2),h*Math.min(devicePixelRatio,2),false)
Object.assign(cam,{left:-k*w/h,right:k*w/h,top:k,bottom:-k})
cam.updateProjectionMatrix();draw(phase)}
new ResizeObserver(fit).observe(stage);fit()
canvas.style.opacity=1
canvas.addEventListener('webglcontextlost',()=>canvas.style.opacity=0)
let start=performance.now()
function frame(t){phase=Math.min(1,Math.max(0,(t-start)/4800));draw(phase);if(phase<1)requestAnimationFrame(frame)}
if(!reduced)requestAnimationFrame(frame)

import * as THREE from "three"

export type SceneHandle = { update:(step:number,approved:boolean)=>void; dispose:()=>void }

const ink=0x242729, rose=0xa32947, concrete=0xe0ded8
export function mountScene(host:HTMLElement, initialStep:number, initialApproved:boolean):SceneHandle {
  const scene=new THREE.Scene()
  scene.background=new THREE.Color(0xf5f3ef)
  const camera=new THREE.OrthographicCamera(-10,10,6,-6,.1,90)
  camera.position.set(18,17,23);camera.lookAt(0,0,0)
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=THREE.PCFShadowMap
  renderer.outputColorSpace=THREE.SRGBColorSpace
  renderer.toneMapping=THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.15
  renderer.domElement.setAttribute("aria-hidden","true")
  renderer.domElement.dataset.renderer="three"
  host.appendChild(renderer.domElement)
  scene.add(new THREE.HemisphereLight(0xffffff,0x948b7b,2.4))
  const light=new THREE.DirectionalLight(0xfff4df,3.2)
  light.position.set(-10,18,10);light.castShadow=true;light.shadow.mapSize.set(1024,1024)
  Object.assign(light.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:45});light.shadow.normalBias=.035
  scene.add(light)
  const fill=new THREE.DirectionalLight(0xd9e5ef,1.1);fill.position.set(11,8,-9);scene.add(fill)
  const materials=new Map<string,THREE.MeshStandardMaterial>()
  const mat=( color:number, rough=.76, metal=.05)=>{
    const key=[color,rough,metal].join(":");let m=materials.get(key)
    if(!m){m=new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});materials.set(key,m)}return m
  }
  const box=(parent:THREE.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,color:number,rough=.76,metal=.05)=>{
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color,rough,metal));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh
  }
  const line=(points:THREE.Vector3[],color:number)=>{
    const g=new THREE.BufferGeometry().setFromPoints(points);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color}));scene.add(l);return l
  }
  const floor=box(scene,18,.18,10.4,0,-.13,0,concrete)
  floor.castShadow=false
  const grid=new THREE.GridHelper(18,18,0xaaa7a0,0xc9c5bd);grid.position.y=.001;grid.scale.z=.58;scene.add(grid)
  // A shallow industrial bay: bolted steel frame, concrete dock, numbered lanes.
  box(scene,18,.3,.8,0,.12,-4.8,0x747976)
  for(const x of [-7.7,-3.85,0,3.85,7.7]){
    box(scene,.16,2.75,.18,x,1.38,-4.5,0x515754,.5,.35)
    box(scene,.35,.12,.36,x,.07,-4.5,0x474d49,.6,.45)
  }
  box(scene,15.7,.18,.23,0,2.75,-4.5,0x525956,.5,.35)
  for(const x of [-5.6,0,5.6]){
    box(scene,3.25,1.65,.22,x,.98,-4.67,0xcdcbc5)
    for(let k=0;k<6;k++)box(scene,3.05,.035,.05,x,.30+k*.24,-4.5,0x858782)
    box(scene,3.48,.11,.5,x,.21,-4.29,0x6a6d69)
  }
  // Dispatch lanes and a shared stock bay. Painted markings are physically visible.
  function bay(x:number,z:number,w:number,d:number,color:number){
    box(scene,w,.024,d,x,.006,z,0xccc9c2)
    for(const dx of [-w/2,w/2])box(scene,.075,.026,d,x+dx,.024,z,color)
    for(const dz of [-d/2,d/2])box(scene,w,.026,.075,x,.024,z+dz,color)
  }
  bay(0,-.85,4.6,2.7,0x4d534f)
  bay(-5.7,.6,4.2,2.9,rose)
  bay(5.7,.6,4.2,2.9,0x666b67)
  const arrow=(x:number,side:number,color:number)=>{
    box(scene,3,.035,.12,x,.033,.2,color)
    const m=box(scene,.55,.05,.11,x+side*1.4,.04,.04,color);m.rotation.y=-side*.65
    const n=box(scene,.55,.05,.11,x+side*1.4,.04,.36,color);n.rotation.y=side*.65
  }
  arrow(-3.25,-1,rose);arrow(3.25,1,0x777d78)
  // Two delivery vehicles are realistic scale models of a short box truck.
  const truck=(x:number,z:number,flip:boolean,stripe:number)=>{
    const group=new THREE.Group();group.position.set(x,.02,z)
    if(flip)group.rotation.y=Math.PI
    scene.add(group)
    box(group,4.25,.24,1.47,0,.45,0,ink,.5,.35)
    box(group,2.92,1.6,1.44,-.55,1.43,0,0xece9e0,.55,.12)
    box(group,2.94,.09,1.48,-.55,2.26,0,0xc2c4bd,.43,.4)
    box(group,2.91,.085,.035,-.55,1.13,.74,stripe,.6,.05)
    box(group,1.12,1.28,1.4,1.59,1.15,0,0x747d80,.5,.18)
    box(group,.77,.42,1.34,1.73,1.58,0,0x263b45,.28,.2)
    box(group,.08,.52,1.43,2.17,.94,0,0xb3b7b2,.43,.4)
    box(group,.05,.2,.32,2.22,.71,-.48,0xffeac4,.4)
    box(group,.05,.2,.32,2.22,.71,.48,0xffeac4,.4)
    for(const ax of [-1.38,1.48])for(const side of [-1,1]){
      const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.27,20),mat(0x282a29,.94,0));wheel.rotation.x=Math.PI/2;wheel.position.set(ax,.35,side*.79);wheel.castShadow=true;group.add(wheel)
      const hub=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.035,16),mat(0x8e9490,.45,.5));hub.rotation.x=Math.PI/2;hub.position.set(ax,.35,side*.95);group.add(hub)
    }
    // Door seam and rear bumper.
    box(group,.055,1.45,.018,-2.02,1.4,.62,0x92958e)
    box(group,.10,.16,1.50,-2.1,.49,0,0x727874,.46,.4)
    return group
  }
  truck(-5.6,3.72,false,rose);truck(5.6,3.72,true,0x878c87)
  // Each of the eight cartons is a single unit; no spare units are created.
  const crates:THREE.Group[]=[]
  const initial:THREE.Vector3[]=[]
  const awarded:THREE.Vector3[]=[]
  for(let n=0;n<8;n++){
    const unit=new THREE.Group();scene.add(unit);crates.push(unit)
    const c=n%4,r=Math.floor(n/4)
    initial.push(new THREE.Vector3(-1.47+c*.98,.02,-1.3+r*.88))
    awarded.push(new THREE.Vector3(-7.08+c*.91,.02,.22+r*.88))
    for(const z of [-.27,0,.27])box(unit,.84,.08,.12,0,.08,z,0x9a7b51)
    box(unit,.84,.08,.78,0,.17,0,0xc0a47a)
    box(unit,.74,.05,.72,0,.235,0,0x8c7150)
    box(unit,.70,.71,.69,0,.615,0,0xc5a378,.88,.01)
    box(unit,.055,.012,.70,0,.977,0,0x94774d)
    box(unit,.055,.71,.012,0,.615,.351,0x94774d)
    box(unit,.25,.16,.013,.15,.69,.351,0xf1e9d7)
    unit.position.copy(initial[n])
  }
  // Deliberately illustrative manual workstations: removed rather than automated.
  const handoffs:THREE.Group[]=[]
  for(let i=0;i<3;i++){
    const g=new THREE.Group();g.position.set(-2.6+i*2.6,0,-2.8);scene.add(g);handoffs.push(g)
    for(const x of [-.40,.40])for(const z of [-.29,.29])box(g,.06,.71,.06,x,.36,z,0x6c746e,.45,.3)
    box(g,.98,.09,.76,0,.75,0,0xb6ad9f)
    box(g,.50,.04,.32,0,.82,-.05,0xf5f3ec)
    box(g,.11,.22,.07,0,.93,-.12,0x676c67)
    box(g,.52,.34,.07,0,1.12,-.15,0x424946)
    box(g,.44,.26,.015,0,1.12,-.10,0xc6d4cd)
  }
  const label=(title:string,sub:string,x:number,y:number,z:number,accent=ink)=>{
    const canvas=document.createElement("canvas");canvas.width=640;canvas.height=144
    const ctx=canvas.getContext("2d")!
    ctx.fillStyle="#fffefa";ctx.fillRect(0,0,640,144);ctx.strokeStyle="#272727";ctx.lineWidth=2;ctx.strokeRect(1,1,638,142)
    ctx.fillStyle="#"+accent.toString(16).padStart(6,"0");ctx.fillRect(0,0,8,144);ctx.font="600 38px monospace";ctx.fillText(title,25,54);ctx.fillStyle="#474747";ctx.font="27px monospace";ctx.fillText(sub,25,105)
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace
    const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthTest:false,transparent:false,toneMapped:false}));sprite.position.set(x,y,z);sprite.scale.set(3.6,.81,1);scene.add(sprite);return sprite
  }
  const stock=label("SHARED STOCK","8 ON HAND",0,3.15,-.9)
  const stockEmpty=label("SHARED STOCK","0 AVAILABLE",0,3.15,-.9)
  const aWait=label("ORDER A","REQUEST: 8",-5.7,2.88,1.0,rose)
  const aDone=label("ORDER A","ALLOCATED: 8",-5.7,2.88,1.0,rose)
  const bWait=label("ORDER B","REQUEST: 8",5.7,2.88,1.0)
  const bBlocked=label("ORDER B","ALLOCATED: 0",5.7,2.88,1.0)
  const pending=label("RECOMMENDATION","HUMAN REVIEW REQUIRED",5.7,2.03,-2.2,rose)
  const done=label("REQUEST APPROVED","SIMULATION ONLY",5.7,2.03,-2.2,rose)
  // The recommendation is an outline, not a pallet of invented stock.
  const outline=new THREE.Group();scene.add(outline)
  const corners=[[-1.5,-1],[1.5,-1],[1.5,1],[-1.5,1],[-1.5,-1]].map(([x,z])=>new THREE.Vector3(x+5.7,.10,z-2.2))
  const outLine=line(corners,rose);outline.add(outLine)
  const placard=box(scene,1.35,.95,.18,0,.52,-2.6,0xebe9e1)
  const checkbar=box(scene,1.02,.13,.20,0,.96,-2.6,rose)
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)")
  let frame=0,disposed=false
  function render(){if(!disposed)renderer.render(scene,camera)}
  const observer=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();if(width<2||height<2)return;const aspect=width/height,view=Math.max(11.7,19.5/aspect);camera.left=-view*aspect/2;camera.right=view*aspect/2;camera.top=view/2;camera.bottom=-view/2;camera.updateProjectionMatrix();renderer.setSize(width,height,false);render()})
  observer.observe(host)
  function update(step:number,approved:boolean,immediate=false){
    window.cancelAnimationFrame(frame)
    const allocated=step>=2
    stock.visible=!allocated;stockEmpty.visible=allocated
    aWait.visible=!allocated;aDone.visible=allocated;bWait.visible=!allocated;bBlocked.visible=allocated
    placard.visible=step>=3;checkbar.visible=step>=3
    outline.visible=step===4;pending.visible=step===4&&!approved;done.visible=step===4&&approved
    renderer.domElement.dataset.step=String(step+1)
    renderer.domElement.dataset.approval=approved?"approved":"pending"
    const from=crates.map(c=>c.position.clone());const scaleFrom=handoffs.map(g=>g.scale.x)
    const to=allocated?awarded:initial;const scaleTo=step===0?1:0;const start=performance.now()
    const duration=immediate||reduced.matches?0:750
    function tick(now:number){
      const p=duration?Math.min(1,(now-start)/duration):1
      const eased=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2
      crates.forEach((c,i)=>{c.position.lerpVectors(from[i],to[i],eased);if(p<1&&from[i].distanceTo(to[i])>.1)c.position.y+=Math.sin(p*Math.PI)*.20})
      handoffs.forEach((g,i)=>{const val=scaleFrom[i]+(scaleTo-scaleFrom[i])*eased;g.scale.setScalar(Math.max(.001,val));g.visible=val>.015})
      const {width,height}=host.getBoundingClientRect();if(width>1&&height>1&&renderer.domElement.width<2)renderer.setSize(width,height,false)
      render(); if(p<1)frame=window.requestAnimationFrame(tick)
    }
    tick(start)
  }
  update(initialStep,initialApproved,true)
  return {update:(step,approved)=>update(step,approved),dispose(){
    disposed=true;window.cancelAnimationFrame(frame);observer.disconnect()
    const geometry=new Set<THREE.BufferGeometry>(),mats=new Set<THREE.Material>(),textures=new Set<THREE.Texture>()
    scene.traverse((obj)=>{if(obj instanceof THREE.Mesh||obj instanceof THREE.Line)geometry.add(obj.geometry);if(obj instanceof THREE.Mesh||obj instanceof THREE.Line||obj instanceof THREE.Sprite){const list=Array.isArray(obj.material)?obj.material:[obj.material];for(const m of list){mats.add(m);const map=(m as THREE.MeshStandardMaterial).map;if(map)textures.add(map)}}})
    geometry.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove()
  }}
}

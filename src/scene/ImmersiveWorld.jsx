import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function Environment() {
  const {gl,scene}=useThree();
  useEffect(()=>{
    const pmrem=new THREE.PMREMGenerator(gl);
    const environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;
    scene.environment=environment;
    return ()=>{scene.environment=null;environment.dispose();pmrem.dispose();};
  },[gl,scene]);
  return null;
}

function buildTerrain() {
  const geometry=new THREE.PlaneGeometry(100,180,120,220);
  const points=geometry.attributes.position;
  for(let i=0;i<points.count;i++){
    const x=points.getX(i),z=points.getY(i);
    const ridgeA=Math.sin(x*0.105+z*0.055)*0.92;
    const ridgeB=Math.cos(x*0.17-z*0.083)*0.4;
    const ridgeC=Math.sin(z*0.22+Math.cos(x*0.08)*2)*0.18;
    const valley=Math.exp(-Math.pow(x/11,2))*0.5;
    points.setZ(i,-2.4+ridgeA+ridgeB+ridgeC+valley);
  }
  geometry.rotateX(-Math.PI/2);
  geometry.computeVertexNormals();
  return geometry;
}

function Terrain() {
  const geometry=useMemo(buildTerrain,[]);
  const grid=useMemo(()=>new THREE.GridHelper(100,64,0x283b4e,0x152436),[]);
  useEffect(()=>()=>{geometry.dispose();grid.geometry.dispose();grid.material.dispose();},[geometry,grid]);
  return <group position={[0,0,-53]}><mesh geometry={geometry} receiveShadow><meshStandardMaterial color="#111923" roughness={0.94} metalness={0.08}/></mesh><primitive object={grid} position={[0,-1.35,0]}/></group>;
}

function DustField() {
  const points=useRef();
  const data=useMemo(()=>{
    const count=1700,positions=new Float32Array(count*3),colors=new Float32Array(count*3);
    for(let i=0;i<count;i++){
      const r=20+Math.random()*90,a=Math.random()*Math.PI*2;
      positions[i*3]=Math.cos(a)*r;positions[i*3+1]=(Math.random()-0.5)*28;positions[i*3+2]=16-Math.random()*145;
      const c=new THREE.Color(i%7===0?"#8bc8b4":"#90a5c8");
      colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b;
    }
    return {positions,colors};
  },[]);
  useFrame((state,delta)=>{
    if(points.current){
      points.current.rotation.y=THREE.MathUtils.damp(points.current.rotation.y,state.pointer.x*0.018,1.5,delta);
      points.current.rotation.x=THREE.MathUtils.damp(points.current.rotation.x,-state.pointer.y*0.012,1.5,delta);
    }
  });
  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[data.positions,3]}/><bufferAttribute attach="attributes-color" args={[data.colors,3]}/></bufferGeometry><pointsMaterial size={0.075} transparent opacity={0.54} vertexColors sizeAttenuation depthWrite={false}/></points>;
}

function Crystal({position,scale=1,color="#95b8d7",rotation=[0,0,0]}) {
  const mesh=useRef(),wire=useRef();
  useFrame((state,delta)=>{
    if(mesh.current){mesh.current.rotation.y+=delta*0.07;mesh.current.rotation.x=THREE.MathUtils.damp(mesh.current.rotation.x,rotation[0]+Math.sin(state.clock.elapsedTime*0.22+position[0])*0.035,1.3,delta);}
    if(wire.current)wire.current.rotation.y=mesh.current?mesh.current.rotation.y:0;
  });
  return <group position={position} scale={scale} rotation={rotation}>
    <mesh ref={mesh}><dodecahedronGeometry args={[1,1]}/><meshPhysicalMaterial color={color} metalness={0.16} roughness={0.19} transmission={0.38} thickness={1.2} ior={1.32} clearcoat={0.8} clearcoatRoughness={0.18}/></mesh>
    <mesh ref={wire}><dodecahedronGeometry args={[1.018,1]}/><meshBasicMaterial color={color} wireframe transparent opacity={0.15}/></mesh>
    <pointLight color={color} intensity={1.1} distance={5}/>
  </group>;
}

function MacroMonolith() {
  const group=useRef(),ringA=useRef(),ringB=useRef();
  useFrame((state,delta)=>{if(group.current)group.current.rotation.y+=delta*0.035;if(ringA.current)ringA.current.rotation.z+=delta*0.08;if(ringB.current)ringB.current.rotation.x-=delta*0.055;});
  return <group position={[0,2,-15]} ref={group}>
    <mesh><icosahedronGeometry args={[2.5,3]}/><meshPhysicalMaterial color="#9bb6d2" roughness={0.17} metalness={0.12} transmission={0.6} thickness={2.6} ior={1.38} clearcoat={0.95}/></mesh>
    <mesh ref={ringA} rotation={[0.6,0.1,0.2]}><torusGeometry args={[3.5,0.018,8,180]}/><meshBasicMaterial color="#8db5d2" transparent opacity={0.74}/></mesh>
    <mesh ref={ringB} rotation={[1.2,0.2,0.8]}><torusGeometry args={[4.1,0.012,8,180]}/><meshBasicMaterial color="#8ac9b4" transparent opacity={0.52}/></mesh>
    {Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return <mesh key={i} position={[Math.cos(a)*4.7,Math.sin(a*2)*0.55,Math.sin(a)*4.7]} rotation={[a*0.3,a,a*0.15]}><boxGeometry args={[0.22,0.9+(i%3)*0.25,0.22]}/><meshStandardMaterial color={i%4===0?"#83bda9":"#738ba9"} emissive={i%4===0?"#1c4c43":"#182b47"} emissiveIntensity={0.55} roughness={0.4} metalness={0.35}/></mesh>;})}
    <pointLight color="#779ac8" intensity={8} distance={16}/>
  </group>;
}

function StrengthLattice() {
  const group=useRef();
  const geometry=useMemo(()=>{
    const positions=[],nodes=[],rows=7,cols=11;
    for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){
      const px=(x-(cols-1)/2)*0.92,py=Math.sin(x*0.62+z*0.37)*0.65+Math.cos(z*0.7)*0.2,pz=(z-(rows-1)/2)*1.12;
      nodes.push([px,py,pz]);
      if(x<cols-1)positions.push(px,py,pz,px+0.92,Math.sin((x+1)*0.62+z*0.37)*0.65+Math.cos(z*0.7)*0.2,pz);
      if(z<rows-1)positions.push(px,py,pz,px,Math.sin(x*0.62+(z+1)*0.37)*0.65+Math.cos((z+1)*0.7)*0.2,pz+1.12);
    }
    const line=new THREE.BufferGeometry();line.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));return {line,nodes};
  },[]);
  useFrame((state,delta)=>{if(group.current){group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,Math.sin(state.clock.elapsedTime*0.18)*0.13,1,delta);group.current.rotation.x=Math.sin(state.clock.elapsedTime*0.24)*0.035;}});
  useEffect(()=>()=>geometry.line.dispose(),[geometry]);
  return <group ref={group} position={[0,2.1,-42]}>
    <lineSegments geometry={geometry.line}><lineBasicMaterial color="#7796b9" transparent opacity={0.36}/></lineSegments>
    {geometry.nodes.map((node,index)=><mesh key={index} position={node}><icosahedronGeometry args={[0.065+(index%6)*0.008,1]}/><meshStandardMaterial color={index%5===0?"#8ac9b4":"#9db5d9"} emissive={index%5===0?"#2b7561":"#2a4774"} emissiveIntensity={0.85} roughness={0.28} metalness={0.2}/></mesh>)}
    <pointLight color="#4d829b" intensity={7} distance={20}/>
  </group>;
}

function PositioningVault() {
  return <group position={[0,1.8,-67]}>
    <mesh position={[0,-1.3,0]}><cylinderGeometry args={[4.5,5,0.22,80]}/><meshStandardMaterial color="#152131" metalness={0.48} roughness={0.36}/></mesh>
    <mesh position={[0,-1.16,0]}><torusGeometry args={[3.7,0.025,8,120]}/><meshBasicMaterial color="#87c5b1" transparent opacity={0.8}/></mesh>
    <Crystal position={[-2.3,0.35,0.6]} scale={0.82} color="#8cb2d7" rotation={[0.2,0.2,0.12]}/>
    <Crystal position={[0,1.3,-0.5]} scale={1.36} color="#abc2db" rotation={[0.05,0.5,0.04]}/>
    <Crystal position={[2.3,0.25,0.65]} scale={0.72} color="#7bb8a8" rotation={[0.3,-0.2,0.1]}/>
    <Crystal position={[0.2,-0.15,2.35]} scale={0.55} color="#859cc5" rotation={[0.1,0.3,0.2]}/>
    <pointLight position={[0,4,1]} color="#8ac9b4" intensity={9} distance={13}/>
  </group>;
}

function EngineConstellation() {
  const group=useRef();
  const nodes=useMemo(()=>Array.from({length:15},(_,i)=>{const a=i/15*Math.PI*2,r=4.4+Math.sin(i*2.3)*0.4;return [Math.cos(a)*r,Math.sin(a*2)*0.95,Math.sin(a)*r];}),[]);
  const lineGeometry=useMemo(()=>{
    const positions=[];
    nodes.forEach((p,i)=>{positions.push(0,0,0,p[0],p[1],p[2]);const next=nodes[(i+1)%nodes.length];positions.push(p[0],p[1],p[2],next[0],next[1],next[2]);});
    const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));return g;
  },[nodes]);
  useFrame((state,delta)=>{if(group.current)group.current.rotation.y+=delta*0.035;});
  useEffect(()=>()=>lineGeometry.dispose(),[lineGeometry]);
  return <group ref={group} position={[0,2.15,-90]}>
    <lineSegments geometry={lineGeometry}><lineBasicMaterial color="#86a4c5" transparent opacity={0.34}/></lineSegments>
    <mesh><icosahedronGeometry args={[0.95,2]}/><meshPhysicalMaterial color="#a2c4d8" transmission={0.5} thickness={1.8} roughness={0.2} metalness={0.12}/></mesh>
    {nodes.map((p,i)=><group key={i} position={p}><mesh><octahedronGeometry args={[0.34+(i%4)*0.035,0]}/><meshStandardMaterial color={i%3===0?"#8ac9b4":"#9aadd1"} emissive={i%3===0?"#1c634e":"#2c3f73"} emissiveIntensity={0.72} roughness={0.28} metalness={0.22}/></mesh><pointLight color={i%3===0?"#79c1a9":"#819bcf"} intensity={0.28} distance={2.1}/></group>)}
    <pointLight color="#779ac8" intensity={8} distance={18}/>
  </group>;
}

function makeMonogramData(count) {
  const start=new Float32Array(count*3),target=new Float32Array(count*3);
  for(let i=0;i<count;i++){
    const a=Math.random()*Math.PI*2,radius=1.5+Math.random()*5.3;
    start[i*3]=Math.cos(a)*radius;start[i*3+1]=Math.sin(a)*radius;start[i*3+2]=(Math.random()-0.5)*7;
    if(i<count*0.86){const t=i/(count*0.86),angle=t*Math.PI*2,r=2.28+(Math.random()-0.5)*0.09;target[i*3]=Math.cos(angle)*r;target[i*3+1]=Math.sin(angle)*r;target[i*3+2]=(Math.random()-0.5)*0.18;}
    else{const t=(i-count*0.86)/(count*0.14);target[i*3]=0.75+t*1.9;target[i*3+1]=-1.55-t*1.65;target[i*3+2]=(Math.random()-0.5)*0.12;}
  }
  return {start,target};
}

const particleVertex=[
  "precision highp float;","attribute vec3 aTarget;","uniform float uTime;","uniform float uMorph;","varying float vGlow;",
  "void main(){","vec3 p=mix(position,aTarget,uMorph);",
  "p+=vec3(sin(uTime*0.25+p.y*2.0),cos(uTime*0.22+p.x*2.1),sin(uTime*0.2+p.z*2.0))*0.018;",
  "vec4 mv=modelViewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mv;",
  "gl_PointSize=clamp(2.2*(18.0/max(1.0,-mv.z)),1.0,4.0);",
  "vGlow=0.55+0.45*sin(uTime*0.7+p.x*2.0);","}"
].join("\n");
const particleFragment=[
  "precision mediump float;","varying float vGlow;","void main(){",
  "float d=length(gl_PointCoord-0.5);float a=smoothstep(0.5,0.08,d);",
  "vec3 color=mix(vec3(0.45,0.61,0.83),vec3(0.48,0.82,0.70),vGlow);",
  "gl_FragColor=vec4(color,a*0.76);","}"
].join("\n");

function ParticleMonogram({progress}) {
  const material=useRef();
  const data=useMemo(()=>makeMonogramData(4200),[]);
  useFrame(state=>{
    if(material.current){material.current.uniforms.uTime.value=state.clock.elapsedTime;material.current.uniforms.uMorph.value=THREE.MathUtils.smoothstep(progress.current,0.76,0.965);}
  });
  return <group position={[0,2.25,-111]}><points frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[data.start,3]}/><bufferAttribute attach="attributes-aTarget" args={[data.target,3]}/></bufferGeometry><shaderMaterial ref={material} vertexShader={particleVertex} fragmentShader={particleFragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} uniforms={{uTime:{value:0},uMorph:{value:0}}}/></points><pointLight color="#8ac9b4" intensity={4} distance={12}/></group>;
}

function CameraJourney({progress}) {
  const {camera}=useThree();
  const cameraPath=useMemo(()=>new THREE.CatmullRomCurve3([
    new THREE.Vector3(0,3.4,15),new THREE.Vector3(3.1,3,-6),new THREE.Vector3(-3,2.9,-27),
    new THREE.Vector3(2.7,3.2,-49),new THREE.Vector3(-0.6,2.5,-72),new THREE.Vector3(0,3.1,-96)
  ],false,"catmullrom",0.45),[]);
  const lookPath=useMemo(()=>new THREE.CatmullRomCurve3([
    new THREE.Vector3(0,1.8,-3),new THREE.Vector3(0,2,-19),new THREE.Vector3(0,2,-43),
    new THREE.Vector3(0,2,-67),new THREE.Vector3(0,2,-89),new THREE.Vector3(0,2.1,-111)
  ],false,"catmullrom",0.45),[]);
  const desired=useRef(new THREE.Vector3()),target=useRef(new THREE.Vector3());
  useFrame((state,delta)=>{
    const p=THREE.MathUtils.clamp(progress.current,0,1);
    cameraPath.getPointAt(p,desired.current);lookPath.getPointAt(p,target.current);
    const smooth=1-Math.pow(0.001,Math.min(delta,0.05));
    camera.position.lerp(desired.current,smooth);
    camera.lookAt(target.current);
  });
  return null;
}

function WorldContents({progress}) {
  return <>
    <color attach="background" args={["#080b12"]}/>
    <fog attach="fog" args={["#080b12",19,118]}/>
    <Environment/>
    <ambientLight intensity={0.42}/>
    <hemisphereLight args={["#c7d7e9","#101722",0.65]}/>
    <directionalLight position={[9,14,8]} intensity={2.7} color="#d5e5fa"/>
    <pointLight position={[-12,5,-20]} intensity={16} color="#405f9d" distance={36}/>
    <pointLight position={[10,4,-64]} intensity={13} color="#347c73" distance={28}/>
    <Terrain/><DustField/><MacroMonolith/><StrengthLattice/><PositioningVault/><EngineConstellation/><ParticleMonogram progress={progress}/><CameraJourney progress={progress}/>
  </>;
}

export default function ImmersiveWorld({scrollState}) {
  return <Canvas className="world-canvas" camera={{position:[0,3.4,15],fov:43,near:0.1,far:180}} dpr={[0.65,1.35]} gl={{alpha:false,antialias:false,powerPreference:"high-performance"}} onCreated={({gl})=>{gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;gl.outputColorSpace=THREE.SRGBColorSpace;}} fallback={<div className="webgl-fallback">This experience needs WebGL. Open QuantCore's standard platform instead.</div>}><WorldContents progress={scrollState}/></Canvas>;
}
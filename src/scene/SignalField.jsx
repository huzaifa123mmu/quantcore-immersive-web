import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createBars() {
  const bars = [];
  const columns = 34;
  const rows = 22;
  for (let x = 0; x < columns; x++) {
    for (let z = 0; z < rows; z++) {
      const nx = x / columns;
      const nz = z / rows;
      const ridge = Math.sin(nx * 8.5 + 0.4) * 0.48 + Math.cos(nz * 7.2) * 0.36;
      const wave = Math.sin((nx + nz) * 15.5) * 0.23 + Math.cos(nx * 17 - nz * 9) * 0.14;
      const envelope = Math.sin(Math.PI * nx) * (0.55 + Math.sin(Math.PI * nz) * 0.45);
      const height = Math.max(0.08, 0.18 + (ridge + wave + 0.78) * envelope * 1.12);
      const hue = 0.54 + nx * 0.18 + Math.max(0, ridge) * 0.035;
      bars.push({
        x: (x - columns / 2) * 0.145,
        z: (z - rows / 2) * 0.145,
        height,
        phase: x * 0.37 + z * 0.21,
        color: new THREE.Color().setHSL(hue, 0.48, 0.48 + Math.max(0, ridge) * 0.1)
      });
    }
  }
  return bars;
}

function Terrain() {
  const mesh = useRef();
  const rig = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const bars = useMemo(createBars, []);

  useEffect(() => {
    if (!mesh.current) return;
    bars.forEach((bar, index) => mesh.current.setColorAt(index, bar.color));
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  }, [bars]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, state.pointer.x * 0.11, 2, delta);
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -0.12 + state.pointer.y * 0.055, 2, delta);
    }
    if (!mesh.current) return;
    bars.forEach((bar, index) => {
      const pulse = 0.91 + Math.sin(t * 0.68 + bar.phase) * 0.1 + Math.cos(t * 0.37 + bar.phase * 0.47) * 0.045;
      const h = Math.max(0.055, bar.height * pulse);
      dummy.position.set(bar.x, -1.2 + h / 2, bar.z);
      dummy.scale.set(0.052, h, 0.052);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={rig} rotation={[-0.28, 0.08, -0.12]} position={[0.25, -0.35, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, bars.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.42} metalness={0.12} vertexColors />
      </instancedMesh>
      <gridHelper args={[8.5, 38, "#28445A", "#17283A"]} position={[0, -1.205, 0]} />
    </group>
  );
}

function Core() {
  const core = useRef();
  const ringA = useRef();
  const ringB = useRef();
  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.13;
      core.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.23) * 0.08;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.055;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.04;
  });
  return (
    <group position={[0.05, 0.45, 0]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.56, 2]} />
        <meshPhysicalMaterial color="#A8D7CE" roughness={0.2} metalness={0.16} transmission={0.58} thickness={1.4} transparent opacity={0.92} />
      </mesh>
      <mesh ref={ringA} rotation={[0.7, 0.2, 0.3]}>
        <torusGeometry args={[0.88, 0.012, 8, 120]} />
        <meshBasicMaterial color="#8DA8D9" transparent opacity={0.7} />
      </mesh>
      <mesh ref={ringB} rotation={[1.1, 0.1, 1.1]}>
        <torusGeometry args={[1.13, 0.007, 8, 120]} />
        <meshBasicMaterial color="#65B8A2" transparent opacity={0.42} />
      </mesh>
      <pointLight color="#77B8B1" intensity={5.2} distance={5.5} />
    </group>
  );
}

function SignalLine() {
  const line = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 90; i++) {
      const t = i / 89;
      pts.push(new THREE.Vector3(-3.2 + t * 6.4, -0.25 + Math.sin(t * 12.4) * 0.32 + Math.cos(t * 23) * 0.1, 0.3 - t * 0.9));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(180));
    const material = new THREE.LineBasicMaterial({ color: "#9AD9C6", transparent: true, opacity: 0.72 });
    return new THREE.Line(geometry, material);
  }, []);
  useEffect(() => () => { line.geometry.dispose(); line.material.dispose(); }, [line]);
  return <primitive object={line} />;
}

export default function SignalField() {
  return (
    <Canvas
      camera={{ position: [0, 3.5, 8.7], fov: 44 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.outputColorSpace = THREE.SRGBColorSpace; }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#DDE9FF" />
      <pointLight position={[-5, 1, -2]} intensity={2.6} color="#466FC4" distance={10} />
      <pointLight position={[4, 2, 3]} intensity={1.8} color="#40A68E" distance={9} />
      <Terrain />
      <Core />
      <SignalLine />
    </Canvas>
  );
}
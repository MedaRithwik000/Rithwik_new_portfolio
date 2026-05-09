/**
 * Scene3D — Ultra-Premium Persistent 3D Canvas
 * 
 * Features:
 * - Dense multi-layer particle system with depth
 * - Floating wireframe geometries with emissive glow
 * - Central morphing torus knot that fades with scroll
 * - Dynamic volumetric lighting that shifts color with scroll
 * - Custom grid floor with proper Three.js-compatible colors
 * - Energy ring pulses
 * - Post-processing: Bloom + ChromaticAberration + Vignette
 * - Mouse-reactive parallax on all elements
 * - Scroll-reactive camera position and scene density
 */
import { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

/* =====================================================
   UTILITY — get scroll progress (0..1)
   ===================================================== */
function getScrollProgress() {
  const y = window.scrollY || 0;
  const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
  return y / max;
}

/* =====================================================
   PARTICLE LAYERS — Multi-depth particle system
   3 layers at different distances for parallax depth
   ===================================================== */
function ParticleLayer({ count, radius, baseSize, color, speed, depthFactor }) {
  const ref = useRef();
  const { positions, basePos } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const bp = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius[0] + Math.random() * (radius[1] - radius[0]);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      bp[i * 3] = x; bp[i * 3 + 1] = y; bp[i * 3 + 2] = z;
    }
    return { positions: pos, basePos: bp };
  }, [count, radius]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const progress = getScrollProgress();
    const mx = state.pointer.x * 0.5;
    const my = state.pointer.y * 0.3;

    // Slow rotation + scroll + mouse parallax
    ref.current.rotation.y = t * speed * 0.3 + progress * Math.PI * 0.8 + mx * depthFactor * 0.15;
    ref.current.rotation.x = Math.sin(t * speed * 0.2) * 0.15 + my * depthFactor * 0.1;

    // Subtle breathing on positions
    const posAttr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const bx = basePos[i * 3];
      const by = basePos[i * 3 + 1];
      const bz = basePos[i * 3 + 2];
      posAttr.setXYZ(
        i,
        bx + Math.sin(t * 0.4 + i * 0.005) * 0.15,
        by + Math.cos(t * 0.3 + i * 0.008) * 0.12,
        bz + Math.sin(t * 0.2 + i * 0.003) * 0.1
      );
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={baseSize}
        color={color}
        transparent
        opacity={0.65}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* =====================================================
   ENERGY RING — Pulsating ring that breathes with time
   ===================================================== */
function EnergyRing({ radius, color, speed, yPos }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const scale = 1 + Math.sin(t * speed) * 0.15;
    ref.current.scale.set(scale, scale, scale);
    ref.current.rotation.z = t * speed * 0.2;
    ref.current.material.opacity = 0.08 + Math.sin(t * speed * 1.5) * 0.04;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]} position={[0, yPos, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.1} side={THREE.DoubleSide} />
    </mesh>
  );
}

/* =====================================================
   FLOATING SHAPES — Wireframe geometries with glow
   ===================================================== */
function FloatingShape({ position, geometry, color, speed, size }) {
  const ref = useRef();
  const matRef = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * speed * 0.4;
    ref.current.rotation.y = t * speed * 0.6;
    ref.current.rotation.z = t * speed * 0.2;
    ref.current.position.y = position[1] + Math.sin(t * speed * 0.8) * 0.6;
    ref.current.position.x = position[0] + Math.cos(t * speed * 0.3) * 0.3;
    // Pulse emissive
    if (matRef.current) {
      matRef.current.emissiveIntensity = 0.2 + Math.sin(t * speed * 2) * 0.1;
    }
  });

  const GeometryEl = () => {
    switch (geometry) {
      case 'icosahedron': return <icosahedronGeometry args={[size, 1]} />;
      case 'octahedron': return <octahedronGeometry args={[size, 0]} />;
      case 'dodecahedron': return <dodecahedronGeometry args={[size, 0]} />;
      case 'torus': return <torusGeometry args={[size, size * 0.3, 16, 32]} />;
      default: return <icosahedronGeometry args={[size, 1]} />;
    }
  };

  return (
    <Float speed={speed * 2} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={ref} position={position}>
        <GeometryEl />
        <meshStandardMaterial
          ref={matRef}
          color={color}
          wireframe
          transparent
          opacity={0.18}
          emissive={color}
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}

/* =====================================================
   CENTRAL OBJECT — Morphing torus knot with scroll fade
   ===================================================== */
function CentralObject() {
  const meshRef = useRef();
  const matRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const progress = getScrollProgress();
    const mx = state.pointer.x;
    const my = state.pointer.y;

    meshRef.current.rotation.x = t * 0.06 + progress * 3 + my * 0.15;
    meshRef.current.rotation.y = t * 0.1 + mx * 0.2;

    const breathe = 1 + Math.sin(t * 0.35) * 0.06;
    meshRef.current.scale.setScalar(breathe);

    // Fade as user scrolls
    if (matRef.current) {
      matRef.current.opacity = Math.max(0.02, 0.2 - progress * 0.4);
      matRef.current.emissiveIntensity = Math.max(0.05, 0.3 - progress * 0.5);
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[2.2, 0.55, 256, 40]} />
      <meshStandardMaterial
        ref={matRef}
        color="#8b5cf6"
        wireframe
        transparent
        opacity={0.2}
        emissive="#8b5cf6"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

/* =====================================================
   GRID FLOOR — Cyberpunk perspective grid
   ===================================================== */
function CyberpunkGrid() {
  const ref = useRef();
  const linesRef = useRef();

  const gridGeometry = useMemo(() => {
    const pts = [];
    const gridSize = 40;
    const divisions = 40;
    const step = gridSize / divisions;
    const half = gridSize / 2;
    // Lines along X
    for (let i = 0; i <= divisions; i++) {
      const z = -half + i * step;
      pts.push(new THREE.Vector3(-half, 0, z));
      pts.push(new THREE.Vector3(half, 0, z));
    }
    // Lines along Z
    for (let i = 0; i <= divisions; i++) {
      const x = -half + i * step;
      pts.push(new THREE.Vector3(x, 0, -half));
      pts.push(new THREE.Vector3(x, 0, half));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    return geo;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.z = (t * 0.3) % 1;
  });

  return (
    <group ref={ref} position={[0, -5.5, 0]}>
      <lineSegments geometry={gridGeometry}>
        <lineBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

/* =====================================================
   DUST PARTICLES — Tiny floating specks for atmosphere
   ===================================================== */
function DustParticles() {
  const ref = useRef();
  const count = 300;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.005;
    // Slow upward drift
    const posAttr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = posAttr.getY(i);
      y += 0.003;
      if (y > 10) y = -10;
      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#ffffff"
        transparent
        opacity={0.2}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* =====================================================
   DYNAMIC LIGHTS — Color-shifting with scroll
   ===================================================== */
function DynamicLights() {
  const l1 = useRef();
  const l2 = useRef();
  const l3 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const progress = getScrollProgress();

    if (l1.current) {
      l1.current.position.set(Math.sin(t * 0.25) * 10, 5 + Math.cos(t * 0.3) * 3, Math.cos(t * 0.25) * 8);
      l1.current.intensity = 1.2 + Math.sin(t * 0.5) * 0.3;
      // Shift from violet to cyan as user scrolls
      l1.current.color.setHSL(0.75 - progress * 0.2, 0.8, 0.5);
    }
    if (l2.current) {
      l2.current.position.set(Math.cos(t * 0.2) * 12, -3 + Math.sin(t * 0.4) * 4, Math.sin(t * 0.3) * 6);
      l2.current.intensity = 0.6 + Math.sin(t * 0.7) * 0.2;
    }
    if (l3.current) {
      l3.current.position.set(-5, Math.sin(t * 0.5) * 6, Math.cos(t * 0.4) * 8);
      l3.current.intensity = 0.4 + Math.cos(t * 0.6) * 0.15;
    }
  });

  return (
    <>
      <ambientLight intensity={0.06} color="#0c0b2b" />
      <pointLight ref={l1} color="#8b5cf6" intensity={1.2} distance={30} decay={2} />
      <pointLight ref={l2} color="#22d3ee" intensity={0.6} distance={25} decay={2} />
      <pointLight ref={l3} color="#ec4899" intensity={0.4} distance={22} decay={2} />
    </>
  );
}

/* =====================================================
   CAMERA RIG — Subtle scroll-based camera movement
   ===================================================== */
function CameraRig() {
  useFrame((state) => {
    const progress = getScrollProgress();
    const mx = state.pointer.x * 0.3;
    const my = state.pointer.y * 0.2;

    // Camera gently pulls back and tilts as user scrolls
    const targetX = mx;
    const targetY = my + progress * 1.5;
    const targetZ = 8 + progress * 4;

    state.camera.position.x += (targetX - state.camera.position.x) * 0.02;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.02;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.02;
    state.camera.lookAt(0, progress * 0.5, 0);
  });

  return null;
}

/* =====================================================
   SCENE COMPOSITION
   ===================================================== */
function SceneContent() {
  return (
    <>
      <fog attach="fog" args={['#030014', 6, 40]} />
      <DynamicLights />
      <CameraRig />

      {/* Central object */}
      <CentralObject />

      {/* 3 particle layers at different depths for parallax */}
      <ParticleLayer count={800} radius={[3, 8]} baseSize={0.05} color="#8b5cf6" speed={0.3} depthFactor={1} />
      <ParticleLayer count={600} radius={[8, 15]} baseSize={0.04} color="#22d3ee" speed={0.2} depthFactor={0.6} />
      <ParticleLayer count={400} radius={[15, 25]} baseSize={0.035} color="#ec4899" speed={0.15} depthFactor={0.3} />

      {/* Atmospheric dust */}
      <DustParticles />

      {/* Star field */}
      <Stars radius={35} depth={50} count={800} factor={2.5} saturation={0.6} fade speed={0.4} />

      {/* Energy rings */}
      <EnergyRing radius={4} color="#8b5cf6" speed={0.5} yPos={0} />
      <EnergyRing radius={6} color="#22d3ee" speed={0.3} yPos={-1} />
      <EnergyRing radius={8} color="#ec4899" speed={0.2} yPos={-2} />

      {/* Grid floor */}
      <CyberpunkGrid />

      {/* Floating shapes scattered */}
      <FloatingShape position={[-6, 3.5, -6]} geometry="icosahedron" color="#22d3ee" speed={0.35} size={0.55} />
      <FloatingShape position={[7, -2.5, -8]} geometry="octahedron" color="#ec4899" speed={0.28} size={0.45} />
      <FloatingShape position={[-4, -4, -5]} geometry="dodecahedron" color="#8b5cf6" speed={0.4} size={0.35} />
      <FloatingShape position={[5.5, 5, -10]} geometry="torus" color="#4ade80" speed={0.22} size={0.4} />
      <FloatingShape position={[-8, 1.5, -12]} geometry="icosahedron" color="#a855f7" speed={0.3} size={0.3} />
      <FloatingShape position={[3, -5.5, -7]} geometry="octahedron" color="#22d3ee" speed={0.25} size={0.28} />
      <FloatingShape position={[-2, 6, -14]} geometry="dodecahedron" color="#ec4899" speed={0.2} size={0.42} />
      <FloatingShape position={[9, 1, -11]} geometry="torus" color="#8b5cf6" speed={0.32} size={0.33} />

      {/* Post-processing */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.95}
          intensity={1.5}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0003, 0.0003]}
        />
        <Vignette eskil={false} offset={0.12} darkness={0.7} />
      </EffectComposer>
    </>
  );
}

/* =====================================================
   EXPORTED CANVAS
   ===================================================== */
export default function Scene3D() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 0,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        style={{ background: 'transparent' }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}

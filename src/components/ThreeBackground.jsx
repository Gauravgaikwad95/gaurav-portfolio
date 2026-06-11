import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Torus, Octahedron, Box } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({ position, rotation, color, shape = 'octahedron', speed = 1, size = 1 }) {
  const ref = useRef();
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.y = position[1] + Math.sin(t * 0.5) * 0.4;
    ref.current.rotation.x += 0.003 * speed;
    ref.current.rotation.y += 0.005 * speed;
    ref.current.rotation.z += 0.002 * speed;
  });

  const material = (
    <meshStandardMaterial
      color={color}
      wireframe
      transparent
      opacity={0.15}
    />
  );

  return (
    <group ref={ref} position={position} rotation={rotation}>
      {shape === 'octahedron' && <Octahedron args={[size]}>{material}</Octahedron>}
      {shape === 'torus' && <Torus args={[size, size * 0.3, 8, 24]}>{material}</Torus>}
      {shape === 'box' && <Box args={[size, size, size]}>{material}</Box>}
      {shape === 'sphere' && (
        <Sphere args={[size, 12, 12]}>
          <meshStandardMaterial color={color} wireframe transparent opacity={0.1} />
        </Sphere>
      )}
    </group>
  );
}

function GlowOrb({ position, color }) {
  const ref = useRef();
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + offset;
    ref.current.position.y = position[1] + Math.sin(t * 0.3) * 0.8;
    ref.current.position.x = position[0] + Math.cos(t * 0.2) * 0.5;
    ref.current.material.distort = 0.3 + Math.sin(t * 0.5) * 0.1;
  });

  return (
    <Sphere ref={ref} args={[0.8, 32, 32]} position={position}>
      <MeshDistortMaterial
        color={color}
        transparent
        opacity={0.06}
        distort={0.3}
        speed={2}
        roughness={0}
        metalness={0.5}
      />
    </Sphere>
  );
}

function ParticleField() {
  const points = useRef();
  const count = 800;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.02;
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#00d4ff" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

export default function ThreeBackground() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none'
    }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} color="#00d4ff" intensity={0.8} />
        <pointLight position={[-5, -3, 3]} color="#8b5cf6" intensity={0.6} />

        <ParticleField />

        <GlowOrb position={[-4, 2, -3]} color="#00d4ff" />
        <GlowOrb position={[4, -2, -2]} color="#8b5cf6" />
        <GlowOrb position={[0, 3, -4]} color="#f472b6" />

        <FloatingShape position={[-5, 1, -2]} rotation={[0.3, 0.5, 0]} color="#00d4ff" shape="octahedron" speed={0.8} size={0.7} />
        <FloatingShape position={[5, -1, -3]} rotation={[0.1, 0.3, 0.5]} color="#8b5cf6" shape="torus" speed={0.6} size={0.8} />
        <FloatingShape position={[-3, -2, -1]} rotation={[0.5, 0.2, 0.1]} color="#f472b6" shape="box" speed={1.1} size={0.5} />
        <FloatingShape position={[3, 2.5, -2]} rotation={[0.2, 0.4, 0.3]} color="#00ff88" shape="octahedron" speed={0.9} size={0.6} />
        <FloatingShape position={[1, -3, -1]} rotation={[0.6, 0.1, 0.4]} color="#00d4ff" shape="sphere" speed={0.7} size={1.2} />
        <FloatingShape position={[-1, 3, -3]} rotation={[0.2, 0.8, 0.1]} color="#8b5cf6" shape="torus" speed={1.2} size={0.6} />
      </Canvas>
    </div>
  );
}

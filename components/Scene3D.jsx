import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text3D, Center, Float, MeshDistortMaterial, Sphere, Box, Torus } from '@react-three/drei';
import * as THREE from 'three';

// Esfera flotante animada
function AnimatedSphere({ position, color, scale = 1 }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} position={position} scale={scale} args={[1, 32, 32]}>
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.8}
          distort={0.3}
          speed={2}
          roughness={0.1}
        />
      </Sphere>
    </Float>
  );
}

// Cubo rotatorio
function RotatingBox({ position, color }) {
  const meshRef = useRef();
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Box ref={meshRef} position={position} args={[1, 1, 1]}>
      <meshStandardMaterial color={color} metalness={0.5} roughness={0.1} />
    </Box>
  );
}

// Toro flotante
function FloatingTorus({ position, color }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.02;
      meshRef.current.rotation.z += 0.01;
      meshRef.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 1.5) * 0.2;
    }
  });

  return (
    <Torus ref={meshRef} position={position} args={[1, 0.4, 16, 100]}>
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
    </Torus>
  );
}

// Partículas flotantes
function Particles() {
  const points = useRef();
  const particlesCount = 50;
  
  const positions = new Float32Array(particlesCount * 3);
  
  for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#64b5f6" transparent opacity={0.6} />
    </points>
  );
}

// Componente principal de la escena 3D
function Scene3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 75 }}>
        {/* Iluminación */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#64b5f6" />
        
        {/* Elementos 3D */}
        <AnimatedSphere position={[-3, 2, 0]} color="#ff6b6b" scale={0.8} />
        <AnimatedSphere position={[4, -1, -2]} color="#4ecdc4" scale={1.2} />
        <AnimatedSphere position={[0, 3, -3]} color="#45b7d1" scale={0.6} />
        
        <RotatingBox position={[3, 2, -1]} color="#9c88ff" />
        <RotatingBox position={[-2, -2, 1]} color="#feca57" />
        
        <FloatingTorus position={[-4, -1, -1]} color="#ff9ff3" />
        <FloatingTorus position={[2, -3, 0]} color="#54a0ff" />
        
        <Particles />
        
        {/* Controles suaves para interactividad */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}

export default Scene3D;
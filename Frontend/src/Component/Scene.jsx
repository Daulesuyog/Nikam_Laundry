import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

const box = (key, pos, size, color) => (
  <mesh key={key} position={pos}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} />
  </mesh>
);

// a pile of folded clothes: one flat box per piece, alternating colours
function Stack({ x, colors }) {
  return colors.map((c, i) => box(i, [x, 0.19 + i * 0.12, 0], [0.9, 0.11, 0.7], c));
}

function Iron() {
  const ref = useRef();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useFrame(({ clock }) => { if (!still) ref.current.position.x = Math.sin(clock.elapsedTime) * 0.8; });
  return (
    <>
      <group ref={ref} position={[0, 0.25, 0]}>
        {box('a', [0, 0, 0], [1.8, 0.2, 1], '#9aa5b5')}
        {box('b', [-0.1, 0.35, 0], [1.4, 0.5, 0.8], '#f2a900')}
        {box('c', [-0.1, 0.95, 0], [1.1, 0.18, 0.25], '#33404f')}
        {box('d', [-0.6, 0.72, 0], [0.15, 0.35, 0.25], '#33404f')}
        {box('e', [0.4, 0.72, 0], [0.15, 0.35, 0.25], '#33404f')}
      </group>
      <Stack x={-2.3} colors={['#ffffff', '#8fb3ff', '#ffffff', '#c9d6f2', '#ffffff']} />
      <Stack x={2.3} colors={['#2b3a67', '#6b5b45', '#2b3a67', '#4a4a4a', '#2b3a67']} />
      {box('t1', [0, -0.05, 0], [5.8, 0.35, 1.7], '#ffffff')}
      {box('t2', [0, -0.42, 0], [6, 0.35, 1.8], '#5b7bd5')}
    </>
  );
}

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas camera={{ position: [2.5, 2.5, 6.5], fov: 45 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 5, 2]} intensity={2} />
        <Iron />
      </Canvas>
    </div>
  );
}
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef, useState } from 'react';

function MovingCube() {
  const cubeRef = useRef();
  const [position, setPosition] = useState([0, 1, 0]);

  useFrame(() => {
    if (cubeRef.current) {
      cubeRef.current.position.set(...position);
    }
  });

  const handleKeyDown = (event) => {
    setPosition(([x, y, z]) => {
      switch (event.key) {
        case 'ArrowUp': return [x, y, z - 0.2];
        case 'ArrowDown': return [x, y, z + 0.2];
        case 'ArrowLeft': return [x - 0.2, y, z];
        case 'ArrowRight': return [x + 0.2, y, z];
        default: return [x, y, z];
      }
    });
  };

  return (
    <mesh ref={cubeRef} onPointerDown={() => window.addEventListener('keydown', handleKeyDown)}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="blue" />
    </mesh>
  );
}

export default function GameScene() {
  return (
    <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <MovingCube />
      <OrbitControls />
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>
    </Canvas>
  );
}

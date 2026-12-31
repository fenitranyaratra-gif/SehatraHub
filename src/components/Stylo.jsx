"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function Modele() {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = clock.elapsedTime;
    ref.current.rotation.y = t * 0.6;
    ref.current.position.y = Math.sin(t) * 0.15;
  });
  // [position Y, rayon haut, rayon bas, hauteur, couleur]
  const pieces = [
    [0, 0.35, 0.35, 3, "#14285a"],
    [1.65, 0.36, 0.36, 0.3, "#f5b700"],
    [1.95, 0.2, 0.3, 0.3, "#14285a"],
    [-1.8, 0.35, 0.08, 0.6, "#c9ced8"],
    [-2.18, 0.08, 0, 0.16, "#111827"],
  ];
  return (
    <group rotation={[0, 0, -0.6]}>
      <group ref={ref}>
        {pieces.map(([y, haut, bas, h, couleur]) => (
          <mesh key={y} position={[0, y, 0]}>
            <cylinderGeometry args={[haut, bas, h, 32]} />
            <meshStandardMaterial color={couleur} metalness={0.3} roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[0.42, 0.9, 0]}>
          <boxGeometry args={[0.1, 1.5, 0.18]} />
          <meshStandardMaterial color="#f5b700" />
        </mesh>
      </group>
    </group>
  );
}

export default function Stylo() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <Modele />
    </Canvas>
  );
}

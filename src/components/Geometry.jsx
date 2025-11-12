import React, { useRef } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Geometry = ({ position, rotation }) => {
  const meshRef = useRef();
  const pos = useRef([...position]); // current position
  const texture = useLoader(THREE.TextureLoader, "textures/matcap/texture.png");

  const velocity = useRef([
    (Math.random() - 0.5) * 0.02,
    (Math.random() - 0.5) * 0.02,
    (Math.random() - 0.5) * 0.02,
  ]);

  useFrame(() => {
    for (let i = 0; i < 3; i++) {
      pos.current[i] += velocity.current[i];
    }

    //radius
    const r = 50;

    const dist = Math.sqrt(
      pos.current[0] ** 2 + pos.current[1] ** 2 + pos.current[2] ** 2
    );
    if (dist > r) {
      for (let i = 0; i < 3; i++) velocity.current[i] *= -1;
    }

    meshRef.current.position.set(...pos.current);
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <octahedronGeometry args={[0.2, 0]} />
      <meshMatcapMaterial matcap={texture} />
    </mesh>
  );
};

export default Geometry;

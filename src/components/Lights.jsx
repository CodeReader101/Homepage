import React from "react";
import { useRef } from "react";
import { DirectionalLight } from "three";
import { useFrame } from "@react-three/fiber";
import { useLevaControls } from "@/utils/useLevaControls";

const Lights = () => {
  const light1 = useRef();
  const light2 = useRef();
  const groupRef = useRef();

  const { color1, intensity1, color2, intensity2 } = useLevaControls();

  useFrame(() => {
    groupRef.current.rotation.x += 0.008;
    groupRef.current.rotation.z += 0.009;
  });

  return (
    <group ref={groupRef}>
      <directionalLight
        ref={light1}
        intensity={intensity1}
        color={color1}
        // color={"white"}
        position={[-1, -1, 0]}
      />
      <directionalLight
        ref={light2}
        intensity={intensity2}
        color={color2}
        position={[1, 1, 0]}
      />
    </group>
  );
};

export default Lights;

import React from "react";
import { useFrame } from "@react-three/fiber";
import useStore from "../utils/useStore";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";

const CameraMotion = () => {
  const { scrollProgress } = useStore();
  const { camera } = useThree();

  useFrame(() => {
    const targetZ = 900 * (1 - scrollProgress);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.1);
  });

  return null;
};

export default CameraMotion;

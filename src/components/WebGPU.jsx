"use client";
import { Canvas, extend, useThree } from "@react-three/fiber";
import * as THREE from "three/webgpu";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { Leva } from "leva";
import { useMemo } from "react";
import { useLevaControls } from "@/utils/useLevaControls";

import Lights from "./Lights";
import Glow from "./Glow";
import CameraMotion from "./CameraMotion";

import BackgroundSphere from "./BackgroundSphere";
import ShapeSphere from "./ShapeSphere";

const WebGPU = () => {
  const ppRef = useRef();
  const outputNodeRef = useRef();

  const { count, size, metalness, roughness, velocity } = useLevaControls();

  const params = useMemo(
    () => ({
      count: count,
      size: size,
      materialParams: { metalness: metalness, roughness: roughness },
      maxVelocity: velocity,
      noiseCoordScale: 0.01,
      noiseIntensity: 0.0025,
      noiseTimeCoef: 0.375,
      attractionRadius1: 250,
      attractionRadius2: 350,
    }),
    [count, size, metalness, roughness, velocity]
  );

  return (
    <div id="canvasWrap">
      <Canvas
        id="canvas"
        camera={{ position: [0, 0, 50] }}
        gl={(props) => {
          extend(THREE);
          const renderer = new THREE.WebGPURenderer({
            ...props,
            antialias: true,
          });
          return renderer.init().then(() => renderer);
        }}
      >
        <Glow />
        <Lights />
        <BackgroundSphere params={params} />
        <OrbitControls />
        {/* <CameraMotion /> */}
        <Leva />
      </Canvas>
    </div>
  );
};

export default WebGPU;

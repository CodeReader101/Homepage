"use client";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Leva } from "leva";
import * as THREE from "three/webgpu";
import * as TSL from "three/tsl";

import Glow from "./Glow";
import ShapeSphere from "./ShapeSphere";
import Lights from "./Lights";
import CameraMotion from "./CameraMotion";

const WebGL = () => {
  return (
    <div id="canvasWrap">
      <Canvas id="canvas" camera={{ fov: 60, position: [0, 0, 900] }}>
        <ShapeSphere />
        <Lights />
        <Glow />
        <OrbitControls />
        <Leva hidden />
        <CameraMotion />
      </Canvas>
    </div>
  );
};

export default WebGL;

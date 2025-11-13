"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three/webgpu";

import { useEffect, useMemo, useRef } from "react";
import useStore from "@/utils/useStore.js";

import ParticlesCompute from "./ParticlesCompute.js";
import Particles from "./Particles.js";

const BackgroundSphere = ({ params }) => {
  const { gl, scene, camera } = useThree();
  const computeRef = useRef(null);
  const particlesRef = useRef(null);

  const { setLoadingEnded } = useStore();
  const loadingEnded = useStore((s) => s.loadingEnded);

  const timeRef = useRef({ delta: 0, elapsed: 0 });

  useEffect(() => {
    if (!(gl instanceof THREE.WebGPURenderer)) return;

    const compute = new ParticlesCompute(gl, params);

    const geometry = new THREE.OctahedronGeometry(1, 0);
    const particles = new Particles(gl, { ...params, geometry });

    scene.add(particles);

    computeRef.current = compute;
    particlesRef.current = particles;

    setTimeout(() => {
      setLoadingEnded(true);
    }, 4000);

    return () => {
      scene.remove(particles);
      particles.dispose();
      compute.dispose();
      particlesRef.current = null;
      computeRef.current = null;
    };
  }, [gl, scene, params]);

  useFrame(async (state, delta) => {
    const elapsedTime = state.clock.getElapsedTime();

    await computeRef.current.update(elapsedTime);
    // if (particlesRef.current) {
    //   const r = particlesRef.current.rotation;
    //   r.x = (r.x + 0.001) % (Math.PI * 2);
    //   r.y = (r.y + 0.005) % (Math.PI * 2);
    //   r.z = (r.z + 0.003) % (Math.PI * 2);
    // }
  });

  return null;
};

export default BackgroundSphere;

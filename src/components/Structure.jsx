"use client";
import React from "react";
import { useRef, useEffect, useMemo } from "react";
import { positionLocal, positionWorld } from "three/tsl";
// import { Material, Vector4 } from "three";
import {
  clamp,
  Fn,
  instancedArray,
  instanceIndex,
  length,
  smoothstep,
  uniform,
  vec3,
  attribute, //second
  Fn,
  normalLocal,
  rotate,
  uniform,
} from "three/tsl";
import { MeshStandardNodeMaterial, InstacedMesh } from "three/webgpu";
import { psrdnoise3Fn } from "@/utils/noise/psrdnoise3";

const rnd = Math.random();

const Structure = () => {
  const meshRef = useRef();
  const matRef = useRef();

  const count = 250000;
  const size = 1;
  const materialParams = { metalness: 0.75, roughness: 0.25 };
  const timeDelta = uniform(0.0);
  const timeNoise = uniform(0.0);
  const noiseCoordScale = uniform(0.01);
  const noiseIntensity = uniform(0.0025);
  const noiseTimeCoef = uniform(0.375);
  const attractionRadius1 = uniform(250);
  const attractionRadius2 = uniform(350);
  const maxVelocity = uniform(0.1);

  const material = useMemo(() => {
    const mat = new MeshStandardNodeMaterial();

    this.frustumCulled = false;
    this.initLights();

    this.compute = new ParticlesCompute(renderer, this.params);
    this.uniforms = {
      ...this.compute.uniforms,
      size: uniform(this.params.size),
    };

    mat.size = this.uniforms.size;
    mat.colorNode = this.compute.colorBuffer.toAttribute();

    const positionNode = this.compute.positionBuffer.toAttribute();
    const rotationNode = this.compute.rotationBuffer.toAttribute();

    mat.positionNode = Fn(() => {
      const position = rotate(attribute("position"), rotationNode);
      position
        .mulAssign(positionNode.w.mul(this.material.size))
        .addAssign(positionNode);

      normalLocal.assign(rotate(normalLocal, rotationNode));

      return position;
    })();
    return mat;
  }, []);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.material.colorNode = positionWorld;
    }
    console.log(meshRef.current.material.colorNode);
  }, [material]);

  return (
    <mesh ref={meshRef} material={material}>
      <boxGeometry />
      {/* <meshStandardNodeMaterial ref={matRef} /> */}
    </mesh>
  );
};

export default Structure;

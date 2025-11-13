import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Vector4 } from "three";
import { useLevaControls } from "@/utils/useLevaControls";
import useStore from "@/utils/useStore";

const ShapeSphere = () => {
  const { count, velocity, size, metalness, roughness } = useLevaControls();

  const meshRef = useRef();
  const matRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const attractionRadius1 = 250;

  const setLoadingEnded = useStore((s) => s.setLoadingEnded);

  // position
  const positions = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const radius = 300;

      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      const r = Math.cbrt(Math.random()) * radius;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      arr.push(new THREE.Vector3(x, y, z));
    }
    return arr;
  }, [count]);

  // const instancePosition = useMemo(() => {
  //   const data = new Float32Array(count * 4);
  //   const pos = new Vector4();

  //   for (let i = 0; i < count; i++) {
  //     pos.set(Math.random(), Math.random(), Math.random(), 0);
  //     pos
  //       .subScalar(0.5)
  //       .normalize()
  //       .multiplyScalar(Math.random() * attractionRadius1);
  //     pos.w = Math.random() * 0.9 + 0.1;
  //     pos.toArray(data, i * 4);
  //   }
  //   return data;
  // }, []);

  // useEffect(() => {
  //   const mesh = meshRef.current;
  //   if (!mesh) return;
  //   const attr = mesh.geometry.attributes.position;
  //   if (attr) attr.setUsage(THREE.DynamicDrawUsage);
  // }, []);

  // useEffect(() => {
  //   const mat = meshRef.current.material;
  //   if (!mat) return;

  //   mat.onBeforeCompile = (shader) => {
  //     shader.vertexShader =
  //       "attribute vec3 instancePosition;\n" + shader.vertexShader;

  //     shader.vertexShader = shader.vertexShader.replace(
  //       "#include <begin_vertex>",
  //       "vec3 transformed = vec3(position);\ntransformed += instancePosition;"
  //     );
  //   };

  //   mat.needsUpdate = true;

  //   return () => {
  //     if (mat) mat.onBeforeCompile = null;
  //   };
  // }, []);

  //rotation
  const rotations = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push(
        new THREE.Euler(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        )
      );
    }
    return arr;
  }, [count]);

  //scale
  const scales = useMemo(() => {
    const minInclusive = 0;
    const maxInclusive = size;
    const arr = [];
    for (let i = 0; i < count; i++) {
      const value = +(Math.random() * (size - 0.1) + 0.1).toFixed(2);
      arr.push(value);
    }
    return arr;
  }, [count, size]);

  //colors
  // const colors = useMemo(() => {
  //   const arr = new Float32Array(count * 3);
  //   const color = new THREE.Color();

  //   for (let i = 0; i < count; i++) {
  //     color.setHSL(Math.random(), 0.7, 0.3);
  //     color.toArray(arr, i * 3);
  //   }
  //   return arr;
  // }, [count]);

  const colors = useMemo(() => {
    const data = new Float32Array(count * 3)
      .fill(0)
      .map(() => Math.random() * 0.75 + 0.25);
    return data;
  });

  //velocity
  const velocities = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * velocity,
          (Math.random() - 0.5) * velocity,
          (Math.random() - 0.5) * velocity
        )
      );
    }
    return arr;
  }, [count, velocity]);

  useEffect(() => {
    if (!meshRef.current) return;

    //set properties
    for (let i = 0; i < count; i++) {
      // dummy.position.copy(positions[i]);
      dummy.rotation.copy(rotations[i]);
      dummy.scale.setScalar(scales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    //set colors
    meshRef.current.geometry.setAttribute(
      "color",
      new THREE.InstancedBufferAttribute(colors, 3)
    );

    meshRef.current.instanceMatrix.needsUpdate = true;

    setLoadingEnded(true);
  }, [colors, count, dummy]);

  //motion
  useFrame((state) => {
    if (!meshRef.current) return;
    const elapsedTime = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      //position
      // positions[i].add(velocities[i]);

      // if (positions[i].length() > distance) {
      //   const normal = positions[i].clone().normalize();
      //   velocities[i].reflect(normal);
      //   velocities[i].multiplyScalar(0.95);
      // }

      // const pos = new THREE.Vector3(
      //   Math.sin(elapsedTime + Math.random() * 10) * 0.01,
      //   Math.cos(elapsedTime + Math.random() * 10) * 0.01,
      //   Math.sin(elapsedTime + Math.random() * 10) * 0.01
      // );

      // positions[i].z += Math.sin(elapsedTime + Math.random() * 10) * 0.1;

      // rotations[i].x += 0.01;
      // rotations[i].y += 0.02;
      // rotations[i].z += 0.03;

      dummy.position.copy(positions[i]);
      dummy.rotation.copy(rotations[i]);
      dummy.scale.setScalar(scales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;

    // meshRef.current.rotation.x += 0.005;
    // meshRef.current.rotation.y += 0.005;
  });

  return (
    // <instancedMesh ref={meshRef} args={[null, null, count]}>
    //   <octahedronGeometry />
    //   <meshStandardNodeMaterial
    //     vertexColors
    //     metalness={metalness}
    //     roughness={roughness}
    //     // emissive={"cyan"}
    //     // emissiveIntensity={2}
    //   />
    // </instancedMesh>
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <octahedronGeometry />
      <meshStandardNodeMaterial
        vertexColors
        metalness={metalness}
        roughness={roughness}
        emissiveIntensity={0.5}
      />
    </instancedMesh>
  );
};

export default ShapeSphere;

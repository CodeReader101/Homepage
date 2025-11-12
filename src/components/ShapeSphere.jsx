import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useLevaControls } from "@/utils/useLevaControls";

const ShapeSphere = () => {
  const { count, velocity, size, metalness, roughness, distance } =
    useLevaControls();

  // const distance = 100;
  // const velocity = 0.05;
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  //position
  const positions = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const radius = distance;

      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      const r = Math.cbrt(Math.random()) * radius;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      arr.push(new THREE.Vector3(x, y, z));
    }
    return arr;
  }, [count, distance]);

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
  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      color.setHSL(Math.random(), 0.7, 0.3);
      color.toArray(arr, i * 3);
    }
    return arr;
  }, [count]);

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
      dummy.position.copy(positions[i]);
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
  }, [positions, colors, count, dummy]);

  //motion
  useFrame((state) => {
    if (!meshRef.current) return;
    const elapsedTime = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      positions[i].add(velocities[i]);

      if (positions[i].length() > distance) {
        const normal = positions[i].clone().normalize();
        velocities[i].reflect(normal);
        velocities[i].multiplyScalar(0.95);
      }

      rotations[i].x += 0.01;
      rotations[i].y += 0.01;
      rotations[i].z += 0.01;

      dummy.position.copy(positions[i]);
      dummy.rotation.copy(rotations[i]);
      dummy.scale.setScalar(scales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;

    meshRef.current.rotation.x += 0.005;
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <octahedronGeometry />
      <meshStandardMaterial
        vertexColors
        metalness={metalness}
        roughness={roughness}
        // emissive={"cyan"}
        emissiveIntensity={2}
      />
    </instancedMesh>
  );
};

export default ShapeSphere;

// import React, { useEffect, useMemo, useRef } from "react";
// import { useFrame } from "@react-three/fiber";
// import * as THREE from "three";
// import { useLevaControls } from "@/utils/useLevaControls";
// import Noise from "@/utils/noise/psrdnoise3";

// const ShapeSphere = () => {
//   const { count, velocity, size, metalness, roughness, distance } =
//     useLevaControls();

//   // const distance = 100;
//   // const velocity = 0.05;
//   const meshRef = useRef();
//   const dummy = useMemo(() => new THREE.Object3D(), []);

//   //position
//   const positions = useMemo(() => {
//     const arr = [];
//     for (let i = 0; i < count; i++) {
//       const radius = distance;

//       const theta = Math.random() * 2 * Math.PI;
//       const phi = Math.acos(2 * Math.random() - 1);

//       const r = Math.cbrt(Math.random()) * radius;

//       const x = r * Math.sin(phi) * Math.cos(theta);
//       const y = r * Math.sin(phi) * Math.sin(theta);
//       const z = r * Math.cos(phi);

//       arr.push(new THREE.Vector3(x, y, z));
//     }
//     return arr;
//   }, [count, distance]);

//   //rotation
//   const rotations = useMemo(() => {
//     const arr = [];
//     for (let i = 0; i < count; i++) {
//       arr.push(
//         new THREE.Euler(
//           Math.random() * Math.PI * 2,
//           Math.random() * Math.PI * 2,
//           Math.random() * Math.PI * 2
//         )
//       );
//     }
//     return arr;
//   }, [count]);

//   //scale
//   const scales = useMemo(() => {
//     const minInclusive = 0;
//     const maxInclusive = size;
//     const arr = [];
//     for (let i = 0; i < count; i++) {
//       const value = +(Math.random() * (size - 0.1) + 0.1).toFixed(2);
//       arr.push(value);
//     }
//     return arr;
//   }, [count, size]);

//   //colors
//   const colors = useMemo(() => {
//     const arr = new Float32Array(count * 3);
//     const color = new THREE.Color();

//     for (let i = 0; i < count; i++) {
//       color.setHSL(Math.random(), 0.7, 0.3);
//       color.toArray(arr, i * 3);
//     }
//     return arr;
//   }, [count]);

//   //velocity
//   const velocities = useMemo(() => {
//     const arr = [];
//     for (let i = 0; i < count; i++) {
//       arr.push(
//         new THREE.Vector3(
//           (Math.random() - 0.5) * velocity,
//           (Math.random() - 0.5) * velocity,
//           (Math.random() - 0.5) * velocity
//         )
//       );
//     }
//     return arr;
//   }, [count, velocity]);

//   useEffect(() => {
//     if (!meshRef.current) return;

//     //set properties
//     for (let i = 0; i < count; i++) {
//       dummy.position.copy(positions[i]);
//       dummy.rotation.copy(rotations[i]);
//       dummy.scale.setScalar(scales[i]);
//       dummy.updateMatrix();
//       meshRef.current.setMatrixAt(i, dummy.matrix);
//     }

//     //set colors
//     meshRef.current.geometry.setAttribute(
//       "color",
//       new THREE.InstancedBufferAttribute(colors, 3)
//     );

//     meshRef.current.instanceMatrix.needsUpdate = true;
//   }, [positions, colors, count, dummy]);

//   //motion
//   useFrame((state) => {
//     if (!meshRef.current) return;
//     const elapsedTime = state.clock.getElapsedTime();

//     for (let i = 0; i < count; i++) {

//       positions[i].add(velocities[i]);

//       if (positions[i].length() > distance) {
//         const normal = positions[i].clone().normalize();
//         velocities[i].reflect(normal);
//         velocities[i].multiplyScalar(0.95);
//       }

//       rotations[i].x += 0.01;
//       rotations[i].y += 0.01;
//       rotations[i].z += 0.01;

//       dummy.position.copy(positions[i]);
//       dummy.rotation.copy(rotations[i]);
//       dummy.scale.setScalar(scales[i]);
//       dummy.updateMatrix();
//       meshRef.current.setMatrixAt(i, dummy.matrix);
//     }
//     meshRef.current.instanceMatrix.needsUpdate = true;

//     //rotate the sphere
//     meshRef.current.rotation.x =
//       (meshRef.current.rotation.x + 0.001) % (Math.PI * 2);
//     meshRef.current.rotation.y =
//       (meshRef.current.rotation.y + 0.005) % (Math.PI * 2);
//     meshRef.current.rotation.z =
//       (meshRef.current.rotation.z + 0.003) % (Math.PI * 2);
//   });

//   return (
//     <instancedMesh ref={meshRef} args={[null, null, count]}>
//       <octahedronGeometry />
//       <meshStandardMaterial
//         vertexColors
//         metalness={metalness}
//         roughness={roughness}
//         // emissive={"cyan"}
//         emissiveIntensity={2}
//       />
//     </instancedMesh>
//   );
// };

// export default ShapeSphere;

import {
  DirectionalLight,
  InstancedMesh,
  MeshStandardNodeMaterial,
} from "three/webgpu";
import { attribute, Fn, normalLocal, rotate, uniform } from "three/tsl";

import ParticlesCompute from "./ParticlesCompute.js";

// export const defaultParams = {
//   count: 250000,
//   size: 1.005,
//   maxVelocity: 0.1533,
//   materialParams: { metalness: 0.15, roughness: 0.36 },
//   noiseCoordScale: 0.01,
//   noiseIntensity: 0.0025,
//   noiseTimeCoef: 0.375,
//   attractionRadius1: 250,
//   attractionRadius2: 350,
// };

export default class Particles extends InstancedMesh {
  constructor(renderer, params) {
    const _params = { ...params };

    const material = new MeshStandardNodeMaterial(_params.materialParams);
    material.metalness = _params.materialParams.metalness;
    material.roughness = _params.materialParams.roughness;
    material.emissiveIntensity = 2;

    super(_params.geometry, material, _params.count);
    this.params = _params;

    this.frustumCulled = false;

    this.compute = new ParticlesCompute(renderer, this.params);

    this.uniforms = {
      ...this.compute.uniforms,
      size: uniform(this.params.size),
    };

    this.material.size = this.uniforms.size;
    this.material.colorNode = this.compute.colorBuffer.toAttribute();

    const positionNode = this.compute.positionBuffer.toAttribute();
    const rotationNode = this.compute.rotationBuffer.toAttribute();

    this.material.positionNode = Fn(() => {
      const position = rotate(attribute("position"), rotationNode);
      position
        .mulAssign(positionNode.w.mul(this.material.size))
        .addAssign(positionNode);

      normalLocal.assign(rotate(normalLocal, rotationNode));

      return position;
    })();
  }

  async update(time) {
    await this.compute.update(time);
  }

  dispose() {
    this.compute.dispose();
    this.geometry.dispose();
    this.material.dispose();
  }
}

import { useControls, folder } from "leva";

export function useLevaControls() {
  return useControls("Controls", {
    count: { value: 250000, step: 1000, max: 1000000, min: 1000 },
    size: { value: 1.005, step: 0.0001, max: 10, min: 0.1 },
    velocity: { value: 0.1533, step: 0.001, max: 1, min: 0 },
    metalness: { value: 0.15, step: 0.1, max: 1, min: 0 },
    roughness: { value: 0.36, step: 0.1, max: 1, min: 0 },
    // distance: { value: 400, step: 10, max: 1000, min: 100 },

    color1: "#94ecff",
    intensity1: { value: 0.87, step: 0.01, max: 10, min: 0 },

    color2: "#1f47ff",
    intensity2: { value: 0.33, step: 0.01, max: 10, min: 0 },

    bloomStrength: { value: 0, step: 0.001, max: 3, min: 0 },
    bloomRadius: { value: 0.272, step: 0.001, max: 1, min: 0 },
    bloomThreshold: { value: 0.12, step: 0.001, max: 1, min: 0 },
  });
}

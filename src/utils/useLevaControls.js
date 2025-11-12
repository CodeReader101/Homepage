import { useControls, folder } from "leva";

export function useLevaControls() {
  return useControls("Controls", {
    count: { value: 250000, step: 1000, max: 1000000, min: 1000 },
    size: { value: 0.739, step: 0.0001, max: 10, min: 0.1 },
    velocity: { value: 0.163, step: 0.001, max: 1, min: 0 },
    metalness: { value: 0.75, step: 0.1, max: 1, min: 0 },
    roughness: { value: 0.58, step: 0.1, max: 1, min: 0 },
    distance: { value: 400, step: 10, max: 1000, min: 100 },
    "light 1": folder({
      color1: "#1eecff",
      intensity1: { value: 4.46, step: 0.1, max: 10, min: 0 },
    }),
    "light 2": folder({
      color2: "#1e47ff",
      intensity2: { value: 3.8, step: 0.1, max: 10, min: 0 },
    }),
    bloom: folder({
      strength: { value: 0.1, step: 0.001, max: 3, min: 0 },
      radius: { value: 0.63, step: 0.001, max: 1, min: 0 },
      threshold: { value: 0, step: 0.001, max: 1, min: 0 },
    }),
  });
}

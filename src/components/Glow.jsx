import { EffectComposer, Bloom } from "@react-three/postprocessing";
import React from "react";
import { useLevaControls } from "@/utils/useLevaControls";

const Glow = () => {
  const { strength, threshold, radius } = useLevaControls();
  return (
    <EffectComposer>
      <Bloom
        intensity={strength}
        luminanceThreshold={threshold}
        // luminanceSmoothing={radius}
        radius={0.63}
      />
    </EffectComposer>
  );
};

export default Glow;

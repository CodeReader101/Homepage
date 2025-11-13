import React from "react";
import { bloom } from "three/addons/tsl/display/BloomNode.js";
import { mrt, output, pass } from "three/tsl";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { PostProcessing } from "three/webgpu";
import { useLevaControls } from "@/utils/useLevaControls";

const Glow = () => {
  const postRef = useRef();
  const { gl: renderer, scene, camera } = useThree();

  const { bloomRadiusadius, bloomStrength, bloomThreshold } = useLevaControls();

  useEffect(() => {
    const post = new PostProcessing(renderer);
    postRef.current = post;

    const scenePass = pass(scene, camera);

    if (mrt) scenePass.setMRT(mrt({ output }));

    const outputNode = scenePass.getTextureNode();
    const bloomNode = bloom(
      outputNode,
      bloomRadiusadius,
      bloomStrength,
      bloomThreshold
    );

    post.outputNode = outputNode.add(bloomNode);
    post.needsUpdate = true;
  }, [bloomRadiusadius, bloomStrength, bloomThreshold]);

  useFrame(() => {
    if (postRef.current) {
      postRef.current.renderAsync();
    }
  });
  return null;
};

export default Glow;

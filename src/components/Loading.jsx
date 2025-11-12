"use client";
import React from "react";
import useStore from "@/utils/useStore";
import { useFrame } from "@react-three/fiber";
const Loading = () => {
  const { setLoadingEnded, loadingEnded } = useStore();
  console.log(loadingEnded);
  return (
    <div className="grid place-items-center w-screen h-screen bg-black">
      <video
        src="/video/FINSOCIAL_loading.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => {
          setLoadingEnded(true);
        }}
      />
    </div>
  );
};

export default Loading;

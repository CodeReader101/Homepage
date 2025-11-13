"use client";
import React from "react";
import useStore from "@/utils/useStore";
import { useFrame } from "@react-three/fiber";
const Loading = () => {
  const { setLoadingEnded, loadingEnded } = useStore();
  console.log(loadingEnded);
  return (
    <div className="grid place-items-center w-screen h-screen bg-black fixed inset-0 z-50">
      <h1 id="loadingText" className="text-white">
        WELCOME TO FINSOCIAL
      </h1>
    </div>
  );
};

export default Loading;

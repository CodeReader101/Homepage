"use client";
import useStore from "@/utils/useStore";

import WebGPU from "./WebGPU";
import Container from "./Container";

import Loading from "./Loading";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const HomePage = () => {
  const loadingEnded = useStore((s) => s.loadingEnded);

  useGSAP(() => {});

  return (
    <>
      {!loadingEnded && <Loading />}
      {/* <Loading /> */}

      <div>
        <WebGPU />
        <Container />
      </div>
    </>
  );
};

export default HomePage;

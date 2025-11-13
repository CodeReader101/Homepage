"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useStore from "../utils/useStore";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Container = () => {
  const tl = useRef();
  const scrollContainer = useRef();
  const { setScrollProgress } = useStore();

  const lastRoundedRef = useRef(null);

  tl.current = gsap.timeline({
    scrollTrigger: {
      trigger: scrollContainer.current,
      scrub: 1,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = Math.max(0, Math.min(1, self.progress));
        const rounded = Math.round(p * 100) / 100;
        if (rounded !== lastRoundedRef.current) {
          lastRoundedRef.current = rounded;
          console.log(rounded);
          setScrollProgress(rounded);
        }
      },
    },
  });

  return (
    <div ref={scrollContainer} id="scrollContainer">
      <div className="h-[800vh] text-white"></div>
    </div>
  );
};

export default Container;

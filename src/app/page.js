import React from "react";
import useStore from "../utils/useStore";

import Page from "@/components/Page";
import HomePage from "@/components/HomePage";
import WebGPU from "@/components/WebGPU";

const page = () => {
  return (
    <div>
      <WebGPU />
      {/* <HomePage /> */}
    </div>
  );
};

export default page;

import React from "react";
import useStore from "../utils/useStore";

import WebGL from "@/components/WebGL";
import Container from "@/components/Container";
import Loading from "@/components/Loading";
import Page from "@/components/Page";

const page = () => {
  return (
    <div>
      {/* <WebGL />
      <Container /> */}
      {/* <Loading /> */}
      <Page />
    </div>
  );
};

export default page;

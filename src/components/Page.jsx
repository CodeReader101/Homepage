"use client";
import useStore from "@/utils/useStore";

import WebGL from "./WebGL";
import Loading from "./Loading";
import Container from "./Container";
import HomePage from "./HomePage";

const Page = () => {
  const { loadingEnded } = useStore();
  //   return <HomePage />;
  return <div>{loadingEnded ? <HomePage /> : <Loading />}</div>;
};

export default Page;

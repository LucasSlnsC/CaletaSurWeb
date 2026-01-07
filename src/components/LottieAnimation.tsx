"use client";

import Lottie from "lottie-react";

interface Props {
  animationData: any;
  loop?: boolean;
}

export default function LottieAnimation({ animationData, loop = true }: Props) {
  return <Lottie animationData={animationData} loop={loop} />;
}

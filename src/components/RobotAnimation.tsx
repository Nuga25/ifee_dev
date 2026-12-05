"use client";

import Lottie from "lottie-react";
import robotSaysHi from "../animations/robot-says-hi.json";

export default function RobotAnimation() {
  return (
    <Lottie
      animationData={robotSaysHi}
      loop
      autoplay
      style={{ width: "100%", height: "100%" }}
    />
  );
}

"use client";

import { FallingLeaves } from "falling-leaves/react";
import Snowfall from "react-snowfall";

const LEAF_STYLES = {
  autumn: {
    count: 60,
    shapes: ["maple", "oak", "birch", "ginkgo"],
    colors: ["#D9480F", "#E8590C", "#F08C00", "#C92A2A", "#A61E4D", "#B5651D"],
    size: [18, 38],
    speed: [1, 2.2],
  },
  spring: {
    count: 40,
    shapes: ["ginkgo", "birch"],
    colors: ["#F7A8C4", "#FFD6E7", "#FFF0F4", "#F4B6D2"],
    size: [16, 30],
    speed: [0.8, 1.8],
  },
  summer: {
    count: 36,
    shapes: ["oval", "ginkgo"],
    colors: ["#438A42", "#72A94B", "#A6C85A", "#E6C84F"],
    size: [16, 32],
    speed: [0.6, 1.4],
  },
};

const FULL_SCREEN_STYLE = {
  position: "fixed",
  inset: 0,
  width: "100vw",
  height: "100vh",
  pointerEvents: "none",
  zIndex: 40,
};

export default function SeasonLeaves({ season }) {
  if (season === "winter") {
    return (
      <Snowfall
        color="#FFFFFF"
        snowflakeCount={180}
        radius={[1, 4]}
        speed={[0.5, 2]}
        wind={[-0.5, 0.5]}
        style={FULL_SCREEN_STYLE}
      />
    );
  }

  const leafStyle = LEAF_STYLES[season];
  if (!leafStyle) return null;

  return <FallingLeaves fullScreen zIndex={40} opacity={0.95} {...leafStyle} />;
}
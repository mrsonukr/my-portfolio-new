import React from "react";
import RotatingText from "../RotatingText";
import { useAccentColor } from "../../theme";

const words = ["Responsive", "Dynamic", "Intuitive", "Innovative", "Scalable"];

const MovingText = () => {
  const accent = useAccentColor();
  return (
    <div className="flex items-center font-semibold text-2xl h-10 text-white">
      <h2>I Build More</h2>
      <RotatingText
        texts={words}
        effect="slide"
        direction="up"
        staggerDuration={0.03}
        staggerFrom="first"
        splitLevelClassName="overflow-hidden"
        rotationInterval={2000}
        highlight={true}
        highlightColor={accent}
        mainClassName="ml-2 leading-7"
      />
    </div>
  );
};

export default MovingText;

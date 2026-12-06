import React from "react";
import RotatingText from "../RotatingText";

const words = ["Responsive", "Dynamic", "Intuitive", "Innovative", "Scalable"];

const MovingText = () => {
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
        highlightColor="#00ff00"
        mainClassName="ml-2 leading-7"
      />
    </div>
  );
};

export default MovingText;

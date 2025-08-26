import React, { useEffect, useRef, useState } from "react";

const ColorChanger = () => {
  const inputRef = useRef(null);
  const textRef = useRef(null);
  const [color, setColor] = useState("black");

  useEffect(() => {
    inputRef.current.focus(); // Focus on load
  }, []);

  const handleColorChange = () => {
    const colors = [
      "red",
      "green",
      "blue",
      "purple",
      "orange",
      "pink",
      "brown",
      "gray",
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  return (
    <div>
      <h2 ref={textRef} style={{ color: color }}>
        Change my color!
      </h2>
      <input ref={inputRef} placeholder="Type something..." />
      <button onClick={handleColorChange}>Change Text Color</button>
    </div>
  );
};

export default ColorChanger;

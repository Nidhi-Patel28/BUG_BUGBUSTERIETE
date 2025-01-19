import React from "react";
import "./BubbleFooter.css"; // Ensure to include the CSS styles in a separate file or as a style tag

const BubbleFooter = () => {
  return (
    <div className="footer">
      <div className="bubbles">
        {Array.from({ length: 128 }).map((_, i) => (
          <div
            key={i}
            className="bubble"
            style={{
              "--size": `${2 + Math.random() * 4}rem`,
              "--distance": `${6 + Math.random() * 4}rem`,
              "--position": `${-5 + Math.random() * 110}%`,
              "--time": `${2 + Math.random() * 2}s`,
              "--delay": `${-1 * (2 + Math.random() * 2)}s`,
            }}
          ></div>
        ))}
      </div>
      <div className="content"></div>
    </div>
  );
};

export default BubbleFooter;

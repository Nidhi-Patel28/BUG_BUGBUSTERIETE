// BugbusterAnimation.js
import React from "react";
import "./BugBusterAnimation.scss"; // Import SCSS for styles


const BugBusterAnimation = () => {
  return (
    <div className="bugbuster-animation">
      <div className="bg"></div>
      
      <div className="pane">
        <div className="rotate">
          <div className="logo">BUGBUSTER   <span className="logomid">2.0</span>  </div>
          
        </div>
      </div>
    </div>
  );
};

export default BugBusterAnimation;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import TimelineBB from "./Components/TimelineBB";
import DisplayPrize from "./Components/DisplayPrize";
import AnimatedFyqs from "./Components/AnimatedFyqs";
import BbInfo from "./Components/BugBuster25/BbInfo"; // About component

const Rulebook = () => <div id="rulebook">Rulebook Section</div>;
const Registration = () => <div id="registration">Registration Section</div>;

const AppRoutes = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<BbInfo />} /> {/* About Page */}
        <Route path="/timeline" element={<TimelineBB />} />
        <Route path="/prize" element={<DisplayPrize />} />
        <Route path="/faq" element={<AnimatedFyqs />} />
        <Route path="/rulebook" element={<Rulebook />} />
        <Route path="/registration" element={<Registration />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;

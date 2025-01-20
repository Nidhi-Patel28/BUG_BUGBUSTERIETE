// import React, { useState } from "react";
// import { FaBars } from "react-icons/fa"; // Hamburger icon
// import { AiOutlineClose } from "react-icons/ai"; // Close icon
// import ietelogo from "../assets/logoiete.png";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="w-full h-[80px] fixed z-[100] bg-black bg-opacity-50 text-white">
//       <div className="max-w-[95%] flex items-center justify-between h-full mx-auto">
//         {/* Logo */}
//         <div>
//           <img
//             alt="IETE Logo"
//             loading="lazy"
//             width="100"
//             height="100"
//             className="h-20 w-20 cursor-pointer"
//             src={ietelogo}
//           />
//         </div>

//         {/* Hamburger Menu */}
//         <div className="flex justify-end">
//           <button
//             className="h-10 w-10 text-white relative"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? (
//               <AiOutlineClose className="text-xl" /> // Close icon
//             ) : (
//               <FaBars className="text-xl" /> // Hamburger icon
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 right-0 h-screen w-[200px] bg-black bg-opacity-80 text-white transition-transform duration-300 ${
//           isOpen ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         <div className="flex justify-between items-center px-4 py-4">
//           <img
//             alt="IETE Logo"
//             loading="lazy"
//             width="80"
//             height="80"
//             className="h-16 w-16"
//             src={ietelogo}
//           />
//           <button
//             className="h-8 w-8 text-white"
//             onClick={() => setIsOpen(false)}
//           >
//             <AiOutlineClose className="text-xl" />
//           </button>
//         </div>
//         {/* <ul className="mt-6 flex flex-col space-y-4 px-4">
//           <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//             <a href="src\Components\BugBuster25\BbInfo.jsx">About</a>
//           </li>
//           <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//             <a href="#timeline">Timeline</a>
//           </li>
//           <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//             <a href="#prize">Prize</a>
//           </li>
//           <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//             <a href="#faq">FAQ</a>
//           </li>
//           <li className="bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//             <a href="#rulebook" download>
//               Rulebook
//             </a>
//           </li>
//           <li className="bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//             <a href="#registration">Registration</a>
//           </li>
//         </ul> */}
       
//        <ul className="mt-6 flex flex-col space-y-4 px-4">
//   <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//     <Link to="/">About</Link>
//   </li>
//   <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//     <Link to="/timeline">Timeline</Link>
//   </li>
//   <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//     <Link to="/prize">Prize</Link>
//   </li>
//   <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//     <Link to="/faq">FAQ</Link>
//   </li>
//   <li className="bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//     <Link to="/rulebook">Rulebook</Link>
//   </li>
//   <li className="bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
//     <Link to="/registration">Registration</Link>
//   </li>
// </ul>

//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { FaBars } from "react-icons/fa"; // Hamburger icon
import { AiOutlineClose } from "react-icons/ai"; // Close icon
import ietelogo from "../assets/logoiete.png";
import { Link } from "react-router-dom"; // Importing Link for routing

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full h-[80px] fixed z-[100] bg-black bg-opacity-50 text-white">
      <div className="max-w-[95%] flex items-center justify-between h-full mx-auto">
        {/* Logo */}
        <div>
          <img
            alt="IETE Logo"
            loading="lazy"
            width="100"
            height="100"
            className="h-20 w-20 cursor-pointer"
            src={ietelogo}
          />
        </div>

        {/* Hamburger Menu */}
        <div className="flex justify-end">
          <button
            className="h-10 w-10 text-white relative"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <AiOutlineClose className="text-xl" /> // Close icon
            ) : (
              <FaBars className="text-xl" /> // Hamburger icon
            )}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[200px] bg-black bg-opacity-80 text-white transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-4 py-4">
          <img
            alt="IETE Logo"
            loading="lazy"
            width="80"
            height="80"
            className="h-16 w-16"
            src={ietelogo}
          />
          <button
            className="h-8 w-8 text-white"
            onClick={() => setIsOpen(false)}
          >
            <AiOutlineClose className="text-xl" />
          </button>
        </div>
        
        {/* Navigation Links */}
        <ul className="mt-6 flex flex-col space-y-4 px-4">
          <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
            <Link to="/">About</Link>
          </li>
          <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
            <Link to="/timeline">Timeline</Link>
          </li>
          <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
            <Link to="/prize">Prize</Link>
          </li>
          <li className="hover:bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
            <Link to="/faq">FAQ</Link>
          </li>
          <li className="bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
  <a
    href="https://drive.google.com/file/d/1ZkRDSLh4hE1SPQNSLaTWM2ZvfJm02SHB/view?usp=sharing"
    target="_blank"
    rel="noopener noreferrer"
  >
    Rulebook
  </a>
</li>
<li className="bg-gradient-to-r from-black to-red-900 py-2 px-4 rounded cursor-pointer">
  <a
    href="https://unstop.com/hackathons/bug-buster-20-sardar-patel-institute-of-technology-spit-mumbai-1351864"
    target="_blank"
    rel="noopener noreferrer"
  >
    Registration
  </a>
</li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;


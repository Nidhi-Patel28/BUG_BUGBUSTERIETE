

import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Trophy images
import firstPlaceTrophy from '../assets/first.png';
import secondPlaceTrophy from '../assets/second.png';
import thirdPlaceTrophy from '../assets/third.png';

const PrizeDisplay = ({ prizes }) => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
      once: false,
    });
    AOS.refresh();
  }, []);

  return (
    <div
      className="p-4 md:p-8 bg-black min-h-screen mt-40 prize-display" // Increased `mt-20` to `mt-40` for more space
      style={{ zIndex: 10, position: 'relative' }}
    >
      <h1 className="text-4xl md:text-6xl sm:text-3xl lg:text-7xl font-MarvelFont font-bold text-white text-center mb-12">
        Prize Distribution
      </h1>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
        {/* Second Place */}
        <div className="flex flex-col justify-center items-center w-full sm:w-1/2 md:w-auto">
          <img
            src={secondPlaceTrophy}
            alt="Trophy for 2nd place"
            className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 mb-2 transition-transform transform hover:scale-110"
            data-aos="zoom-in"
          />
          <div className="text-white text-xl sm:text-2xl md:text-3xl text-center mt-4">
            2nd Place
          </div>
          <div className="text-white text-lg sm:text-2xl md:text-3xl font-semibold text-center mt-2">
            ₹30,000
          </div>
        </div>

        {/* First Place */}
        <div className="flex flex-col justify-center items-center w-full sm:w-1/2 md:w-auto">
          <img
            src={firstPlaceTrophy}
            alt="Trophy for 1st place"
            className="w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 mb-2 transition-transform transform hover:scale-110"
            data-aos="zoom-in"
          />
          <div className="text-white text-xl sm:text-2xl md:text-3xl text-center mt-4">
            1st Place
          </div>
          <div className="text-white text-lg sm:text-2xl md:text-3xl font-semibold text-center mt-2">
            ₹50,000
          </div>
        </div>

        {/* Third Place */}
        <div className="flex flex-col justify-center items-center w-full sm:w-1/2 md:w-auto">
          <img
            src={thirdPlaceTrophy}
            alt="Trophy for 3rd place"
            className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 mb-2 transition-transform transform hover:scale-110"
            data-aos="zoom-in"
          />
          <div className="text-white text-xl sm:text-2xl md:text-3xl text-center mt-4">
            3rd Place
          </div>
          <div className="text-white text-lg sm:text-2xl md:text-3xl font-semibold text-center mt-2">
            ₹20,000
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrizeDisplay;

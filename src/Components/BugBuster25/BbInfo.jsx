import React, { useState, useEffect } from 'react';
import CaptionButton from '../CaptianButton';
import IronmanButton from '../IronmanButton';
import SpiderManAnimation from './SpiderManAnimation';
import AOS from 'aos';
import 'aos/dist/aos.css';

const BbInfo = () => {
  const calculateTimeLeft = () => {
    const deadline = new Date('2025-02-08T23:59:59'); // Set to February 8th, 2025
    const now = new Date();
    const difference = deadline - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    AOS.init({
      duration: 1000,
      once: false,
    });

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black text-white p-6 sm:p-9">
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start lg:space-x-8">
        {/* Text Content */}
        <div className="lg:w-3/5 space-y-6 text-center lg:text-left" data-aos="fade-right">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Welcome to <span className="text-red-400">BugBuster 2.0</span>, a Hardware Troubleshooting Contest!
          </h1>
          <p className="text-sm sm:text-lg">
            BugBuster is a platform designed to exhibit, develop, and amplify troubleshooting skills among participants.
            The primary objective of this contest is to empower its participants with a competitive approach towards fault
            identification and rectification in electronic systems and circuitries.
          </p>
          <p className="text-sm sm:text-lg">
            As we embark on this thrilling journey, participants will engage in a dynamic environment that encourages
            creative problem-solving and enhances their capabilities in the intricate realm of electronic circuits.
          </p>

          {/* Countdown Section */}
          <div className="relative text-center border border-transparent rounded-lg p-4 bg-black" data-aos="fade-right">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-black to-red-900 blur-lg opacity-75"></div>
            <div className="relative z-10">
              <h2 className="text-xl sm:text-3xl font-bold mb-6 text-white">Registration Deadline</h2>
              <div className="text-lg sm:text-2xl font-semibold text-white">
                <div className="text-2xl sm:text-4xl">
                  <span>{timeLeft.days}d </span>
                  <span>{timeLeft.hours}h </span>
                  <span>{timeLeft.minutes}m </span>
                  <span>{timeLeft.seconds}s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-28 pl-16 mt-18" data-aos="fade-right">
            <CaptionButton
              onClick={() =>
                window.open(
                  'https://unstop.com/all-opportunities?oppstatus=recent&searchTerm=spit',
                  '_blank'
                )
              }
            />
            <IronmanButton
              onClick={() =>
                window.open('https://drive.google.com/drive/u/0/home', '_blank')
              }
            />
          </div>
        </div>

        {/* Spiderman Animation */}
        <div className="mt-12 lg:mt-0 lg:w-2/5 flex justify-center" data-aos="fade-left">
          <SpiderManAnimation />
        </div>
      </div>
    </div>
  );
};

export default BbInfo;

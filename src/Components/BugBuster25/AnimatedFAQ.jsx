import React, { useState, useEffect } from 'react';
import AOS from 'aos'; // Import AOS for animations
import 'aos/dist/aos.css'; // Import AOS CSS
import Avenger from '../Avenger'; // Import the Avenger component

const FAQCard = ({ question, answer, potionColor, index, showDollarSign }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 100} // Delay based on the index
      data-aos-duration="500"
      className="relative w-full md:w-[calc(50%-1rem)] mb-4"
    >
      <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-white/10 relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between text-white py-2"
        >
          <span className="text-md md:text-base font-medium text-left pr-4">
            {question}
          </span>
          <div>
            <Avenger /> {/* Replace the dollar sign with Avenger component */}
          </div>
        </button>

        {isOpen && (
          <div className="overflow-hidden">
            <div className="text-white/80 text-sm pt-2 pb-4">{answer}</div>
          </div>
        )}
      </div>
    </div>
  );
};

const AnimatedFAQ = ({ faqs }) => {
  useEffect(() => {
    AOS.init(); // Initialize AOS for animations
  }, []);

  return (
    <div className="p-4 md:p-8">
      <h1
        data-aos="fade-up"
        data-aos-duration="1000"
        className="text-4xl md:text-5xl font-bold text-white text-center mb-12 font-MarvelFont"
      >
        FAQs
      </h1>

      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-4">
        {faqs.map((faq, index) => (
          <FAQCard key={faq.question} {...faq} index={index} showDollarSign={true} />
        ))}
      </div>
    </div>
  );
};

export default AnimatedFAQ;




import React from 'react';
import TimelineCardBB from './TimelineCardBB';
import './TimelineBB.css';

const timelineData = [
  
    {
      image: 'http://riccardotartaglia.it/img/deadpool/deadpool.png',
      title: 'Phase 1: Pre-event Workshop & Mock Quiz',
      date: '18th February 2025 | 10:00 AM',
      description: 'Briefing on event flow, rules, and evaluation.Live sessions on troubleshooting, simulation software, microcontroller programming, and PCB Design by industry experts.',
      side: 'left',
    },
    {
      image: 'https://pngimg.com/uploads/spider_man/spider_man_PNG70.png',
      title: 'Phase 2: Online Doubt Solving Session and Quiz',
      date: '19th February 2025 | 9:00 AM',
      description: 'Participants receive study materials (PPTs, e-books) to review.Marks awarded based on speed and accuracy of answers.',
      side: 'right',
    },
    {
      image: 'https://pngimg.com/uploads/ironman/ironman_PNG71.png',
      title: 'Phase 3: Online Evaluation and Elimination',
      date: '19th February 2025 | 11:00 AM',
      description: 'Teams solve software problem statements using CAD tools.              *Phase 2 and 3 serves as an elimination stage,Combined scores from this rounds[Phase 2 and 3] determine advancement.*',
      side: 'left',
    },
    {
      image: 'https://pngimg.com/uploads/captain_america/captain_america_PNG36.png',
      title: 'Phase 4: Offline Hardware Troubleshooting Contest [24 Hours]',
      date: '22nd February 2025 | 2:00 PM',
      description: 'Teams identify and fix bugs in electronic systems.Evaluated on circuit understanding, bug fixing, safety, and ethics.*Selected candidates pay a fee of Rs. 450/-*.',
      side: 'right',
    }
  
  
];

const TimelineBB = () => {
  return (

    <>
    <h1 className='text-white text-8xl text-center font-semibold font-MarvelFont'>Timeline</h1>
    <div className="timeline-container">
      
      <div className="timeline-line"></div>
      {timelineData.map((item, index) => (
        <TimelineCardBB
          key={index}
          image={item.image}
          title={item.title}
          date={item.date}
          description={item.description}
          side={item.side}
          index={index}  // Pass index to control the vertical position
        />
      ))}
    </div>
    </>
    
  );
};

export default TimelineBB;


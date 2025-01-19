


import React from 'react';
import TimelineCardBB from './TimelineCardBB';
import './TimelineBB.css';

const timelineData = [
  
    {
      image: 'http://riccardotartaglia.it/img/deadpool/deadpool.png',
      title: 'Phase 1: Pre-event Workshop & Mock Quiz',
      date: '18th February 2025 | 10:00 AM',
      description: 'A workshop on Troubleshooting, Simulation Software, Microcontroller Programming, and PCB Design.',
      side: 'left',
    },
    {
      image: 'https://pngimg.com/uploads/spider_man/spider_man_PNG70.png',
      title: 'Phase 2: Online Doubt Solving Session and Quiz',
      date: '19th February 2025 | 9:00 AM',
      description: 'Participants will explore workshop topics and solve a quiz based on their learnings.',
      side: 'right',
    },
    {
      image: 'https://pngimg.com/uploads/ironman/ironman_PNG71.png',
      title: 'Phase 3: Online Evaluation and Elimination',
      date: '19th February 2025 | 11:00 AM',
      description: 'Teams will solve software problem statements using CAD tools to determine who advances.',
      side: 'left',
    },
    {
      image: 'https://pngimg.com/uploads/captain_america/captain_america_PNG36.png',
      title: 'Phase 4: Offline Hardware Troubleshooting Contest [24 Hours]',
      date: '22nd February 2025 | 2:00 PM',
      description: 'Teams will identify and fix software and hardware bugs in an electronic system over 24 hours.',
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


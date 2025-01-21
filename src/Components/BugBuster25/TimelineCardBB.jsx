

import React, { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

// Define the keyframe animation for background zoom
const backAn = keyframes`
  0% { background-size: 100%; }
  50% { background-size: 250%; }
  100% { background-size: 100%; }
`;

// Styled Components for the card layout
const CardContainer = styled.div`
  width: 600px; /* Default width */
  height: 300px; /* Default height */
  position: absolute;
  top: ${(props) => `${props.index * 350 + 100}px`}; /* Vertical spacing */
  left: ${(props) => (props.side === 'left' ? '5%' : 'auto')}; /* Move left card to the left */
  right: ${(props) => (props.side === 'right' ? '5%' : 'auto')}; /* Move right card to the right */
  margin-left: ${(props) => (props.side === 'left' ? '0' : 'auto')};
  margin-right: ${(props) => (props.side === 'right' ? '0' : 'auto')};
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    width: 90%; /* Adjust width for smaller screens */
    height: 200px; /* Adjust height for smaller screens */
    top: ${(props) => `${props.index * 220 + 50}px`}; /* Adjust spacing */
  }
`;

const Card = styled.div`
  animation: ${backAn} 60s infinite;
  color: #fff;
  padding: 30px;
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 1;
  background: url('https://live.staticflickr.com/65535/51992596096_1facfa3d49_b.jpg') 100% bottom;
  box-shadow: 0px 45px 100px rgba(0, 0, 0, 0.4), inset 0 0 0 1000px rgba(156, 27, 27, 0.6);

  @media (max-width: 768px) {
    padding: 15px; /* Reduce padding for smaller screens */
    background-size: cover; /* Ensure background covers smaller dimensions */
  }
`;

const TextBlock = styled.div`
  position: relative;
  z-index: 2;
  text-shadow: 0px 3px 10px rgba(0, 0, 0, 0.7);
`;

const Title = styled.h1`
  font-family: 'MarvelFont';
  font-size: 1.9em; /* Default font size */
  margin: 0;
  text-transform: uppercase;
  font-weight: 800;
  width: 87%;

  @media (max-width: 768px) {
    font-size: 1.2em; /* Smaller font size for smaller screens */
  }
`;

const Date = styled.small`
  font-size: 0.9em;
  color: white;
  position: relative;
  bottom: 10px;

  @media (max-width: 768px) {
    font-size: 0.7em; /* Smaller font size */
  }
`;

const Subtitle = styled.h3`
  margin: 0;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 1em; /* Smaller font size */
  }
`;

const Description = styled.p`
  font-weight: 600;
  font-size: 1em;
  width: 80%;

  @media (max-width: 768px) {
    font-size: 0.9em; /* Smaller font size */
    width: 100%; /* Use full width */
  }
`;

const Shine = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.2) 60%);
  z-index: 1;
`;

const Pg = styled.div`
  position: absolute;
  height: 300px; /* Default height */
  width: 30%;
  right: -60px;
  bottom: 0px;
  z-index: 2;

  @media (max-width: 768px) {
    height: 150px; /* Adjust height */
    width: 20%; /* Adjust width */
    right: -30px; /* Adjust positioning */
  }
`;

const Img = styled.img`
  height: 300px; /* Default height */

  @media (max-width: 768px) {
    height: 150px; /* Adjust height for smaller screens */
  }
`;


const TimelineCardBB = ({ title, date, subtitle, description, side, index, image }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
      easing: 'ease-in-out', // Easing function
    });
  }, []);

  return (
    <CardContainer side={side} index={index} data-aos="fade-up">
      <Card>
        <Shine />
        <TextBlock>
          <Title>{title}</Title>
          <Date className=''>{date}</Date>
          <Subtitle>{subtitle}</Subtitle>
          <Description>{description}</Description>
        </TextBlock>
      </Card>
      <Pg>
        <Img src={image} alt="Deadpool" />
      </Pg>
    </CardContainer>
  );
};

export default TimelineCardBB;



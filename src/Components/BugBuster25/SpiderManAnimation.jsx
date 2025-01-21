import React from "react";
import styled, { keyframes } from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "Ruslan Display", cursive;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  margin: 0;
 
`;

const spidermanAnimation = keyframes`
  from {
    transform: translateY(-100px);
  }
  to {
    transform: translateY(0px);
  }
`;

const shadowAnimation = keyframes`
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(0.6);
    opacity: 0.2;
  }
`;

const Spiderman = styled.img`
  width: 300px;
  vertical-align: top;
  margin-top: -50px;
  animation: ${spidermanAnimation} 3s infinite alternate;
`;

const Shadow = styled.div`
  width: 200px;
  height: 30px;
  margin: 20px 0 0 20px;
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 50%;
  animation: ${shadowAnimation} 2s infinite alternate;
`;

const SpiderManAnimation = () => {
  return (
    <Container>
      <Spiderman src="https://i.ibb.co/XDFkXMx/spiderman-colgado.png" alt="Spiderman hanging" />
      <Shadow />
    </Container>
  );
};

export default SpiderManAnimation;

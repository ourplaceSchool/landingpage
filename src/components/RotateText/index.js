import React, { useState, useEffect } from "react";
import { Title } from "../../Home/styles";
import { RotatingText } from "./styles";

const phrases = [
  "No matter where,",
  "No importa dónde,",
  "Onde quer que seja,",
  "Peu importe où,",
  "Non importa dove,",
];

const subphrases = [
  "we get there!",
  "llegaremos allá!",
  "a gente chega lá!",
  "nous y arriverons !",
  "ci arriviamo!",
];

const INTERVAL = 2500;
const TRANSITION = 250;

export const useRotatingIndex = (length, interval = INTERVAL) => {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    let fadeTimer;
    const timer = setInterval(() => {
      setFading(true);
      fadeTimer = setTimeout(() => {
        setIndex((prev) => (prev + 1) % length);
        setFading(false);
      }, TRANSITION);
    }, interval);

    return () => {
      clearInterval(timer);
      clearTimeout(fadeTimer);
    };
  }, [paused, length, interval]);

  return {
    index,
    fading,
    pauseHandlers: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
    },
  };
};

export const RotatingTitle = ({ StarComponent }) => {
  const { index, fading, pauseHandlers } = useRotatingIndex(phrases.length);

  return (
    <Title {...pauseHandlers} aria-live="polite">
      <RotatingText $fading={fading}>
        {phrases[index]}
        <br />
        {subphrases[index]}
      </RotatingText>
      {StarComponent}
    </Title>
  );
};

export const RotatingHeadline = ({ as: Wrapper, items, render, interval = 3000 }) => {
  const { index, fading, pauseHandlers } = useRotatingIndex(items.length, interval);

  return (
    <Wrapper {...pauseHandlers} aria-live="polite">
      <RotatingText $fading={fading}>{render(items[index])}</RotatingText>
    </Wrapper>
  );
};

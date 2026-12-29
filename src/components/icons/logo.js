import React from 'react';
import Monogram from './monogram';

// Shares its viewBox and hexagon with IconHex so the two line up exactly.
const IconLogo = () => (
  <svg id="logo" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 84 96">
    <title>Logo</title>
    <polygon
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      points="42 3 3 25.5 3 70.5 42 93 81 70.5 81 25.5"
    />
    <Monogram cx={42} cy={48} scale={0.36} fill="currentColor" />
  </svg>
);

export default IconLogo;

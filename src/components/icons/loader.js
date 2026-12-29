import React from 'react';
import Monogram from './monogram';

const IconLoader = () => (
  <svg id="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <title>Loader Logo</title>
    <g>
      <path
        className="hex"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M 50 5 L 11 27.5 L 11 72.5 L 50 95 L 89 72.5 L 89 27.5 z"
      />
    </g>
    <Monogram id="H" cx={50} cy={50} scale={0.36} fill="currentColor" />
  </svg>
);

export default IconLoader;

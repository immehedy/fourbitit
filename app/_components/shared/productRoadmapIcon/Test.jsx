import React from "react";

function Test({size}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="url(#strategyGradient)" 
      viewBox="0 0 24 24"
    >
        <defs>
        <linearGradient id="strategyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#b83fb8" }} />
          <stop offset="100%" style={{ stopColor: "#463a7f" }} />
        </linearGradient>
      </defs>
      <path
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M15 10l-4 4-2-2M4 5v7.056a8 8 0 004.422 7.155L12 21l3.578-1.789A8 8 0 0020 12.056V5l-.697.077a10 10 0 01-6.917-1.801L12 3l-.386.276a10 10 0 01-6.917 1.801L4 5z"
      ></path>
    </svg>
  );
}

export default Test;
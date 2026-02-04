import React from "react";

function Icon({ size }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="url(#strategyGradient)"
    >
      <defs>
        <linearGradient id="strategyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#b83fb8" }} />
          <stop offset="100%" style={{ stopColor: "#463a7f" }} />
        </linearGradient>
      </defs>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7 8l-4 3.692L7 16m10-8l4 3.692L17 16M14 4l-4 16"
      ></path>
    </svg>
  );
}

export default Icon;

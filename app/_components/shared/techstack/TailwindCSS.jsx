import React from "react";

function TailwindCSS({size}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 49 30">
      <defs>
        <linearGradient
          id="linear0"
          x1="-0.028"
          x2="1"
          y1="0.32"
          y2="0.676"
          gradientTransform="matrix(49 0 0 29.92188 0 .04)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#2298BD"></stop>
          <stop offset="1" stopColor="#0ED7B5"></stop>
        </linearGradient>
      </defs>
      <path
        fill="url(#linear0)"
        d="M24.5.04c-6.535 0-10.617 3.323-12.25 9.972 2.45-3.325 5.309-4.57 8.574-3.739 1.863.473 3.196 1.852 4.672 3.375C27.898 12.128 30.676 15 36.75 15c6.535 0 10.617-3.324 12.25-9.973-2.45 3.325-5.309 4.57-8.574 3.739-1.864-.473-3.196-1.848-4.672-3.371C33.352 2.91 30.574.039 24.5.039zM12.25 15C5.715 15 1.633 18.324 0 24.973c2.45-3.325 5.309-4.57 8.574-3.739 1.864.473 3.196 1.848 4.672 3.371 2.402 2.485 5.18 5.356 11.254 5.356 6.535 0 10.617-3.324 12.25-9.973-2.45 3.325-5.309 4.57-8.574 3.739-1.863-.473-3.196-1.852-4.672-3.375C21.102 17.872 18.324 15 12.25 15zm0 0"
      ></path>
    </svg>
  );
}

export default TailwindCSS;

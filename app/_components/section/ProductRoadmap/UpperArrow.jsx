import React from "react";

function Icon({ size }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size + 8} viewBox="0 0 50 57">
      <g fill="none" stroke="#fff" strokeMiterlimit="10" strokeWidth="10">
        <path
          d="M262.621 11.853c3.257 63.269 3.642 127.161-.18 190.274-1.461 23.992-22.465 46.997-62.19 55.99-4.077.806-8.129 1.82-12.104 3.016-62.138 12.009-126.149 6.992-188.16 8.214"
          transform="matrix(.15232 0 0 .15028 .049 0)"
          className="upperDraw1"
        ></path>
        <path
          d="M323.119 67.09l-59.703-56.277-59.548 56.199"
          transform="matrix(.15232 0 0 .15028 .049 0)"
          className="upperDraw2"
        ></path>
      </g>
    </svg>
  );
}

export default Icon;

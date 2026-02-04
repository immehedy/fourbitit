import React from "react";

function DownArrow({ size }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size + 8} viewBox="0 0 50 57">
      <g fill="none" stroke="#fff" strokeMiterlimit="10" strokeWidth="10">
        <path
          d="M263.621 264.096c3.283-63.269 3.668-127.135-.18-190.274-1.46-23.992-22.439-46.997-62.189-55.99a130.607 130.607 0 01-12.104-2.99C127.009 2.833 63.05 7.824.988 6.602"
          transform="matrix(.15232 0 0 .15028 .049 0)"
          className="downDraw1"
        ></path>
        <path
          d="M204.38 218.087l59.677 56.276 59.574-56.146"
          transform="matrix(.15232 0 0 .15028 .049 0)"
          className="downDraw2"
        ></path>
      </g>
    </svg>
  );
}

export default DownArrow;

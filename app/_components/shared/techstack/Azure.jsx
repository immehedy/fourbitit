import React from "react";

function Azure({size}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 50 50"
    >
      <defs>
        <linearGradient
          id="linear0"
          x1="353.1"
          x2="107.1"
          y1="56.3"
          y2="783"
          gradientTransform="matrix(.06243 0 0 .06616 .028 .024)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#114A8B"></stop>
          <stop offset="1" stopColor="#0669BC"></stop>
        </linearGradient>
        <linearGradient
          id="linear1"
          x1="429.8"
          x2="372.9"
          y1="394.9"
          y2="414.2"
          gradientTransform="matrix(.06243 0 0 .06616 .028 .024)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopOpacity="0.302"></stop>
          <stop offset="0.1" stopOpacity="0.2"></stop>
          <stop offset="0.3" stopOpacity="0.102"></stop>
          <stop offset="0.6" stopOpacity="0.102"></stop>
          <stop offset="1" stopOpacity="0"></stop>
        </linearGradient>
        <linearGradient
          id="linear2"
          x1="398.4"
          x2="668.4"
          y1="35.1"
          y2="754.4"
          gradientTransform="matrix(.06243 0 0 .06616 .028 .024)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#3CCBF4"></stop>
          <stop offset="1" stopColor="#2892DF"></stop>
        </linearGradient>
      </defs>
      <g>
        <path
          fill="url(#linear0)"
          d="M16.68.05h14.777l-15.34 48.2a2.624 2.624 0 01-.34.688 2.45 2.45 0 01-.52.542c-.198.153-.417.27-.652.348a2.176 2.176 0 01-.722.121h-11.5c-.375 0-.742-.094-1.074-.273a2.414 2.414 0 01-.836-.766 2.583 2.583 0 01-.418-1.086c-.055-.39-.02-.793.097-1.168L14.445 1.75c.078-.246.192-.48.34-.688.145-.21.32-.394.52-.542.199-.153.418-.27.652-.352.234-.078.477-.117.723-.117zm0 0"
        ></path>
        <path
          fill="#0078D4"
          d="M43.922 49.95h-13.27c-.148 0-.297-.016-.441-.044a2.377 2.377 0 01-.824-.343 2.469 2.469 0 01-.352-.29L13.977 34.371a1.15 1.15 0 01-.317-.586 1.19 1.19 0 01.445-1.207c.184-.129.395-.2.614-.2h23.433zm0 0"
        ></path>
        <path
          fill="url(#linear1)"
          d="M31.512.05L21.164 32.384l16.902-.004 5.801 17.57H30.645c-.137 0-.274-.015-.407-.039a2.335 2.335 0 01-1.105-.547L18.969 39.31l-2.848 8.894a2.661 2.661 0 01-.3.629 2.522 2.522 0 01-1.633 1.117H2.39c-.38 0-.75-.094-1.086-.277a2.494 2.494 0 01-1.25-1.879c-.051-.395-.012-.8.117-1.176l14.27-44.836a2.505 2.505 0 01.852-1.254c.198-.156.42-.277.655-.355.235-.082.485-.121.73-.121zm0 0"
        ></path>
        <path
          fill="url(#linear2)"
          d="M49.848 46.656a2.63 2.63 0 01-.316 2.254 2.319 2.319 0 01-1.915 1.04H31.148c.375 0 .743-.095 1.075-.274.332-.184.62-.446.836-.766.218-.324.363-.695.418-1.086.054-.39.02-.793-.098-1.168L19.086 1.746a2.501 2.501 0 00-.86-1.226 2.215 2.215 0 00-.648-.348 2.176 2.176 0 00-.723-.121h16.47c.245 0 .487.039.722.12.234.079.453.196.652.349.2.148.375.332.52.542.144.208.258.438.336.684zm0 0"
        ></path>
      </g>
    </svg>
  );
}

export default Azure;
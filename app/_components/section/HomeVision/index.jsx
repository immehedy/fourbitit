import React from "react";
import { useWindowSize } from "@uidotdev/usehooks";

const HomeVision = () => {
  const { width, height } = useWindowSize();
  return (
    <div id="vision" className="relative">
      <div className={`absolute top-0 w-full -z-10`}>
        <p
          className={`text-[12vw] lg:text-[15vw] uppercase w-full text-center visionText`}
          style={{ letterSpacing: width < 640 ? "10px" : "10px" }}
        >
          Our Vision
        </p>
      </div>
      <div className="h-full flex justify-center pt-[10%] lg:pt-[13%]">
        <div className="text-center">
          <p className="text-[3.5vw] text-primary-100 opacity-60" style={{ letterSpacing: width < 640 ? "5px" : "8px" }}>
            WE ENVISION WITH A MISSION
          </p>
          <p
            className="text-xs md:text-[2vw] text-gray-500 lg:text-xl lg:leading-8 mt-1 lg:mt-2 px-12 md:px-28"
            style={{ letterSpacing: width < 640 ? "1px" : "2px" }}
          >
            We welcome the opportunity to inspire each other to strive <br className="hidden lg:block" /> for excellence
            by enhancing our own skills.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeVision;

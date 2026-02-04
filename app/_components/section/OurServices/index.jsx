import React from "react";
import Title from "../../shared/Title";
import { StaticData } from "@/app/_constants";

const OurServices = () => {
  const { title, subtitle } = StaticData.Headings["services"];
  return (
    <main id="services" className="container mx-auto mt-14 md:mt-20 lg:mt-40">
      <Title title={title} subtitle={subtitle} />

      <div className="grid grid-cols-10 gap-5 px-5 md:px-0">
        <div className="col-span-10 md:col-span-5 lg:col-span-6 rounded-2xl p-5 bg-[#070a16] relative h-[170px] md:h-[220px] lg:h-[260px] border border-blue-950">
          <p className="text-xl md:text-2xl lg:text-3xl serviceText xl:mt-5">Enterprise Software</p>
          <p className="text-xs lg:text-sm xl:text-base mt-1 md:mt-2 leading-5 md:leading-6 tracking-wider text-gray-400 xl:mt-3">
            Your Vision, Our Innovation: Custom <br />
            Software Solutions
          </p>
          <img
            src="/webDevelopment.svg"
            alt="Enterprise Software"
            className="w-12 h-12 lg:w-16 lg:h-16 absolute right-5 bottom-5"
          />
        </div>

        <div className="col-span-10 md:col-span-5 lg:col-span-4 rounded-2xl bg-[#070a16] p-5 h-[170px] md:h-[220px] lg:h-[260px] relative border border-blue-950">
          <p className="text-xl md:text-2xl lg:text-3xl serviceText xl:mt-5">Web Development</p>
          <p className="text-xs lg:text-sm xl:text-base mt-1 md:mt-2 leading-5 md:leading-6 tracking-wider text-gray-400 xl:mt-3">
            Transforming Ideas into Seamless <br />
            Web Solutions
          </p>
          <img src="/web.svg" alt="Web Development" className="w-12 h-12 lg:w-16 lg:h-16 absolute right-5 bottom-5" />
        </div>

        <div className="col-span-10 md:col-span-5 lg:col-span-4 rounded-2xl bg-[#070a16] p-5 h-[170px] md:h-[220px] lg:h-[260px] relative border border-blue-950">
          <p className="text-xl md:text-2xl lg:text-3xl serviceText md:text-right xl:mt-5">Mobile Development</p>
          <p className="text-xs lg:text-sm xl:text-base mt-1 md:mt-2 leading-5 md:leading-6 tracking-wider text-gray-400 md:text-right xl:mt-3">
            Elevating Business with Custom <br /> Mobile Development
          </p>
          <img
            src="/mobile.svg"
            alt="Mobile Development"
            className="w-12 h-12 lg:w-16 lg:h-16 absolute right-5 md:left-5 bottom-5"
          />
        </div>

        <div className="col-span-10 md:col-span-5 lg:col-span-6 rounded-2xl p-5 bg-[#070a16] relative h-[170px] md:h-[220px] lg:h-[260px] border border-blue-950">
          <p className="text-xl md:text-2xl lg:text-3xl serviceText md:text-right xl:mt-5">Quality Assurance</p>
          <p className="text-xs lg:text-sm xl:text-base mt-1 md:mt-2 leading-5 md:leading-6 tracking-wider text-gray-400 md:text-right xl:mt-3">
            Ensuring Excellence through Comprehensive <br /> Quality Assurance
          </p>
          <img
            src="/certified.svg"
            alt="Quality Assurance"
            className="w-12 h-12 lg:w-16 lg:h-16 absolute right-5 md:left-5 bottom-5"
          />
        </div>
      </div>
    </main>
  );
};

export default OurServices;

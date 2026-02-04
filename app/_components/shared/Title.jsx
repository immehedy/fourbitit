import React from "react";

const Title = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-5 md:mb-10">
      <h1 className="text-[30px] lg:text-[45px] text-primary-50">{title}</h1>
      <h2 className="text-[20px] lg:text-xl tracking-wider text-gray-500 capitalize">
        {subtitle}
      </h2>
    </div>
  );
};

export default Title;

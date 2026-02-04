import { Check, CheckCircle } from "lucide-react";

const EngageCard = ({ title, content, logo }) => {
  return (
    <div className="engageCardAnimation ">
      <div className="z-20 w-full h-[325px] lg:h-[375px] xl:h-[450px] px-5 lg:px-14 xl:px-5 flex flex-col items-center justify-center ">
        <div className="relative w-[50px] md:w-[70px] mb-2">
          <img src={logo} className="" alt="Fourbit Logo" />
        </div>

        <p className="mb-10 text-gray-300 text-base lg:text-xl xl:text-base">
          {title}
        </p>
        <ul className="text-sm text-gray-400 tracking-wider xl:mt-2">
          {content.map((item, index) => {
            return (
              <li
                key={index}
                className={`flex items-center gap-3 ${
                  index === 0 ? "my-0" : "my-5"
                }`}>
                <span className="w-4 md:w-5 flex-shrink-0">
                  <CheckCircle className="w-full h-full" />
                </span>
                <span
                  key={index}
                  className="grow tracking-wider text-[13px] lg:text-base xl:text-sm">
                  {item}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default EngageCard;

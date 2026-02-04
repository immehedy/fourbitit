import { StaticData } from "@/app/_constants";

const HomeApproach = () => {
  return (
    <div id="engagement" >
      <h2 className="text-3xl md:text-5xl my-20">{StaticData.approach.title}</h2>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 h-auto md:h-[300px]">
        {StaticData.approach.models.map((model, i) => {
          return (
            <div className="space-y-10 relative" key={i}>
              <div className="flex gap-10">
                <div className="flex items-center">
                  <span
                    className={`border border-white ${
                      i === 0 && "bg-primary"
                    } rounded-full px-4 py-2 font-bold`}>
                    {model.approach1?.sl}
                  </span>
                </div>
                <div className="w-full md:w-[70%] text-center border border-white rounded-md py-8 px-2 hover:bg-white transition-all duration-700 hover:text-gray-800">
                  {model.approach1?.title}
                </div>
              </div>
              <div className="flex gap-10">
                <div className="md:flex-1 md:justify-end flex items-center">
                  <span className="border border-white rounded-full px-4 py-2 font-bold">
                    {model.approach2?.sl}
                  </span>
                </div>
                <div className="w-full md:w-[70%] text-center border border-white rounded-md py-8 px-2 hover:bg-white transition-all duration-700 hover:text-gray-800">
                  {model.approach2?.title}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomeApproach;

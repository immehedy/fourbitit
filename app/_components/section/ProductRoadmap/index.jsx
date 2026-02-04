import UpperArrow from "./UpperArrow";
import DownArrow from "./DownArrow";
import { Design, Develop, Strategy, Deliver, Test } from "../../shared/productRoadmapIcon";
import Title from "../../shared/Title";
import { useWindowSize } from "@uidotdev/usehooks";
import { StaticData } from "@/app/_constants";

const ProductRoadmap = () => {
  const { width } = useWindowSize();
  const { title, subtitle } = StaticData.Headings["roadmap"];
  return (
    <main id="roadmap" className="mx-auto lg:max-w-[80%] 2xl:max-w-[60%] mt-14 md:mt-20 lg:mt-40">
      <Title title={title} subtitle={subtitle} />

      <section className="grid grid-cols-10 gap-6 md:gap-4 px-5">
        <div className="col-span-10 md:col-span-2 rounded-3xl flex flex-col items-center justify-end">
          <Strategy size={width < 640 ? 40 : width < 1280 ? 45 : 55} />
          <p className="text-xl lg:text-2xl text-gray-300 my-2">Strategy</p>
          <p className="text-xs lg:text-base text-gray-400 text-center px-10 md:px-0">
            Plan & evaluate essential features of your product to accomplish goals & eliminate mistakes.
          </p>
        </div>

        <div className="col-span-10 md:col-span-2 rounded-3xl flex flex-col items-center justify-end md:hidden">
          <Design size={width < 640 ? 45 : 50} />
          <p className="text-xl md:text-2xl text-gray-300 my-2">Design</p>
          <p className="text-xs md:text-sm tracking-wider text-gray-400 text-center md:text-left px-10 md:px-0">
            Craft delightful user experiences. Solve real problems through beautiful interfaces.
          </p>
        </div>

        <div className="col-span-2 h-full items-end justify-center -z-10 hidden md:flex">
          <div className="flex -mb-8 lg:-ml-10">
            <DownArrow size={width < 1280 ? 70 : 100} />
          </div>
        </div>

        <div className="col-span-10 md:col-span-2 rounded-3xl flex flex-col items-center justify-end ">
          <Develop size={width < 640 ? 45 : width < 1280 ? 50 : 60} />
          <p className="text-xl lg:text-2xl text-gray-300 my-2">Develop</p>
          <p className="text-xs lg:text-base text-gray-400 text-center px-10 md:px-0">
            Create fast functional and secure applications tailored precisely to your business goals.
          </p>
        </div>

        <div className="col-span-2 h-full items-end -z-10 hidden md:flex lg:ml-7">
          <div className="flex -mb-8">
            <DownArrow size={width < 1280 ? 70 : 100} />
          </div>
        </div>

        <div className="col-span-10 md:col-span-2 rounded-3xl flex flex-col items-center justify-end md:hidden">
          <Test size={width < 640 ? 50 : 50} />
          <p className="text-xl md:text-2xl text-gray-300 my-2">Test</p>
          <p className="text-xs md:text-sm tracking-wider text-gray-400 text-center md:text-left px-10 md:px-0">
            Evaluating product comprehensively to ensure highquality performance standards.
          </p>
        </div>

        <div className="col-span-10 md:col-span-2 rounded-3xl flex flex-col items-center justify-end">
          <Deliver size={width < 1280 ? 45 : 55} />
          <p className="text-xl lg:text-2xl text-gray-300 my-2">Deliver</p>
          <p className="text-xs lg:text-base text-gray-400 text-center px-10 md:px-0">
            Package your deliverables & assets as promised. Take it online on absolute time and on budget
          </p>
        </div>

        <div className="md:block col-span-2 hidden"></div>

        <div className="col-span-10 md:col-span-2 rounded-3xl flex-col items-center justify-end md:justify-start md:pt-2 hidden md:flex">
          <Design size={width < 640 ? 45 : width < 1280 ? 50 : 60} />
          <p className="text-xl lg:text-2xl text-gray-300 my-2">Design</p>
          <p className="text-xs lg:text-base text-gray-400 text-center">
            Craft delightful user experiences. Solve real problems through beautiful interfaces.
          </p>
        </div>

        <div className="md:block col-span-2 hidden lg:ml-7">
          <div className="">
            <UpperArrow size={width < 1280 ? 70 : 100} />
          </div>
        </div>

        <div className="col-span-10 md:col-span-2 rounded-3xl hidden md:flex flex-col items-center justify-end">
          <Test size={width < 640 ? 55 : width < 1280 ? 55 : 60} />
          <p className="text-xl lg:text-2xl text-gray-300 my-2 md:mt-0">Test</p>
          <p className="text-xs lg:text-base text-gray-400 text-center">
            Evaluating product comprehensively to ensure highquality performance standards.
          </p>
        </div>

        <div className="md:block col-span-2 hidden lg:ml-7">
          <div className="">
            <UpperArrow size={width < 1280 ? 70 : 100} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductRoadmap;

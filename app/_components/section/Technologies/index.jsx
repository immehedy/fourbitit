import { useWindowSize } from "@uidotdev/usehooks";
import Title from "../../shared/Title";
import { StaticData } from "@/app/_constants";

const Technologies = () => {
  const { size, Icons } = StaticData.techStacks;
  const { title, subtitle } = StaticData.Headings["stacks"];
  const { width } = useWindowSize();

  return (
    <div id="technology" className="mt-14 md:mt-20 lg:mt-40 container mx-auto ">
      <Title title={title} subtitle={subtitle} />

      <div className="p-5 grid grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-y-6 lg:gap-y-10 container mx-auto justify-between">
        {Icons.map(({ Logo, gradiantColors, title }, i) => {
          return (
            <div key={i} className="flex items-center flex-col gap-3 ">
              <div className="rounded-full flex justify-center items-center">
                <Logo
                  size={
                    width < 640
                      ? 40
                      : width <= 1024
                      ? 50
                      : width <= 1280
                      ? 55
                      : 60
                  }
                  gradiantColors={gradiantColors}
                />
              </div>
              <p className="text-[12px] md:text-sm text-gray-400 tracking-widest text-center">
                {title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Technologies;

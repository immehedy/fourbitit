import { Linkedin, Slack, Github } from "lucide-react";

const HomeHero = () => {
  return (
    <div
      id="hero"
      className="w-full h-[425px] md:h-[500px] lg:h-screen relative overflow-hidden">
      <div className="relative w-full h-full">
        <div className="h-full w-full absolute z-10 flex justify-center items-center">
          <div className="text-white z-20 grid grid-cols-5 h-full w-full px-10 md:px-14 lg:px-24 xxl:px-32">
            <div className="col-span-5 md:col-span-4 h-full mt-32 md:-mt-5 lg:-mt-10 flex md:items-center">
              <div className="">
                <p className="text-3xl md:text-[40px] lg:text-[80px]  gradianText font-bold leading-10 md:leading-[50px] lg:leading-[100px] xl:leading-[100px] text-center md:text-left">
                  Forging The Future <br className="hidden lg:block" /> Of
                  Software
                </p>
                <p className="text-[12px] md:text-[14px] lg:text-xl tracking-[2px] mt-1 text-gray-300 opacity-60 text-center md:text-left">
                  Empowering businesses through{" "}
                  <br className="block md:hidden" /> cutting-edge{" "}
                  <br className="hidden md:block" />
                  software solutions
                </p>
              </div>
            </div>

            <div className="col-span-5 w-full md:hidden flex justify-center items-center">
              <div className="flex gap-12 justify-center backdrop-blur-xl bg-white/10 p-3 h-fit rounded-full">
                <div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
                  <a
                    target="_blank"
                    href="https://linkedin.com/company/fourbithq/about">
                    <Linkedin size={"20px"} className="text-gray-200" />
                  </a>
                </div>
                <div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
                  <a
                    target="_blank"
                    href="https://join.slack.com/t/slack-7sj6658/shared_invite/zt-26wxygvxz-aMBNOEHQmy8QgWjupYN_iQ">
                    <Slack size={"20px"} className="text-gray-200" />
                  </a>
                </div>
                <div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
                  <a target="_blank" href="https://github.com/fourbit-io">
                    <Github size={"20px"} className="text-gray-200" />
                  </a>
                </div>
              </div>
            </div>

            <div className="md:flex flex-col justify-center items-center hidden">
              <div className="rotate-[270deg] p-5 lg:p-7 relative w-[350px] lg:w-[500px] backdrop-blur-md bg-white/10 rounded-xl mt-10 lg:mt-0">
                <p className="text-lg lg:text-xl tracking-widest mb-1">
                  Follow Us
                </p>

                <div className="absolute top-1/2 left-[43%] lg:left-[46%] -translate-x-1/2 border-t w-10 lg:w-32"></div>
                <div className="flex flex-col gap-3 lg:gap-5 absolute -rotate-[270deg] origin-top-right right-0 mt-1 mr-5">
                  <div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
                    <a
                      target="_blank"
                      href="https://linkedin.com/company/fourbithq/about">
                      <Linkedin size={"20px"} className="neonIcon" />
                    </a>
                  </div>
                  <div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
                    <a
                      target="_blank"
                      href="https://join.slack.com/t/slack-7sj6658/shared_invite/zt-26wxygvxz-aMBNOEHQmy8QgWjupYN_iQ">
                      <Slack size={"20px"} className="neonIcon" />
                    </a>
                  </div>
                  <div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
                    <a target="_blank" href="https://github.com/fourbit-io">
                      <Github size={"20px"} className="neonIcon" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <img
          src="/background1.webp"
          alt="bg1"
          className="absolute top-0 left-0 h-full w-full object-cover"
        />
        <img
          src="/background2.webp"
          alt="bg2"
          className="absolute h-full w-full bottom-0 object-cover"
        />
        <img
          src="/background3.webp"
          alt="bg3"
          className="absolute right-0 bottom-0 h-[80%] md:h-full"
        />
      </div>
    </div>
  );
};

export default HomeHero;

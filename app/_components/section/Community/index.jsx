import React from "react";
import Title from "../../shared/Title";
import { Slack, ArrowUpRight, Linkedin, Github } from "lucide-react";
import { useWindowSize } from "@uidotdev/usehooks";

const Community = () => {
  const { width } = useWindowSize();
  return (
    <main
      id="comunity"
      className="container mt-14 md:mt-20 lg:mt-40 mx-auto px-14 md:px-5 xl:px-[10vw]">
      <Title title="Join Us" subtitle="Let's connect and explore" />
      <div className="grid grid-cols-3 gap-2">
        <div className="hover:scale-[102%] group col-span-3 md:col-span-1 w-full h-full bg-[#080b1a] hover:bg-[#0e132a] transition-all ease-in-out duration-300 rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none flex flex-col justify-center p-3 md:p-5 items-center border border-gray-700">
          <Slack size={width < 640 ? 30 : 40} className="text-gray-200" />
          <h2 className="text-lg md:text-2xl my-1 md:my-2 text-gray-200">
            Slack
          </h2>
          <p className="text-sm text-gray-400 tracking-wider text-center">
            Join our Slack community.
          </p>
          <button aria-label="join" className="bg-[#1b2440] group-hover:bg-backgroundSecondary transition-all ease-in-out duration-300 px-3 md:px-5 py-1 md:py-2 rounded-full mt-3 md:mt-5 flex justify-center items-center gap-1 md:gap-2 text-sm md:text-lg">
            <a
              target="_blank"
              href="https://join.slack.com/t/slack-7sj6658/shared_invite/zt-26wxygvxz-aMBNOEHQmy8QgWjupYN_iQ">
              Join
            </a>{" "}
            <ArrowUpRight size={width < 640 ? 18 : 20} className="mt-1" />
          </button>
        </div>

        <div className="hover:scale-[102%] group col-span-3 md:col-span-1 w-full h-full backdrop-blur-3xl bg-[#080b1a] hover:bg-[#0e132a] transition-all ease-in-out duration-300 flex flex-col justify-center items-center border border-gray-700 p-3 md:p-5">
          <Linkedin size={width < 640 ? 30 : 40} className="text-gray-200" />
          <h2 className="text-lg md:text-2xl my-1 md:my-2 text-gray-200">
            LinkedIn
          </h2>
          <p className="text-sm text-gray-400 tracking-wider text-center">
            Follow us on LinkedIn.
          </p>
          <button aria-label="follow" className="bg-[#1b2440] group-hover:bg-backgroundSecondary transition-all ease-in-out duration-300 px-3 md:px-5 py-1 md:py-2 rounded-full mt-3 md:mt-5 flex justify-center items-center gap-2 text-sm md:text-lg">
            <a
              target="_blank"
              href="https://linkedin.com/company/fourbithq/about">
              Follow
            </a>{" "}
            <ArrowUpRight size={width < 640 ? 18 : 20} className="mt-1" />
          </button>
        </div>

        <div className="hover:scale-[102%] group col-span-3 md:col-span-1 w-full h-full backdrop-blur-3xl bg-[#080b1a] hover:bg-[#0e132a] transition-all ease-in-out duration-300 rounded-b-3xl md:rounded-r-3xl md:rounded-bl-none flex flex-col justify-center items-center py-3 md:py-5 border border-gray-700">
          <Github size={width < 640 ? 30 : 40} className="text-gray-200" />
          <h2 className="text-lg md:text-2xl my-1 md:my-2 text-gray-200">
            Github
          </h2>
          <p className="text-sm text-gray-400 tracking-wider text-center">
            Follow us on Github.
          </p>
          <button aria-label="view" className="bg-[#1b2440] group-hover:bg-backgroundSecondary transition-all ease-in-out duration-300 px-3 md:px-5 py-1 md:py-2 rounded-full mt-3 md:mt-5 flex justify-center items-center gap-1 md:gap-2 text-sm md:text-lg">
            <a target="_blank" href="https://github.com/fourbit-io">
              View
            </a>{" "}
            <ArrowUpRight size={width < 640 ? 18 : 20} className="mt-1" />
          </button>
        </div>
      </div>
    </main>
  );
};

export default Community;

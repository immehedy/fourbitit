import { LinkedinIcon, GithubIcon, MailIcon } from "lucide-react";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="mt-10 p-5 lg:px-20 text-gray-400">
      <div className="flex flex-col md:flex-row justify-between">
        <a href="/">
          <Image
            src="/fourbit-logo-white.png"
            height={0}
            width={0}
            sizes="100vw"
            alt="Fourbit logo"
            className="w-28 lg:w-32"
          />
          {/* <img
            src="/fourbit-logo-white.png"
            className="w-28 lg:w-32"
            alt="Fourbit logo"
          /> */}
        </a>
        <div className="flex gap-3 lg:gap-7 justify-between text-sm lg:text-base mt-4 md:mt-0">
          <a href="/">Home</a>
          <a href="/minimum-viable-product">MVP</a>
          <a href="/case-study">Case Study</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#projects">Projects</a>
        </div>
      </div>
      <hr className="border border-dashed my-3 md:my-5 border-gray-500 " />
      <div className="flex justify-between mb-5">
        <span className="text-[12px] lg:text-xs text-gray-400">
          Copyright 2023 Fourbit All right reserved.
        </span>
        <div className="flex gap-5 lg:gap-7 justify-between">
          <a
            target="_blank"
            aria-label="Send us query through mail."
            href="mailto:info@fourbitit.com">
            <MailIcon className="text-gray-400" />
          </a>
          <a
            target="_blank"
            aria-label="Follow our linkedin page."
            href="https://linkedin.com/company/fourbithq/about">
            <LinkedinIcon className="text-gray-400" />
          </a>
          <a
            target="_blank"
            aria-label="Checkout our github repo for open source."
            href="https://github.com/fourbit-io">
            <GithubIcon className="text-gray-400" />
          </a>
        </div>
      </div>
    </div>
    // <div className="flex flex-col justify-center items-center mt-32 mb-10 gap-5">
    //   <div className="flex  justify-center items-center gap-3">
    //     <a href="/">
    //       <img src="/images/fourbit-icon.png" className="w-12" alt="Fourbit logo" />
    //     </a>
    //     <p className="text-3xl font-semibold logoShadow -ml-3">
    //       Four<span className="text-[#8c399a]">Bit</span>
    //     </p>
    //   </div>

    //   <p className="text-md text-gray-400 flex justify-center items-center gap-2">&copy; Fourbit. Made in Bangladesh <Heart className="text-primary-900 mt-1"/></p>
    // </div>
  );
};

export default Footer;

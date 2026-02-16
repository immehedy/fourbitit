"use client";
import { Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

const MvpHero = () => {
  let contactLink = "mailto:info@fourbitit.com";
  useEffect(() => {
    contactLink = process.env.NEXT_PUBLIC_CONTACT_FORM;
  }, [process.env.NEXT_PUBLIC_CONTACT_FORM]);

  return (
    <div className={`w-full relative overflow-hidden bg-[#151514] pt-10`}>
      <div className="relative w-full h-full px-6 lg:px-20 py-10 ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="w-full">
            <h1 className="text-3xl md:text-6xl uppercase font-bold my-10">
              MVP <span className="font-light">Development</span>
            </h1>

            <p className="text-sm md:text-xl text-gray-400">
              Bring your ideas to life in the fastest way possible and also
              propel them to success by igniting innovation, attracting
              investors, and ultimately achieving success in the development
              landscape.
            </p>
            <div className="py-10">
              <Link
                href={contactLink}
                className="text-sm md:text-xl text-white bg-[#5446ED] hover:bg-[#5446ED]/90 focus:ring-4 focus:outline-none focus:ring-[#5446ED]/50 font-medium rounded-lg px-4 md:px-8 py-2.5 text-center inline-flex items-center me-2 mb-2 gap-2">
                <>Free Consultation</>
                <Zap />
              </Link>
            </div>
          </div>
          <div className="hidden md:flex justify-end">
            <Image
              width={0}
              height={0}
              sizes="100vw"
              className="w-full md:max-w-[320px]"
              alt="project"
              src="/bg-image-mvp.png"
            />
          </div>
        </div>
        <div className="py-20 text-white grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="w-full border p-4 md:p-[30px] mvp-card">
            <h2 className="text-2xl md:text-4xl">Market Validation</h2>
            <div className="mb-20"></div>
            <p className="text-gray-400">
              MVPs ensure your product suits market demand by providing tangible
              evidence of your idea's feasibility boosting its success chances
              by proving its relevance.
            </p>
          </div>
          <div className="w-full border p-4 md:p-[30px] mvp-card card-grad1">
            <h2 className="text-2xl md:text-4xl ">Risk Mitigation</h2>
            <div className="mb-20"></div>
            <p className="text-gray-400">
              MVPs reduce risk by validating concepts early, preventing resource
              wastage on unviable ideas and ensuring strategic allocation for
              successful product development.
            </p>
          </div>
          <div className="w-full border p-4 md:p-[30px] mvp-card card-grad2">
            <h2 className="text-2xl md:text-4xl">Investor Attraction</h2>
            <div className="mb-20"></div>
            <p className="text-gray-400">
              MVP progress showcases tangible results, illustrating dedication
              and potential, compelling investors to support a viable,
              well-tested concept with promising market appeal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MvpHero;

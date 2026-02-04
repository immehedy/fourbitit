import { StaticData } from "@/app/_constants";
import Image from "next/image";
import React from "react";
import Title from "../../shared/Title";

const Projects = () => {
  const { title, subtitle } = StaticData.Headings["portfolio"];
  return (
    <div id="portfolio" className="container mx-auto mt-14 md:mt-20 lg:mt-40">
      <Title title={title} subtitle={subtitle} />
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {StaticData.projects.models.map((model, i) => {
          return (
            <a
              key={i}
              className={`relative overflow-hidden group cursor-pointer `}
              target="_blank"
              href={model.url}>
              <Image
                src={model.image}
                width={0}
                height={0}
                loading="lazy"
                sizes="100vw"
                className="w-full h-[350px] md:h-[300px]"
                alt={model.title}
              />
              <div className="opacity-0 group-hover:opacity-80 transition-all duration-500 absolute bottom-0 left-0 right-0 top-0 px-4 py-2 bg-gray-900">
                <div className="relative w-full h-full">
                  <div className="absolute bottom-0 py-8">
                    <h3 className="text-xl text-primary">{model.title}</h3>
                    <p className="mt-2 text-sm text-white font-light">
                      {model.content}
                    </p>
                    <p className="mt-2 text-sm text-white font-light">
                      {model.stacks}
                    </p>
                  </div>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;

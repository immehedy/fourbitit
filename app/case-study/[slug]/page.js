import Contact from "@/app/_components/section/Contact";
import { getCaseStudyBySlug } from "@/sanity/query";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { myPortableTextComponents } from "@/app/_components/section/CaseStudy/richText";
const CaseStudy = async ({ params }) => {
  const caseStudy = await getCaseStudyBySlug(params?.slug);

  const richTextStyles = `
		text-justify
		max-w-2xl
		m-auto
		prose-headings:my-5
		prose-heading:text-2xl
		prose-p:mb-5
		prose-p:leading-7
		prose-li:list-disc
		prose-li:leading-7
		prose-li:ml-4
		`;
  return caseStudy.length !== 0 ? (
    <div className="">
      {/* #F8F9FB  bg-[#e0e0fa] */}
      {/* project intro */}
      <div className="card-grad1 text-white md:min-h-screen w-full px-2 md:px-20 flex items-center">
        <div className="px-4 md:px-20 md:pt-20 text-center">
          <h4 className="text-base md:text-3xl my-4"> {caseStudy[0]?.name}</h4>
          <h2 className="text-xl md:text-5xl font-light">{caseStudy[0]?.title}</h2>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 my-10 md:my-20 text-left">
            <div className="">
              {caseStudy[0]?.industry && <p>Industry: {caseStudy[0]?.industry}</p>}
              {caseStudy[0]?.location && <p>Location: {caseStudy[0]?.location}</p>}
              {caseStudy[0]?.url && <p>Link: {caseStudy[0]?.url}</p>}
            </div>
            {caseStudy[0]?.stack && (
              <div className="md:text-right">
                <p>Stack</p>
                <div className="flex gap-2 md:justify-end ">
                  {caseStudy[0]?.stack?.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* project main image */}
      {caseStudy[0]?.image && (
        <div className="bg-gray-200 md:p-10 mx-auto flex justify-center">
          <Image
            width={0}
            height={0}
            sizes="100vw"
            className="w-full md:max-w-[800px] md:w-2/3 rounded-md"
            alt="project"
            src={caseStudy[0]?.image}
          />
        </div>
      )}

      {/* project info */}
      <div className="grid card-grad1 text-white px-4 md:px-20 font-light divide-y divide-gray-100">
        {caseStudy[0]?.product?.length && (
          <div className="grid card-grad1 text-white px-4 md:px-20 font-light divide-y divide-gray-100">
            <div className="grid md:grid-cols-4 md:space-x-10 py-10 md:py-20">
              <h2 className="text-xl md:text-3xl font-normal py-4 md:py-0">Client & product</h2>
              <div className="col-span-3">
                <div className={richTextStyles}>
                  <PortableText value={caseStudy[0]?.product} components={myPortableTextComponents} />
                </div>
              </div>
            </div>
          </div>
        )}

        {caseStudy[0]?.challenges?.length && (
          <div className="grid card-grad1 text-white px-4 md:px-20 font-light divide-y divide-gray-100">
            <div className="grid md:grid-cols-4 md:space-x-10 py-10 md:py-20">
              <h2 className="text-xl md:text-3xl font-normal py-4 md:py-0">Challenges</h2>
              <div className="col-span-3">
                <div className={richTextStyles}>
                  <PortableText value={caseStudy[0]?.challenges} components={myPortableTextComponents} />
                </div>
              </div>
            </div>
          </div>
        )}
        {caseStudy[0]?.job?.length && (
          <div className="grid card-grad1 text-white px-4 md:px-20 font-light divide-y divide-gray-100">
            <div className="grid md:grid-cols-4 md:space-x-10 py-10 md:py-20">
              <h2 className="text-xl md:text-3xl font-normal py-4 md:py-0">Job</h2>
              <div className="col-span-3">
                <div className={richTextStyles}>
                  <PortableText value={caseStudy[0]?.job} components={myPortableTextComponents} />
                </div>
              </div>
            </div>
          </div>
        )}

        {caseStudy[0]?.outcome?.length && (
          <div className="grid card-grad1 text-white px-4 md:px-20 font-light divide-y divide-gray-100">
            <div className="grid md:grid-cols-4 md:space-x-10 py-10 md:py-20">
              <h2 className="text-xl md:text-3xl font-normal py-4 md:py-0">Outcome</h2>
              <div className="col-span-3">
                <div className={richTextStyles}>
                  <PortableText value={caseStudy[0]?.outcome} components={myPortableTextComponents} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {caseStudy[0]?.features?.length && (
        <div className="grid card-grad1 text-white px-4 md:px-20 font-light divide-y divide-gray-100">
          <div className="grid md:grid-cols-4 md:space-x-10 py-10 md:py-20">
            <h2 className="text-xl md:text-3xl font-normal py-4 md:py-0">Features</h2>
            <div className="col-span-3">
              <div className={richTextStyles}>
                <PortableText value={caseStudy[0]?.features} components={myPortableTextComponents} />
              </div>
            </div>
          </div>
        </div>
      )}
      <Contact />
    </div>
  ) : (
    <div>
      <div className="w-full h-[60px] relative overflow-hidden">
        <div className="relative w-full h-full">
          <img src="/background2.webp" alt="bg2" className="absolute h-full w-full top-0 object-cover" />
        </div>
      </div>
      <div className="text-black md:min-h-screen w-full px-2 md:px-20 flex items-center">
        <div className="text-center text-white">
          <h4 className="text-base md:text-3xl my-4"> 404 Not found </h4>
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;

export const revalidate = 1;

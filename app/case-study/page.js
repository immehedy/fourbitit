import { getCaseStudies } from "@/sanity/query";
import CaseHero from "../_components/section/CaseHero";
import CaseStudyItem from "../_components/section/CaseStudy";

export default async function CaseStudy() {
  const caseStudies = await getCaseStudies();

  return (
    <main>
      <CaseHero />
      <div className="card-grad1 text-black px-4 md:px-20 py-10 grid gap-8">
        {caseStudies.map((item, index) => (
          <CaseStudyItem key={index} data={item} />
        ))}
      </div>
    </main>
  );
}

export const revalidate = 1; // revalidate this page every 60 seconds

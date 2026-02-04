import EngageCard from "../../shared/EngageCard";
import { StaticData } from "../../../_constants";
import Title from "../../shared/Title";

const HomeEngagement = () => {
  const { title, subtitle } = StaticData.Headings["engagement"];
  return (
    <div
      id="engagement"
      className={`bg-backgroundPrimary px-10 mt-14 md:mt-20 xl:mt-40 container mx-auto`}>
      <Title title={title} subtitle={subtitle} />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
        {StaticData.engagement.models?.map(({ title, content, logo }, i) => {
          return (
            <EngageCard key={i} title={title} content={content} logo={logo} />
          );
        })}
      </div>
    </div>
  );
};

export default HomeEngagement;

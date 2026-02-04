const ServiceCard = ({ title, content, Icon }) => {
  return (
    <div className="relative p-4 bg-backgroundPrimary">
      <h3 className="text-3xl my-2">{title ?? "Title"}</h3>
      <span className="absolute mt-14 l:mt-10">
        {content ?? "Contents"}
      </span>
      <div className="absolute bottom-0 right-0 p-6">
        <Icon className="text-4xl fill-primary" />
      </div>
    </div>
  );
};

export default ServiceCard;

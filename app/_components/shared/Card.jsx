const Card = ({ title, content, Icon, className }) => {
  return (
    <div
      className={className ?? "border border-gray-600 p-2 rounded-md bg-white"}>
      <h5 className="mb-2 lg:text-3xl font-bold md:text-xl tracking-tight text-gray-700">
        {title ?? "title"}
      </h5>
      <div className="pt-2"></div>
      <p className="mb-3 text-sm font-light text-gray-400">
        {content}
      </p>
      {Icon && (
        <div className="absolute mt-2 bottom-0 right-0 p-2">
          <Icon className="text-2xl fill-primary" />
        </div>
      )}
    </div>
  );
};

export default Card;

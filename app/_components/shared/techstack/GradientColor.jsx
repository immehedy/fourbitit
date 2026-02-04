const GradientColor = ({ gradiantColors, id }) => {
  return (
    <defs>
      <linearGradient id={id} x1="0%" y1="100%" x2="0%" y2="100%">
        {gradiantColors?.map((color, index) => {
          return (
            <stop
              key={index}
              offset={`${(index * 100) / gradiantColors.length}%`}
              stopColor={color}
            />
          );
        })}
      </linearGradient>
    </defs>
  );
};

export default GradientColor;

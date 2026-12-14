const labels = [
  {
    name: 'React.js',
    className: 'left-[5%] top-[28%] -rotate-[8deg] sm:left-[13%] sm:top-[31%]',
  },
  {
    name: 'Node.js',
    className: 'right-[5%] top-[24%] rotate-[7deg] sm:right-[13%] sm:top-[26%]',
  },
  {
    name: 'JavaScript',
    className: 'right-[4%] top-[66%] -rotate-6 sm:right-[12%] sm:top-[65%]',
  },
];

export default function TechLabels() {
  return (
    <div aria-label="Core technologies" className="contents">
      {labels.map(({ name, className }, index) => (
        <span
          key={name}
          style={{ '--intro-index': index }}
          className={`hero-tech-label absolute z-30 font-serif text-lg italic text-[#111a2d] sm:text-2xl dark:text-[#f4f0e6] ${className}`}
        >
          {name}
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-px w-full -rotate-2 bg-[#315f43] dark:bg-[#85a98b]"
          />
        </span>
      ))}
    </div>
  );
}

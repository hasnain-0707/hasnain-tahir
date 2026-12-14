import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si';

const technologies = [
  {
    name: 'React.js',
    Icon: SiReact,
    color: 'text-[#149eca]',
    position: 'left-[8%] top-[47%]',
  },
  {
    name: 'Node.js',
    Icon: SiNodedotjs,
    color: 'text-[#43853d]',
    position: 'left-[22%] top-[70%]',
  },
  {
    name: 'Express.js',
    Icon: SiExpress,
    color: 'text-[#263238] dark:text-[#f4f0e6]',
    position: 'right-[8%] top-[43%]',
  },
  {
    name: 'MongoDB',
    Icon: SiMongodb,
    color: 'text-[#47a248]',
    position: 'right-[23%] top-[73%]',
  },
  {
    name: 'JavaScript',
    Icon: SiJavascript,
    color: 'text-[#c6a300]',
    position: 'right-[5%] top-[84%]',
  },
];

export default function TechIcons() {
  return (
    <ul id="hero-tech-icons" aria-label="Technology icons" className="contents">
      {technologies.map(({ name, Icon, color, position }, index) => (
        <li
          key={name}
          style={{ '--intro-index': index }}
          className={`hero-tech-item absolute z-30 hidden items-center gap-2 border border-[#111a2d]/12 bg-[#f4f0e6] px-3 py-2 text-sm text-[#111a2d] lg:flex dark:border-[#f4f0e6]/15 dark:bg-[#111722] dark:text-[#f4f0e6] ${position}`}
        >
          <Icon aria-hidden="true" className={`shrink-0 text-xl ${color}`} />
          <span>{name}</span>
        </li>
      ))}
      <li className="absolute bottom-5 left-1/2 z-30 flex w-[min(94%,34rem)] -translate-x-1/2 flex-wrap justify-center gap-x-4 gap-y-2 lg:hidden">
        {technologies.map(({ name, Icon, color }, index) => (
          <span
            key={name}
            style={{ '--intro-index': index }}
            className="hero-tech-item inline-flex min-h-11 items-center gap-2 border border-[#111a2d]/15 bg-[#f4f0e6]/95 px-2.5 text-xs text-[#111a2d] dark:border-[#f4f0e6]/20 dark:bg-[#111722]/95 dark:text-[#f4f0e6]"
          >
            <Icon aria-hidden="true" className={`text-base ${color}`} />
            {name}
          </span>
        ))}
      </li>
    </ul>
  );
}

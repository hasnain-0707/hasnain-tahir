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
    particleColor: '#149eca',
    position: 'left-[8%] top-[47%]',
  },
  {
    name: 'Node.js',
    Icon: SiNodedotjs,
    color: 'text-[#43853d]',
    particleColor: '#43853d',
    position: 'left-[22%] top-[70%]',
  },
  {
    name: 'Express.js',
    Icon: SiExpress,
    color: 'text-[#263238] dark:text-[#f4f0e6]',
    particleColor: '#7a8a94',
    position: 'right-[8%] top-[43%]',
  },
  {
    name: 'MongoDB',
    Icon: SiMongodb,
    color: 'text-[#47a248]',
    particleColor: '#47a248',
    position: 'right-[23%] top-[73%]',
  },
  {
    name: 'JavaScript',
    Icon: SiJavascript,
    color: 'text-[#c6a300]',
    particleColor: '#e3b505',
    position: 'right-[5%] top-[84%]',
  },
];

// Particle burst directions for the scroll animation: when an icon
// pops like a balloon, these dots fly outward and fade away.
const particles = Array.from({ length: 14 }, (_, index) => {
  const angle = (index / 14) * Math.PI * 2;
  const distance = 46 + (index % 3) * 22;
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance - 14),
    size: 4 + (index % 4) * 2,
  };
});

function Particles({ color }) {
  return particles.map((particle, index) => (
    <span
      key={index}
      aria-hidden="true"
      className="hero-tech-particle"
      style={{
        '--px': `${particle.x}px`,
        '--py': `${particle.y}px`,
        width: particle.size,
        height: particle.size,
        backgroundColor: color,
      }}
    />
  ));
}

export default function TechIcons() {
  return (
    <ul id="hero-tech-icons" aria-label="Technology icons" className="contents">
      {technologies.map(({ name, Icon, color, particleColor, position }, index) => (
        <li
          key={name}
          style={{ '--intro-index': index }}
          className={`hero-tech-item absolute z-30 hidden items-center gap-2 px-3 py-2 text-sm text-[#111a2d] lg:flex dark:text-[#f4f0e6] ${position}`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 border border-[#111a2d]/12 bg-[#f4f0e6] dark:border-[#f4f0e6]/15 dark:bg-[#111722]"
          />
          <Icon aria-hidden="true" className={`relative shrink-0 text-xl ${color}`} />
          <span className="relative">{name}</span>
          <Particles color={particleColor} />
        </li>
      ))}
      <li className="absolute bottom-5 left-1/2 z-30 flex w-[min(94%,34rem)] -translate-x-1/2 flex-wrap justify-center gap-x-4 gap-y-2 lg:hidden">
        {technologies.map(({ name, Icon, color, particleColor }, index) => (
          <span
            key={name}
            style={{ '--intro-index': index }}
            className="hero-tech-item relative inline-flex min-h-11 items-center gap-2 px-2.5 text-xs text-[#111a2d] dark:text-[#f4f0e6]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 border border-[#111a2d]/15 bg-[#f4f0e6]/95 dark:border-[#f4f0e6]/20 dark:bg-[#111722]/95"
            />
            <Icon aria-hidden="true" className={`relative text-base ${color}`} />
            <span className="relative">{name}</span>
            <Particles color={particleColor} />
          </span>
        ))}
      </li>
    </ul>
  );
}

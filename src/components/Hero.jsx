import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import character from '../assets/character.png';
import directionalPortraits from '../assets/directionalPortraits.js';
import TechIcons from './TechIcons.jsx';
import TechLabels from './TechLabels.jsx';

const titleGroups = [
  { id: 'portfolio-port', text: 'PORT', className: 'hero-title-port' },
  { id: 'portfolio-folio', text: 'FOLIO', className: 'hero-title-folio' },
];

function AnimatedTitle() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="hero-title pointer-events-none absolute inset-x-0 top-[11%] z-0 flex justify-center whitespace-nowrap font-sans font-black leading-none tracking-[-0.09em] text-[#000000] transition-colors duration-500 dark:text-[#FFFFFF]"
    >
      <div className="hero-title-final flex justify-center text-[clamp(2.5rem,14vw,13rem)]">
        {titleGroups.map(({ id, text, className }, groupIndex) => (
          <span key={id} id={id} className={`hero-title-group ${className}`}>
            {Array.from(text).map((letter, index) => {
              const letterIndex = groupIndex === 0 ? index : 4 + index;
              const delay = 0.15 + letterIndex * 0.16;

              return (
                <motion.span
                  key={`${letter}-${index}`}
                  className="hero-title-letter"
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          opacity: 0,
                          y: '0.45em',
                          rotateX: -70,
                          scale: 0.9,
                        }
                  }
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    delay: prefersReducedMotion ? 0 : delay,
                    ease: [0.2, 0.72, 0.24, 1],
                  }}
                >
                  {letter}
                </motion.span>
              );
            })}
          </span>
        ))}
      </div>
    </div>
  );
}

function PortraitFilter() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <filter
        id="portrait-sketch-filter"
        x="-10%"
        y="-10%"
        width="120%"
        height="120%"
        colorInterpolationFilters="sRGB"
      >
        <feColorMatrix
          in="SourceGraphic"
          type="saturate"
          values="0"
          result="grayscale"
        />
        <feConvolveMatrix
          in="grayscale"
          order="3"
          kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
          divisor="1"
          bias="0"
          result="edge-map"
        />
        <feColorMatrix
          in="edge-map"
          type="luminanceToAlpha"
          result="edge-alpha"
        />
        <feComponentTransfer in="edge-alpha" result="edge-threshold">
          <feFuncA
            id="portrait-sketch-threshold"
            type="gamma"
            amplitude="1"
            exponent="0.25"
            offset="0"
          />
        </feComponentTransfer>
        <feMorphology
          in="edge-threshold"
          operator="dilate"
          radius="1.5"
          result="wide-edges"
        />
        <feFlood
          className="portrait-sketch-ink"
          floodColor="#315f43"
          result="sketch-ink"
        />
        <feComposite
          in="sketch-ink"
          in2="wide-edges"
          operator="in"
          result="sketch-lines"
        />
        <feComposite
          in="sketch-lines"
          in2="SourceAlpha"
          operator="in"
          result="sketch-lines-clipped"
        />
        <feMerge>
          <feMergeNode in="sketch-lines-clipped" />
        </feMerge>
      </filter>
    </svg>
  );
}

export default function Hero() {
  const portraitRef = useRef(null);
  const [directionIndex, setDirectionIndex] = useState(4);
  const [previousIndex, setPreviousIndex] = useState(4);
  const [introDone, setIntroDone] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setIntroDone(true);
      return undefined;
    }
    // Mouse-follow starts after the opening sequence finishes:
    // letters, icons, black and white structure, colour fill.
    const timer = window.setTimeout(() => setIntroDone(true), 5600);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    directionalPortraits.forEach(({ src }) => {
      const image = new Image();
      image.src = src.src;
    });

    let frame = 0;
    const onPointerMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = portraitRef.current?.getBoundingClientRect();
        if (!box) return;
        const faceX = box.left + box.width * 0.36;
        const faceY = box.top + box.height * 0.18;
        const dx = event.clientX - faceX;
        const dy = event.clientY - faceY;
        const column = dx < -150 ? 0 : dx > 150 ? 2 : 1;
        const row = dy < -115 ? 0 : dy > 115 ? 2 : 1;
        const nextIndex = row * 3 + column;
        setDirectionIndex((current) => {
          if (current !== nextIndex) setPreviousIndex(current);
          return nextIndex;
        });
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <section id="home" aria-label="Portfolio introduction">
      <div className="hero-section relative mx-auto h-[min(82svh,850px)] min-h-[560px] max-w-[1600px] overflow-hidden sm:min-h-[700px]">
        <h1 className="sr-only">Full-stack developer portfolio</h1>
        <AnimatedTitle />
        <TechLabels />
        <TechIcons />
        <PortraitFilter />
        <div
          ref={portraitRef}
          className="hero-portrait-position absolute bottom-44 left-1/2 z-20 aspect-[978/768] w-[min(96vw,700px)] -translate-x-1/2 sm:bottom-0"
        >
          <div
            id="hero-portrait-motion"
            className={`hero-portrait-motion ${introDone ? 'hero-intro-done' : ''}`}
          >
            <img
              id="hero-portrait-original"
              src={character.src}
              alt="Illustrated portrait in a teal hoodie, sitting with one knee raised"
              width="978"
              height="768"
              fetchPriority="high"
              decoding="async"
              className="hero-portrait-image hero-portrait-original"
            />
            <img
              id="hero-portrait-sketch"
              src={character.src}
              alt=""
              aria-hidden="true"
              width="978"
              height="768"
              decoding="async"
              className="hero-portrait-image hero-portrait-sketch"
            />
            {introDone && (
              <>
                {/* Previous face stays fully visible underneath while the
                    new face fades in over it, so the PORTFOLIO word behind
                    never shows through during the change. */}
                <img
                  src={directionalPortraits[previousIndex].src.src}
                  alt=""
                  aria-hidden="true"
                  width="978"
                  height="768"
                  decoding="async"
                  className="hero-portrait-image hero-portrait-direction"
                  style={{ opacity: 1 }}
                />
                <img
                  key={directionIndex}
                  src={directionalPortraits[directionIndex].src.src}
                  alt=""
                  aria-hidden="true"
                  width="978"
                  height="768"
                  decoding="async"
                  className="hero-portrait-image hero-portrait-direction hero-portrait-direction-in"
                  style={{
                    '--look-x': `${(directionIndex % 3) - 1}`,
                    '--look-y': `${Math.floor(directionIndex / 3) - 1}`,
                  }}
                />
              </>
            )}
          </div>
        </div>
      </div>
      <a
        href="#about"
        className="group flex min-h-16 w-full items-center justify-center bg-[#315f43] px-6 py-5 text-lg font-bold tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#244b33] active:bg-[#1b3c28] sm:text-xl"
      >
        <span className="transition-transform duration-200 group-hover:translate-y-0.5">
          ABOUT ME
        </span>
      </a>
    </section>
  );
}

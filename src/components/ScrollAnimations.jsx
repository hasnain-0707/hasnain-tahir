'use client';

import { useLayoutEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollAnimations({ scopeRef }) {
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const scope = scopeRef.current;

    if (!scope || prefersReducedMotion) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const select = gsap.utils.selector(scope);
      const hero = select('#home')[0];
      const portfolioPort = select('#portfolio-port');
      const portfolioFolio = select('#portfolio-folio');
      const portraitMotion = select('#hero-portrait-motion')[0];
      const technologyItems = select('#hero-tech-icons .hero-tech-item');
      const aboutSection = select('#about');

      if (!hero || !portraitMotion) {
        return;
      }

      const horizontalShift = () => (window.innerWidth < 640 ? 5 : 11);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: () =>
            `+=${Math.round(window.innerHeight * (window.innerWidth < 640 ? 1.8 : 2))}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Scroll motion only. The opening sequence (PORTFOLIO letters,
      // icons, black and white portrait structure, colour fill) runs
      // on page load from Hero.jsx and index.css, so nothing here
      // touches the portrait images or icon opacity at progress 0.
      timeline.fromTo(
        portraitMotion,
        {
          xPercent: () => -horizontalShift(),
          rotationY: 8,
          transformPerspective: 1100,
        },
        {
          xPercent: () => horizontalShift(),
          rotationY: -7,
          duration: 0.4,
          ease: 'none',
        },
        0,
      );
      timeline.to(
        portraitMotion,
        {
          xPercent: () => -horizontalShift(),
          rotationY: 8,
          duration: 0.4,
          ease: 'none',
        },
        0.4,
      );
      timeline.to(
        portraitMotion,
        {
          xPercent: 0,
          rotationY: 0,
          duration: 0.2,
          ease: 'none',
        },
        0.8,
      );
      timeline.to(
        portraitMotion,
        {
          autoAlpha: 0,
          yPercent: -4,
          duration: 0.18,
          ease: 'power1.in',
          immediateRender: false,
        },
        0.82,
      );

      timeline.to(
        portfolioPort,
        {
          x: () => -window.innerWidth * 0.78,
          rotationY: -28,
          rotationZ: -2,
          scale: 0.82,
          autoAlpha: 0,
          ease: 'none',
          immediateRender: false,
        },
        0,
      );
      timeline.to(
        portfolioFolio,
        {
          x: () => window.innerWidth * 0.78,
          rotationY: 28,
          rotationZ: 2,
          scale: 0.82,
          autoAlpha: 0,
          ease: 'none',
          immediateRender: false,
        },
        0,
      );
      if (technologyItems.length) {
        timeline.to(
          technologyItems,
          {
            autoAlpha: 0,
            y: -28,
            scale: 0.98,
            stagger: 0.025,
            duration: 0.16,
            ease: 'power1.in',
            immediateRender: false,
          },
          0.68,
        );
      }
      timeline.fromTo(
        aboutSection,
        {
          y: 56,
          rotationX: 4,
          transformPerspective: 1000,
          autoAlpha: 0,
        },
        {
          y: 0,
          rotationX: 0,
          autoAlpha: 1,
          duration: 0.18,
          ease: 'power2.out',
          immediateRender: false,
        },
        0.82,
      );
    }, scope);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, [prefersReducedMotion, scopeRef]);

  return null;
}

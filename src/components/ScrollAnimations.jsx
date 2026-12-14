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
      const portraitOriginal = select('#hero-portrait-original')[0];
      const portraitSketch = select('#hero-portrait-sketch')[0];
      const technologyItems = select(
        '#hero-tech-icons .hero-tech-item, .hero-tech-label',
      );
      const aboutSection = select('#about');

      if (!hero || !portraitMotion || !portraitOriginal || !portraitSketch) {
        return;
      }

      // Scroll sequence, in order:
      // 1. PORT goes left, FOLIO goes right (0 to 0.32)
      // 2. Icons and labels disappear (0.34 to 0.5)
      // 3. Picture colour ends, black and white structure remains
      //    (0.52 to 0.78)
      // 4. Portrait leaves and About arrives (0.8 to 1)
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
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

      timeline.to(
        portfolioPort,
        {
          x: () => -window.innerWidth * 0.78,
          rotationY: -28,
          rotationZ: -2,
          scale: 0.82,
          autoAlpha: 0,
          duration: 0.32,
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
          duration: 0.32,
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
            scale: 0.95,
            stagger: 0.02,
            duration: 0.16,
            ease: 'power1.in',
            immediateRender: false,
          },
          0.34,
        );
      }

      timeline.fromTo(
        portraitSketch,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.06, immediateRender: false },
        0.52,
      );
      timeline.fromTo(
        portraitOriginal,
        { clipPath: 'inset(0% 0% 0% 0%)', filter: 'saturate(1)' },
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          filter: 'saturate(0)',
          duration: 0.26,
          immediateRender: false,
        },
        0.52,
      );

      timeline.to(
        portraitMotion,
        {
          autoAlpha: 0,
          yPercent: -6,
          duration: 0.2,
          ease: 'power1.in',
          immediateRender: false,
        },
        0.8,
      );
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

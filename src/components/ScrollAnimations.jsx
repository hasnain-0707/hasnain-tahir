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
      const portraitSketchThreshold = select('#portrait-sketch-threshold')[0];
      const technologyItems = select('#hero-tech-icons .hero-tech-item');
      const aboutSection = select('#about');

      if (
        !hero ||
        !portraitMotion ||
        !portraitOriginal ||
        !portraitSketch ||
        !portraitSketchThreshold
      ) {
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
      timeline.fromTo(
        portraitOriginal,
        { autoAlpha: 0.12 },
        { autoAlpha: 1, duration: 0.2, ease: 'none' },
        0.2,
      );
      timeline.fromTo(
        portraitSketch,
        { autoAlpha: 0.9, clipPath: 'inset(0 80% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.3, ease: 'none' },
        0,
      );
      timeline.fromTo(
        portraitSketchThreshold,
        { attr: { exponent: 1.3 } },
        { attr: { exponent: 0.25 }, duration: 0.3, ease: 'none' },
        0,
      );
      timeline.to(
        portraitSketch,
        { autoAlpha: 0.12, duration: 0.2, ease: 'none' },
        0.2,
      );
      timeline.to(
        portraitOriginal,
        { autoAlpha: 0.12, duration: 0.2, ease: 'none' },
        0.6,
      );
      timeline.to(
        portraitSketch,
        { autoAlpha: 0.9, duration: 0.2, ease: 'none' },
        0.6,
      );
      timeline.to(
        portraitSketchThreshold,
        { attr: { exponent: 1.3 }, duration: 0.2, ease: 'none' },
        0.6,
      );
      timeline.to(
        portraitMotion,
        { autoAlpha: 0, yPercent: -4, duration: 0.18, ease: 'power1.in' },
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
        },
        0,
      );
      if (technologyItems.length) {
        timeline.fromTo(
          technologyItems,
          { autoAlpha: 0, y: 18, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            stagger: 0.025,
            duration: 0.12,
            ease: 'power1.out',
          },
          0.04,
        );
        timeline.to(
          technologyItems,
          {
            autoAlpha: 0,
            y: -28,
            scale: 0.98,
            stagger: 0.025,
            duration: 0.16,
            ease: 'power1.in',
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
        },
        0.82,
      );
    }, scope);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, [prefersReducedMotion, scopeRef]);

  return null;
}

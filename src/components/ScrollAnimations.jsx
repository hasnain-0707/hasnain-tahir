'use client';

import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollAnimations({ scopeRef }) {
  const prefersReducedMotion = useReducedMotion();

  // useEffect, not useLayoutEffect: this component sits inside the
  // <main ref={scopeRef}> it animates, and a child's layout effect
  // runs before the parent's ref is attached, so scopeRef.current
  // was still null there and the scroll animation never started.
  useEffect(() => {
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
      const techItems = select('#hero-tech-icons .hero-tech-item');
      const techLabels = select('.hero-tech-label');
      const techContents = select(
        '#hero-tech-icons .hero-tech-item > :not(.hero-tech-particle)',
      );
      const techParticles = select('#hero-tech-icons .hero-tech-particle');
      const aboutSection = select('#about')[0];
      const aboutWord = select('#about-word');
      const meWord = select('#me-word');

      if (!hero || !portraitMotion || !portraitOriginal || !portraitSketch) {
        return;
      }

      // Pin down the finished-intro state before building the
      // timeline. This runs while the opening CSS animations are
      // still playing (portrait clipped away, icons and labels at
      // opacity 0), and GSAP would otherwise record those mid-intro
      // values as the scroll animation's starting point and leave
      // them stuck inline once the intro animations are removed.
      // The CSS intro animations still win over these inline values
      // while they run, so the opening sequence is unchanged.
      gsap.set([portfolioPort, portfolioFolio], { x: 0, autoAlpha: 1 });
      gsap.set(techItems, { y: 0, scale: 1, autoAlpha: 1 });
      gsap.set(techLabels, { y: 0, autoAlpha: 1 });
      gsap.set(techContents, { scale: 1, autoAlpha: 1 });
      gsap.set(techParticles, { autoAlpha: 0 });
      gsap.set(portraitMotion, { yPercent: 0, autoAlpha: 1 });
      gsap.set(portraitOriginal, {
        clipPath: 'inset(0% 0% 0% 0%)',
        filter: 'saturate(1)',
        autoAlpha: 1,
      });
      gsap.set(portraitSketch, { autoAlpha: 0 });

      // Pinned hero, scrubbed with scroll, in order:
      // 1. PORT goes left, FOLIO goes right, both fade (0 to 0.28)
      // 2. Icons rise, then pop into particles (0.3 to 0.6)
      // 3. Portrait colour ends, black and white sketch remains,
      //    then the sketch fades away too (0.62 to 1)
      // Scrolling back up reverses everything.
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: () =>
            `+=${Math.round(window.innerHeight * (window.innerWidth < 640 ? 2.2 : 2.4))}`,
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
          duration: 0.28,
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
          duration: 0.28,
          immediateRender: false,
        },
        0,
      );

      if (techItems.length) {
        // Icons float upward, swelling slightly like balloons.
        timeline.to(
          techItems,
          {
            y: -72,
            scale: 1.08,
            duration: 0.14,
            stagger: 0.012,
            ease: 'power1.out',
            immediateRender: false,
          },
          0.3,
        );
        timeline.to(
          techLabels,
          {
            y: -72,
            autoAlpha: 0,
            duration: 0.14,
            ease: 'power1.out',
            immediateRender: false,
          },
          0.3,
        );
        // The balloon pops: icon and its box vanish at once...
        timeline.to(
          techContents,
          {
            autoAlpha: 0,
            scale: 1.3,
            duration: 0.045,
            stagger: 0.012,
            ease: 'power2.out',
            immediateRender: false,
          },
          0.445,
        );
        timeline.to(
          techItems,
          {
            backgroundColor: 'transparent',
            borderColor: 'transparent',
            duration: 0.045,
            stagger: 0.012,
            immediateRender: false,
          },
          0.445,
        );
        // ...and its particles burst outward and fade.
        timeline.fromTo(
          techParticles,
          { x: 0, y: 0, autoAlpha: 1, scale: 1 },
          {
            x: (index, element) =>
              parseFloat(element.style.getPropertyValue('--px')) || 0,
            y: (index, element) =>
              parseFloat(element.style.getPropertyValue('--py')) || 0,
            autoAlpha: 0,
            scale: 0.2,
            duration: 0.16,
            stagger: { each: 0.0015, from: 'random' },
            ease: 'power2.out',
            immediateRender: false,
          },
          0.445,
        );
      }

      timeline.fromTo(
        portraitSketch,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.06, immediateRender: false },
        0.62,
      );
      timeline.fromTo(
        portraitOriginal,
        { clipPath: 'inset(0% 0% 0% 0%)', filter: 'saturate(1)' },
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          filter: 'saturate(0)',
          duration: 0.2,
          immediateRender: false,
        },
        0.62,
      );
      timeline.to(
        portraitMotion,
        {
          autoAlpha: 0,
          yPercent: -6,
          duration: 0.16,
          ease: 'power1.in',
          immediateRender: false,
        },
        0.84,
      );

      // Then About arrives from the left and me from the right,
      // settling into place as the section scrolls into view.
      if (aboutSection && aboutWord.length && meWord.length) {
        const aboutTimeline = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: aboutSection,
            start: 'top 88%',
            end: 'top 42%',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        aboutTimeline.fromTo(
          aboutWord,
          { x: -140, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 1 },
          0,
        );
        aboutTimeline.fromTo(
          meWord,
          { x: 140, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 1 },
          0,
        );
      }
    }, scope);

    ScrollTrigger.refresh();
    // Recalculate pin positions once images and fonts have loaded.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      context.revert();
    };
  }, [prefersReducedMotion, scopeRef]);

  return null;
}

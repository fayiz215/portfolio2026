import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false
    });
    let rafId;
    const tick = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    lenis.on('scroll', ScrollTrigger.update);

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { y: 54, opacity: 0, clipPath: 'inset(0 0 12% 0)' },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true }
          }
        );
      });

      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        gsap.to(element, {
          yPercent: Number(element.dataset.parallax) || -12,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
        });
      });

      gsap.fromTo('.hero-title .char',
        { yPercent: 120, rotate: 5 },
        { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.035, ease: 'power4.out', delay: 0.18 }
      );
      gsap.fromTo('.hero-kicker, .hero-intro, .hero-cta, .scroll-cue',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.11, ease: 'power3.out', delay: 0.62 }
      );
      gsap.to('.hero-orbit', {
        rotate: 360,
        duration: 38,
        repeat: -1,
        ease: 'none'
      });
      gsap.to('.hero-title', {
        yPercent: 25,
        opacity: 0.22,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 }
      });
      gsap.to('.manifesto-line', {
        xPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 0.7 }
      });
    });

    const handleMagnet = (event) => {
      const button = event.target.closest('[data-magnetic]');
      if (!button) return;
      const bounds = button.getBoundingClientRect();
      const dx = event.clientX - (bounds.left + bounds.width / 2);
      const dy = event.clientY - (bounds.top + bounds.height / 2);
      gsap.to(button, { x: dx * 0.14, y: dy * 0.18, duration: 0.35, ease: 'power3.out' });
    };
    const handleMagnetLeave = (event) => {
      const button = event.target.closest('[data-magnetic]');
      if (button) gsap.to(button, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.4)' });
    };
    document.addEventListener('pointermove', handleMagnet);
    document.addEventListener('pointerout', handleMagnetLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', handleMagnet);
      document.removeEventListener('pointerout', handleMagnetLeave);
      context.revert();
      lenis.destroy();
    };
  }, [enabled]);
}

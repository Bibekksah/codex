"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function AnimationOrchestrator() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const hero = document.querySelector(".hero");
      if (hero) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .fromTo(".hero-monogram", { opacity: 0, y: 8, scale: 0.86 }, { opacity: 1, y: 0, scale: 1, duration: 0.55 })
          .fromTo(".hero-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.5, transformOrigin: "left center" }, "-=0.26")
          .fromTo(".hero-kicker", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.48 }, "-=0.2")
          .fromTo(".hero-title-line > span", { yPercent: 112 }, { yPercent: 0, duration: 0.95, stagger: 0.12, ease: "power3.inOut" }, "-=0.1")
          .fromTo(".hero-intro, .hero-actions, .hero-socials", { opacity: 0, y: 13 }, { opacity: 1, y: 0, duration: 0.58, stagger: 0.12 }, "-=0.48")
          .fromTo(".hero-portrait-wrap", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.15, ease: "power3.inOut" }, "-=1.02")
          .fromTo(".scroll-cue", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.3");
      }

      gsap.utils.toArray<HTMLElement>(".section-heading").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.9,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]")
        .filter((element) => !element.classList.contains("section-heading") && !element.closest(".hero"))
        .forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".about-portrait-frame").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.35,
            delay: 0.12,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
        });
    }, document.body);

    let lenis: Lenis | undefined;
    let ticker: ((time: number) => void) | undefined;
    if (window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) {
      lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        anchors: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      ticker = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      gsap.globalTimeline.resume();
      if (ticker) gsap.ticker.remove(ticker);
      lenis?.destroy();
      context.revert();
      ScrollTrigger.refresh();
      if (ticker) gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return null;
}

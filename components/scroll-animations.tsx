"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.to(".opening-veil", {
        autoAlpha: 0,
        duration: 0.9,
        delay: 0.45,
        ease: "power2.out",
      });

      gsap.fromTo(
        ".opening-logo",
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out", delay: 0.2 },
      );

      gsap.fromTo(
        ".hero-image",
        { scale: 1.08 },
        { scale: 1.015, duration: 1.5, ease: "power2.out", delay: 0.1 },
      );

      const elements = gsap.utils.toArray<HTMLElement>("[data-animate]");
      elements.forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 18, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    });

    return () => context.revert();
  }, []);

  return null;
}

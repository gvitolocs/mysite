import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The page's motion system. Everything here is progressive enhancement: the static HTML is fully
 * visible without this module (no-JS, failed load or reduced motion alike). gsap.matchMedia()
 * reverts every tween when its conditions stop holding, and the surrounding gsap.context()
 * reverts everything on pagehide, so repeated loads never stack triggers.
 */
const motion = gsap.context(() => {
  const mm = gsap.matchMedia();

  mm.add(
    {
      welcome: "(prefers-reduced-motion: no-preference)",
      fine: "(pointer: fine)",
      wide: "(min-width: 1024px)",
    },
    ({ conditions }) => {
      const cond = (conditions ?? {}) as { welcome?: boolean; fine?: boolean; wide?: boolean };
      if (!cond.welcome) return;
      const saveData =
        (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

      // Hero entrance: staggered rise of the .hero-enter elements the head script gated visible.
      if (!saveData) {
        const hero = gsap.utils.toArray<HTMLElement>(".hero-enter");
        if (hero.length) {
          gsap.to(hero, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.09,
            delay: 0.1,
          });
        }
      }

      // Section reveals: one-shot fade-and-rise as each block approaches the viewport.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Staggered groups (lists that read better arriving in sequence).
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      // Image parallax: gentle scrub on feature screenshots, fine pointers and wide screens only.
      if (cond.fine && cond.wide && !saveData) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((wrap) => {
          const img = wrap.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -3.5, scale: 1.06 },
            {
              yPercent: 3.5,
              scale: 1.06,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      }
    },
  );
});

window.addEventListener("pagehide", () => motion.revert(), { once: true });
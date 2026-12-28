import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initLenis(): void {
  if (prefersReducedMotion()) return;

  const lenis = new Lenis({
    autoRaf: false,
    anchors: true,
    respectReducedMotion: true,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

function initHero(): void {
  const headline = document.querySelector<HTMLElement>("[data-hero-headline]");
  const strokes = document.querySelectorAll<SVGGeometryElement>(".monogram-stroke");

  if (prefersReducedMotion()) {
    gsap.set([".hero-copy", "[data-reveal]"], { opacity: 1, y: 0 });
    gsap.set(strokes, { drawSVG: "100%" });
    return;
  }

  if (strokes.length) {
    gsap.set(strokes, { drawSVG: "0%" });
    gsap.to(strokes, {
      drawSVG: "100%",
      duration: 1.4,
      stagger: 0.12,
      ease: "power2.inOut",
    });
  }

  if (!headline) return;

  const split = SplitText.create(headline, {
    type: "lines",
    mask: "lines",
    linesClass: "line",
  });

  gsap.from(split.lines, {
    yPercent: 110,
    duration: 0.9,
    stagger: 0.08,
    ease: "power3.out",
    delay: 0.15,
  });
}

function initReveals(): void {
  const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  if (!items.length) return;

  if (prefersReducedMotion()) {
    gsap.set(items, { opacity: 1, y: 0 });
    return;
  }

  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
    const cards = group.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!cards.length) return;
    gsap.from(cards, {
      opacity: 0,
      y: 32,
      duration: 0.65,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: {
        trigger: group,
        start: "top 82%",
      },
    });
  });

  items.forEach((item) => {
    if (item.closest("[data-stagger]")) return;
    gsap.from(item, {
      opacity: 0,
      y: 28,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 86%",
      },
    });
  });
}

export function initMotion(): void {
  document.documentElement.classList.add("js");
  initLenis();
  initHero();
  initReveals();
}

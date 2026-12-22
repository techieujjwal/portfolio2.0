import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToId(id: string, offset = -84) {
  const element = document.getElementById(id);
  if (!element) return false;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset, duration: 1.15 });
    return true;
  }

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const top = element.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
  return true;
}

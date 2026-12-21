interface GsapBundle {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
}

let loader: Promise<GsapBundle> | null = null;

export function loadGsap(): Promise<GsapBundle> {
  if (!loader) {
    loader = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([g, st]) => {
        const gsap = g.gsap ?? g.default;
        gsap.registerPlugin(st.ScrollTrigger);
        return { gsap, ScrollTrigger: st.ScrollTrigger };
      }
    );
  }
  return loader;
}

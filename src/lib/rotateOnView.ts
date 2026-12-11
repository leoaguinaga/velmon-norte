import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// #9 El ángulo de reposo vive solo en GSAP. Antes se mezclaba con la clase
// rotate-12 de Tailwind (propiedad CSS `rotate`), y GSAP leía un valor que no
// era el real. Ahora las clases de rotación se quitan del marcado.
const REST_ROTATION = 12;
const ACTIVE_OFFSET = 8;

export function initRotateOnView(selector: string) {
    const elements = document.querySelectorAll<HTMLElement>(selector);
    if (!elements.length) return;

    // El ángulo de reposo se aplica siempre, incluso con reduced-motion,
    // para que la forma de la hoja no cambie; solo se omite la animación.
    elements.forEach((el) => gsap.set(el, { rotate: REST_ROTATION }));

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    // Each element gets its own trigger tied to its own position, so they
    // rotate one at a time as the user scrolls past them — not all at once.
    elements.forEach((el) => {
        const activeRotation = REST_ROTATION + ACTIVE_OFFSET;

        ScrollTrigger.create({
            trigger: el,
            start: "top 50%",
            onEnter: () =>
                gsap.to(el, { rotate: activeRotation, duration: 0.5, ease: "power2.out" }),
            onLeaveBack: () =>
                gsap.to(el, { rotate: REST_ROTATION, duration: 0.5, ease: "power2.out" }),
        });
    });
}

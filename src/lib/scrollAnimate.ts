import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);

type Variant = {
    hidden: Record<string, number>;
    shown: Record<string, number>;
};
type Tier = "hero" | "grid";

// Hero: content the user sees once (headings, CTAs, lead images) — can
// breathe a little longer. Grid: repeated items (cards, gallery tiles,
// list rows) — snappier and tightly staggered so they read as one cascade.
const TIER_CONFIG: Record<Tier, { duration: number; ease: string; distance: number }> = {
    hero: { duration: 0.65, ease: "hero-ease", distance: 14 },
    grid: { duration: 0.42, ease: "grid-ease", distance: 10 },
};

// Exit animations run shorter/snappier than entrances so they don't feel
// sluggish when the user is already scrolling away from the element.
const EXIT_DURATION_RATIO = 0.65;

CustomEase.create("hero-ease", "0.16, 1, 0.3, 1");
CustomEase.create("grid-ease", "0.23, 1, 0.32, 1");
CustomEase.create("hero-ease-out", "0.4, 0, 1, 1");
CustomEase.create("grid-ease-out", "0.4, 0, 1, 1");

const EXIT_EASE: Record<Tier, string> = {
    hero: "hero-ease-out",
    grid: "grid-ease-out",
};

function buildVariants(distance: number): Record<string, Variant> {
    return {
        "fade-up": {
            hidden: { opacity: 0, y: distance },
            shown: { opacity: 1, y: 0 },
        },
        "fade-down": {
            hidden: { opacity: 0, y: -distance },
            shown: { opacity: 1, y: 0 },
        },
        "fade-left": {
            hidden: { opacity: 0, x: distance },
            shown: { opacity: 1, x: 0, y: 0 },
        },
        "fade-right": {
            hidden: { opacity: 0, x: -distance },
            shown: { opacity: 1, x: 0, y: 0 },
        },
        "fade": {
            hidden: { opacity: 0 },
            shown: { opacity: 1 },
        },
        "zoom-in": {
            hidden: { opacity: 0, y: distance, scale: 0.97 },
            shown: { opacity: 1, y: 0, scale: 1 },
        },
    };
}

const VARIANTS_BY_TIER: Record<Tier, Record<string, Variant>> = {
    hero: buildVariants(TIER_CONFIG.hero.distance),
    grid: buildVariants(TIER_CONFIG.grid.distance),
};

export function initScrollAnimations(root: ParentNode = document) {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    const setup = () => {
        const elements = root.querySelectorAll<HTMLElement>("[data-animate]");

        elements.forEach((el) => {
            const tier: Tier = el.dataset.animateTier === "grid" ? "grid" : "hero";
            const config = TIER_CONFIG[tier];
            const variants = VARIANTS_BY_TIER[tier];
            const requested = el.dataset.animate ?? "fade-up";
            // #5 Una variante desconocida ya no cae en silencio a fade-up.
            if (!variants[requested]) {
                console.warn(`[scrollAnimate] variante desconocida "${requested}", se usa fade-up`, el);
            }
            const variant = variants[requested] ?? variants["fade-up"];
            const duration = Number(el.dataset.animateDuration ?? config.duration);
            const delay = Number(el.dataset.animateDelay ?? 0);
            const exitDuration = duration * EXIT_DURATION_RATIO;
            const exitEase = EXIT_EASE[tier];

            // Reduced motion: keep the opacity fade (it aids comprehension of
            // content appearing) but drop the transform-based movement.
            const hidden = prefersReducedMotion
                ? { opacity: variant.hidden.opacity ?? 1 }
                : variant.hidden;
            const shown = prefersReducedMotion
                ? { opacity: variant.shown.opacity ?? 1 }
                : variant.shown;

            gsap.set(el, hidden);

            ScrollTrigger.create({
                trigger: el,
                start: el.dataset.animateStart ?? "top 90%",
                onEnter: () => gsap.to(el, { ...shown, duration, delay, ease: config.ease, overwrite: true }),
                onEnterBack: () => gsap.to(el, { ...shown, duration, delay, ease: config.ease, overwrite: true }),
                onLeave: () => gsap.to(el, { ...hidden, duration: exitDuration, ease: exitEase, overwrite: true }),
                onLeaveBack: () => gsap.to(el, { ...hidden, duration: exitDuration, ease: exitEase, overwrite: true }),
            });
        });
    };

    // Wait for images/fonts to settle so layout shifts don't cause
    // ScrollTrigger to compute positions before the layout has settled.
    // Mientras tanto, html.js mantiene los elementos ocultos por CSS (#3),
    // así que no hay un destello de contenido visible antes de la animación.
    if (document.readyState === "complete") {
        setup();
    } else {
        window.addEventListener("load", setup, { once: true });
    }
}

export const reveal = {
  y: 40,
  opacity: 0,
  duration: 1,
  ease: "expo.out",
} as const;

export const revealStagger = 0.08;

export const scrollTriggerDefault = {
  start: "top 85%",
  once: true,
} as const;

export const parallax = {
  start: "top bottom",
  end: "bottom top",
  scrub: 1,
} as const;

export const splitTextReveal = {
  yPercent: 110,
  duration: 1,
  ease: "expo.out",
  stagger: 0.06,
  resizeDebounce: 150,
} as const;

export const magnetic = {
  strength: 0.3,
  duration: 0.4,
  ease: "power3.out",
} as const;

export const cursor = {
  lerp: 0.15,
  hoverScale: 3,
  idleScale: 1,
} as const;

export const heroLoad = {
  /**
   * Transform-only: een clip-path of opacity op het woord stelt de
   * LCP-registratie uit, want de browser telt het element pas als het
   * onvervormd geschilderd is. De maskering komt van .hero-heading-word,
   * dat overflow: hidden heeft.
   *
   * 140: het masker loopt .3em onder de regel door (zie globals.css), dus bij
   * 110 piepte de bovenkant van het woord er in de beginstand nog onderuit.
   */
  word: {
    yPercent: 140,
    duration: 0.72,
    ease: "expo.out",
    stagger: 0.04,
    /** De accentregel start net na de rest van de kop. */
    accentDelay: 0.08,
  },
  video: {
    opacity: 1,
    scale: 0.96,
    duration: 0.65,
    ease: "expo.out",
  },
  /** Entree van de hero-floaters (targets: .hero-floater__inner). */
  layer: {
    opacity: 0,
    y: 24,
    scale: 0.94,
    stagger: 0.08,
    duration: 0.9,
    ease: "expo.out",
  },
  scrollIndicator: {
    opacity: 0,
    duration: 0.28,
    ease: "power2.out",
  },
} as const;

/**
 * Apple-zoom van de hero: één scrub-timeline op de .hero-height-new wrapper.
 * Het videoframe groeit van 48vw x 27vw naar het volledige scherm; kop,
 * floaters en scroll-hint maken in de eerste helft plaats. Alles ease "none",
 * zodat de beweging exact de scrollpositie volgt.
 *
 * Onder 768px en bij prefers-reduced-motion draait deze timeline niet; de
 * wrapper valt dan via CSS terug op height: auto.
 */
export const heroZoom = {
  desktopQuery: "(min-width: 768px)",
  ease: "none",
  trigger: {
    start: "top top",
    end: "+=120%",
    scrub: 1,
    pin: false,
    invalidateOnRefresh: true,
  },
  video: {
    fromClip: "inset(0% 0% 0% 0% round 24px)",
    toClip: "inset(0% 0% 0% 0% round 0px)",
    fromWidth: "48vw",
    toWidth: "100vw",
    fromHeight: "27vw",
    toHeight: "100vh",
    duration: 1,
  },
  /** Klaar op 0.45. */
  heading: {
    y: -60,
    duration: 0.45,
  },
  /** Drie lagen (arc + twee kaarten), stagger 0.04: de laatste start op 0.08 en is klaar op 0.36. */
  floaters: {
    scale: 0.92,
    stagger: 0.04,
    duration: 0.28,
  },
  /** Klaar op 0.1. */
  scrollIndicator: {
    duration: 0.1,
  },
} as const;

export const heroMouse = {
  minWidth: 1024,
  maxOffset: 18,
  duration: 0.8,
  ease: "power2.out",
} as const;

export const statementMotion = {
  triggerStart: "top 75%",
  line: {
    yPercent: 100,
    clipPath: "inset(0 0 100% 0)",
    duration: 1,
    ease: "expo.out",
    stagger: 0.08,
  },
  floating: {
    speed: 0.2,
    yPercent: -20,
    scrub: 1,
    start: "top bottom",
    end: "bottom top",
  },
} as const;

export const statsMotion = {
  triggerStart: "top 75%",
  count: {
    duration: 1.6,
    ease: "power2.out",
  },
  divider: {
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.1,
  },
} as const;

export const serviceMotion = {
  desktopQuery: "(min-width: 1024px)",
  mobileQuery: "(max-width: 1023px)",
  activeStart: "top center",
  activeEnd: "bottom center",
  lineBase: {
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  },
  lineColor: {
    start: "top 75%",
    end: "bottom 25%",
    scrub: 1,
  },
  mobileReveal: {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    start: "top 85%",
  },
} as const;

export const pageHeroMotion = {
  /** Sub-regel onder de H1; de woordreveal zelf komt uit splitTextReveal. */
  intro: {
    y: 20,
    duration: 0.9,
    delay: 0.4,
    ease: "expo.out",
  },
  /** Parallax-diepte van de decoratieve vormen. */
  decorMultiplier: -48,
  hint: {
    /** Verdwijnt zodra er meer dan 8% van de viewport gescrold is. */
    startFactor: 0.08,
    duration: 0.35,
  },
} as const;

/**
 * Dienst-landingspagina's: zelfde reveal als bento en cases. De query laat
 * gsap.matchMedia de animatie overslaan bij prefers-reduced-motion.
 */
export const landingMotion = {
  query: "(prefers-reduced-motion: no-preference)",
  triggerStart: "top 85%",
  /** Hero speelt bij page load, na de paginatransitie. */
  loadDelay: 0.15,
  y: 24,
  duration: 0.7,
  ease: "power2.out",
  stagger: 0.08,
} as const;

/** Cases op de homepage: gepinde stapel waarin de scroll de open rij kiest. */
export const caseAccordionMotion = {
  /** Pin alleen op desktop en zonder reduced motion; anders een gewone accordion. */
  pinQuery: "(min-width: 992px) and (prefers-reduced-motion: no-preference)",
  /** Onder dit aantal cases is een gepinde stapel vooral lege scroll: dan geen pin. */
  pinMinCases: 3,
  /** Afstand van de stapel tot de bovenrand tijdens de pin, als deel van de viewport. */
  pinOffset: 0.08,
  /** Scrollafstand per case, als deel van de viewporthoogte. */
  scrollPerCase: 0.6,
  clickScrollDuration: 0.9,
} as const;

export const caseStackMotion = {
  /** Onder 900px vervalt de stack; de kaarten worden een gewone lijst. */
  stackQuery: "(min-width: 900px)",
  listQuery: "(max-width: 899px)",
  /** Wegschalen van de kaart die blijft plakken terwijl de volgende eroverheen komt. */
  outgoing: {
    scale: 0.92,
    yPercent: -4,
    brightness: 0.55,
    start: "top bottom",
    end: "top top",
  },
  /** Mobiele fallback-reveal. */
  listReveal: {
    y: 40,
    duration: 0.8,
    ease: "expo.out",
    start: "top 85%",
  },
} as const;

export const testimonialMotion = {
  triggerStart: "top 80%",
  y: 28,
  duration: 0.9,
  ease: "power2.out",
  stagger: 0.08,
} as const;

export const ctaMotion = {
  triggerStart: "top 80%",
  surfaceDuration: 1.2,
  surfaceEase: "expo.out",
  copyY: 24,
  copyDuration: 0.9,
  copyEase: "power2.out",
  copyDelay: 0.15,
  copyStagger: 0.08,
  decorYPercent: -18,
  decorStart: "top bottom",
  decorEnd: "bottom top",
  decorScrub: 1,
} as const;

export const footerMotion = {
  triggerStart: "top 88%",
  columnY: 28,
  columnDuration: 0.8,
  columnEase: "power2.out",
  columnStagger: 0.06,
} as const;

export const webflowEaseMap = {
  ease: "power1.inOut",
  easeOut: "power2.out",
  outQuad: "power2.out",
  outQuart: "power4.out",
  outExpo: "expo.out",
} as const;

export const statsCardsMotion = {
  desktopQuery: "(min-width: 768px)",
  mobileQuery: "(max-width: 767px)",
  triggerStart: "top 88%",
  /** Ruststand per kaart, ook als --rest-rotate op het element gezet. */
  restRotate: [-1.5, 1, -2, 2.5],
  desktop: {
    x: 180,
    y: 60,
    rotate: 10,
    duration: 1.2,
    ease: "expo.out",
  },
  mobile: {
    y: 40,
    duration: 0.9,
    ease: "expo.out",
  },
} as const;

export const servicesBentoMotion = {
  triggerStart: "top 85%",
  /** Homepage-bento: vijf kaarten, één batch-reveal. */
  reveal: {
    y: 24,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.08,
  },
  card: {
    y: 50,
    duration: 1,
    ease: "expo.out",
  },
  /** Interne visual-animatie start iets na de kaartreveal. */
  innerDelay: 0.2,
  /** Lijnen van icoon en illustratie tekenen zich per kaart. */
  draw: {
    duration: 1.1,
    ease: "power2.inOut",
    stagger: 0.08,
  },
  platformParallax: {
    travel: 26,
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  },
} as const;

export const navShrink = {
  desktopQuery: "(min-width: 768px)",
  /** Scrollpositie in px waarna de nav krimpt. */
  start: 400,
  duration: 0.4,
  ease: "power2.out",
  /** Ontwerpbreedte van de nav-shell in ruststand. */
  shellWidth: "41.25rem",
} as const;

/**
 * Twee tracks door hetzelfde proces. Eén scrub-timeline over de stage; de
 * agenttrack loopt `agentLead` keer zo snel en is dus al rond een derde van de
 * scroll klaar, terwijl de handmatige track pas aan het eind aankomt. De klokken
 * tonen wel de echte tussenstanden.
 */
export const speedTracksMotion = {
  trigger: {
    start: "top 75%",
    end: "bottom 45%",
    scrub: 0.6,
  },
  agentLead: 3.2,
} as const;

/**
 * Projectfases: de lijn vult met de scroll en kiest zo de actieve fase, plus
 * een eenmalige reveal van de nodes en de wissel van het detailvlak.
 */
export const phasesMotion = {
  /** Horizontaal en gepind; eronder verticaal zonder pin. */
  horizontalQuery: "(min-width: 1024px)",
  verticalQuery: "(max-width: 1023px)",
  /** Gepinde scrollafstand per stap tussen twee nodes, als deel van de viewporthoogte. */
  scrollPerPhase: 0.25,
  scrub: 0.6,
  /** Verticaal: een node is bereikt zodra zijn midden deze hoogte in het scherm passeert. */
  readingLine: "60%",
  clickScrollDuration: 0.9,
  triggerStart: "top 70%",
  step: {
    y: 24,
    duration: 0.8,
    ease: "expo.out",
    stagger: 0.07,
  },
  swap: {
    y: 8,
    duration: 0.35,
    ease: [0.16, 1, 0.3, 1],
  },
} as const;

export const stickyCtaMotion = {
  desktopQuery: "(min-width: 768px)",
  y: 60,
  duration: 0.6,
  ease: "expo.out",
  /** Een zone bepaalt de tekst zolang hij het midden van het scherm raakt. */
  zoneStart: "top center",
  zoneEnd: "bottom center",
  label: {
    travel: 12,
    duration: 0.3,
  },
  width: {
    duration: 0.3,
    ease: "power2.out",
  },
} as const;

export const heroScrollIndicator = {
  /** Verdwijnt voorbij 60vh, zodat hij de floating CTA niet overlapt. */
  startFactor: 0.6,
  duration: 0.3,
} as const;

export const certificationBarMotion = {
  triggerStart: "top 88%",
  y: 20,
  duration: 0.7,
  ease: "expo.out",
  stagger: 0.06,
} as const;

export const agentFlowMotion = {
  horizontalQuery: "(min-width: 768px)",
  triggerStart: "top 85%",
  stagger: 0.15,
  node: {
    y: 16,
    duration: 0.5,
    ease: "expo.out",
  },
  line: {
    duration: 0.5,
    ease: "power2.out",
  },
} as const;


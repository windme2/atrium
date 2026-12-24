/**
 * Interface strings (buttons, labels, headings that live in components). Long-form copy such as
 * services, process, FAQ and the studio page lives in `src/data/studio-content.ts` and `content.th.ts`.
 * Strings with {placeholders} are filled in with `fmt` so they can cross the server/client boundary.
 */
export const en = {
  langName: "English",
  langGroup: "Language",
  switchTo: "Switch language to {language}",
  languages: { en: "English", th: "Thai" } as Record<string, string>,
  skip: "Skip to content",
  hours: "Mon–Fri, 09:00–18:00",
  responseSla: "2 business days",
  studioLocation: "Bangkok, Thailand",
  backToTop: "Back to top",

  meta: {
    homeTitle: "Atrium | Architectural Interior Design Studio",
    description:
      "Atrium is an architectural interior design studio crafting minimalist workspaces, hospitality venues and private residences from raw concrete, natural timber and calibrated light.",
    notFound: "Page not found",
    pages: {
      projects: { title: "Projects", description: "Explore Atrium interiors for homes, workplaces, restaurants and exhibitions." },
      services: {
        title: "Services",
        description: "Spatial architecture, lighting and acoustics, bespoke furniture and end-to-end delivery from Atrium.",
      },
      materials: {
        title: "Materials",
        description: "Explore concrete, oak, steel and wool in Atrium interiors, with finish and care notes.",
      },
      studio: {
        title: "Studio",
        description: "Meet Atrium, an interior design studio in Bangkok, Thailand: our story, principles, craft workshops and studios.",
      },
      contact: { title: "Contact", description: "Contact Atrium and prepare a project brief with your saved spaces." },
      privacy: {
        title: "Privacy Policy",
        description: "How Atrium collects, uses and protects personal data under Thailand’s Personal Data Protection Act B.E. 2562 (PDPA).",
      },
      terms: { title: "Terms of Service", description: "The terms that apply when you use the Atrium website." },
    },
  },

  nav: {
    "/projects": "Projects",
    "/services": "Services",
    "/materials": "Materials",
    "/studio": "Studio",
    "/contact": "Contact",
  } as Record<string, string>,

  navbar: {
    primary: "Primary",
    mobile: "Mobile",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    start: "Start a project",
    email: "Email",
    studio: "Studio",
    hoursLabel: "Hours",
  },

  footer: {
    blurb:
      "Interior design studio based in Bangkok, Thailand. We design homes, workplaces and restaurants around natural light, tactile materials and the routines of everyday life.",
    explore: "Explore",
    connect: "Connect",
    footerNav: "Footer",
    social: "Social media",
    legal: "Legal",
    interiorDesign: "INTERIOR DESIGN",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },

  hero: {
    region: "Featured interiors",
    eyebrow: "Interior design studio",
    headline: "Quiet spaces\nLasting form",
    sub: "Homes, workplaces and restaurants in Bangkok, shaped by natural light and honest materials.",
    cta: "Explore projects",
    group: "Featured projects",
    show: "Show {name}",
    prev: "Previous project",
    next: "Next project",
  },

  collection: {
    savedProjects: "Saved projects",
    savedCount: "Saved projects ({count})",
    atriumSaved: "Atrium / {count} saved",
    close: "Close saved projects",
    withItems: "These projects will be included as inspiration in your brief.",
    empty: "Tap the bookmark on a project to keep it here for your brief.",
    start: "Start a project",
    explore: "Explore projects",
    save: "Save {name}",
    saveTitle: "Save project",
    removeTitle: "Remove from saved projects",
  },

  drawer: {
    close: "Close monograph",
    viewFull: "View full project",
    start: "Start a project",
  },

  spaces: {
    allProjects: "All projects",
    filterLabel: "Filter spaces by type",
    sqm: "{area} SQM",
    filters: { ALL: "ALL", WORKSPACE: "WORKSPACE", RESIDENTIAL: "RESIDENTIAL", HOSPITALITY: "HOSPITALITY", EXHIBITION: "EXHIBITION" },
  },

  project: {
    notFound: "Project not found",
    aiNote: "AI concept visualisation",
    facts: {
      year: "YEAR",
      type: "TYPE",
      area: "AREA",
      location: "LOCATION",
      lighting: "LIGHTING",
      delivery: "DELIVERY",
      buildTime: "BUILD TIME",
    },
    glance: "At a glance",
    contextEyebrow: "01 · Context & direction",
    challenge: "The challenge",
    insight: "Spatial insight",
    concept: "Architectural concept",
    siteNotes: "On-site design notes",
    visualEyebrow: "02 · Visual direction & moodboard",
    samples: "Tactile material samples",
    colourEyebrow: "03 · Color & surface system",
    flowEyebrow: "04 · Spatial flow spotlight",
    detailsEyebrow: "05 · Details of the space",
    engineeringEyebrow: "Engineering & performance",
    outcome: "Outcome & impact",
    delivered: "Delivered in {duration} · {location}",
    built: "Built in {duration} · {location}",
    similar: "Planning something similar?",
    start: "Start a project",
    more: "More projects",
  },

  disciplines: {
    intro: "Three integrated practices under one roof, so architecture, light and furniture are resolved together from day one.",
    discuss: "Discuss your scope",
    tablist: "Studio services",
    idealFor: "Ideal for",
    included: "What’s included",
    inquire: "Inquire about this service",
    seeWork: "See completed work",
  },

  process: {
    select: "Select a stage to view deliverables",
    viewing: "Viewing details",
    viewStage: "View stage · {timeline}",
    stageOf: "Stage {n} of {total} · {title}",
    prev: "Previous stage",
    next: "Next stage",
    timeline: "TYPICAL TIMELINE",
    deliverables: "DELIVERABLES",
  },

  materials: {
    viewAll: "View materials",
    specs: "Material specifications",
    sample: "Sample {hex}",
    origin: "Origin",
    finish: "Finish",
    acoustics: "Acoustics",
    care: "Care",
  },

  studioPreview: {
    meet: "Meet the studio",
    imageAlt: "Ceramics displayed beneath a skylight in an Atrium exhibition space",
  },

  studioPage: {
    principles: "Principles",
    howWeWork: "How we work",
    craftEyebrow: "Craft & workshops",
    craftTitle: "Tested in light before it reaches site",
    recognitionEyebrow: "Selected recognition",
    recognitionTitle: "Press & awards",
    studioEyebrow: "Studio",
    reach: "We work across Southeast Asia and take on selected projects elsewhere.",
    sectors: "Sectors",
    headStudio: "Head studio",
    nextSteps: "Next steps",
    seeProjects: "See {count} selected projects, or tell us about yours.",
    viewProjects: "View projects",
    contactUs: "Contact {name}",
  },

  servicesPage: {
    cta: "Start a project",
    nextStep: "Next step",
    ready: "Ready to discuss scope, timeline and budget?",
  },

  faq: { eyebrow: "FAQ", heading: "Before you get in touch" },

  contact: {
    briefTitle: "Atrium: Project brief",
    inspiration: "Inspiration: ",
    email: "EMAIL",
    studio: "STUDIO",
    hours: "HOURS",
    received: "Inquiry received.",
    thanks: "Thank you. A studio principal will reply within {sla}.",
    another: "SEND ANOTHER BRIEF",
    attached: "Inspiration attached",
    name: "NAME",
    namePlaceholder: "Your full name",
    emailLabel: "EMAIL",
    emailPlaceholder: "name@company.com",
    projectType: "PROJECT TYPE",
    selectType: "Select a type",
    area: "ESTIMATED AREA (SQM)",
    areaPlaceholder: "e.g. 250",
    note: "BRIEF NOTE",
    notePlaceholder: "Location, timeline, ambitions.",
    sending: "SENDING…",
    submit: "SUBMIT INQUIRY",
    preview: "PREVIEW INQUIRY",
    demo: "Demo form. Nothing is sent or stored; your preview stays in this browser.",
    download: "Download brief",
    error: "Something went wrong. Please email {email}.",
    consentBefore: "By submitting, you agree that Atrium may use these details to respond to your enquiry, as described in our ",
    consentMid: " (PDPA) and ",
    consentAfter: ".",
  },

  legalPage: {
    eyebrow: "Legal · Last updated {date}",
    updated: "22 December 2026",
    titles: { "/privacy": "Privacy Policy", "/terms": "Terms of Service" } as Record<string, string>,
    docs: "Legal documents",
    onThisPage: "On this page",
    notice: "",
  },

  notFound: {
    code: "Error 404",
    title: "This room isn’t on the plan.",
    body: "The page you’re looking for has moved or never existed. Try one of our projects instead.",
    projects: "View projects",
    home: "Back to home",
  },

  error: {
    eyebrow: "Something went wrong",
    title: "We couldn’t load this page.",
    body: "Please try again. If the problem continues, return to the home page.",
    retry: "Try again",
    home: "Home",
  },
};

export type Dictionary = typeof en;

// lib/data/home-content.ts
// Home page copy, approved by Mario on 2026-12-21 (approval A5, decision D100).
// Source of every line: .project/design/home-2026-12-21/copy-es-en.md and the
// mock next to it. Add no figure, client name or claim that is not there.
import type { LanguageKey } from "@/lib/i18n";

export interface HomeCaseStudy {
  /** Matches an id in lib/data/projects.ts, which supplies image and URL */
  id: string;
  kicker: string;
  title: string;
  description: string;
  imageAlt: string;
}

export interface HomeContent {
  nav: {
    label: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    services: string;
    caseStudies: string;
    blog: string;
    contact: string;
  };
  bookCall: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    seeCases: string;
    facts: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    pillars: { title: string; description: string }[];
    priceLabels: { menu: string; website: string; store: string };
    quoteLabel: string;
    quoteValue: string;
    link: string;
  };
  cases: {
    eyebrow: string;
    title: string;
    featured: HomeCaseStudy & {
      stats: { value: string; label: string }[];
      link: string;
    };
    items: HomeCaseStudy[];
  };
  how: {
    eyebrow: string;
    title: string;
    steps: { title: string; description: string }[];
    closing: string;
  };
  founder: {
    eyebrow: string;
    title: string;
    body: string;
    facts: string[];
    link: string;
    photoAlt: string;
  };
  blog: { eyebrow: string; description: string; link: string };
  contact: { title: string; lead: string };
  footer: { tagline: string; site: string; contact: string };
}

export const homeContent: Record<LanguageKey, HomeContent> = {
  es: {
    nav: {
      label: "Principal",
      menu: "Menú",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      services: "Servicios",
      caseStudies: "Casos de estudio",
      blog: "Blog",
      contact: "Contacto",
    },
    bookCall: "Agenda una llamada",
    hero: {
      eyebrow: "Estudio digital · Las Marías, Puerto Rico",
      title: "Soluciones digitales con raíces taínas",
      lead: "Ingeniería de IA, desarrollo web, producción de video y adiestramiento para negocios de Puerto Rico que quieren vender, enseñar y servir mejor en línea.",
      seeCases: "Ver casos de estudio",
      facts: [
        "Hecho con orgullo en Borikén",
        "Español e inglés",
        "Más de 25 años de ingeniería",
      ],
    },
    services: {
      eyebrow: "Lo que hacemos",
      title: "Cuatro pilares, un estudio",
      pillars: [
        {
          title: "Ingeniería de IA",
          description:
            "Funciones con IA y desarrollo con agentes: desde validadores por visión hasta entregas coordinadas por varios agentes.",
        },
        {
          title: "Desarrollo web",
          description:
            "Sitios, tiendas en línea y plataformas SaaS con Next.js y TypeScript, hechos para cargar rápido y ser accesibles.",
        },
        {
          title: "Producción de video",
          description:
            "De material crudo a película publicada: transcripción, gráficos investigados y edición programática.",
        },
        {
          title: "Adiestramiento y educación",
          description:
            "Adiestramiento corporativo en accesibilidad y programas comunitarios de alfabetización digital, en español e inglés.",
        },
      ],
      priceLabels: {
        menu: "Menú digital y QR",
        website: "Sitio web profesional",
        store: "Tienda e-commerce",
      },
      quoteLabel: "Video y adiestramiento",
      quoteValue: "por cotización",
      link: "Ver servicios y precios →",
    },
    cases: {
      eyebrow: "Casos de estudio",
      title: "Trabajo que está en producción",
      featured: {
        id: "cafe-papamin",
        kicker: "E-commerce · Café Papamín, San Sebastián",
        title:
          "De pedidos por ATH Móvil y WhatsApp a una tienda que cobra con tarjeta y PayPal",
        description:
          "Tienda bilingüe con motor de envíos a Puerto Rico, Estados Unidos continental y Hawái y Alaska. Cobra con tarjeta desde agosto de 2026 y con PayPal desde noviembre de 2026.",
        imageAlt:
          "Página de inicio de cafepapamin.com, con una taza de café y bolsas de Café Papamín",
        stats: [
          { value: "+124%", label: "impresiones en Google en 6 meses" },
          { value: "+105%", label: "clics en Google en 6 meses" },
        ],
        link: "Leer el caso completo →",
      },
      items: [
        {
          id: "dinamico-menu",
          kicker: "Producto propio",
          title: "Dinamico.menu",
          description:
            "Menús digitales para food trucks y kioscos de Puerto Rico, con códigos QR y pedidos en tiempo real.",
          imageAlt:
            "Página de inicio de dinamico.menu, con el titular «Tu menú digital para el chinchorreo»",
        },
        {
          id: "gespervis-school",
          kicker: "Educación",
          title: "Gespervis",
          description:
            "Plataforma de educación en lenguaje de señas, con salones virtuales en vivo y un validador de señas con IA.",
          imageAlt:
            "Página de inicio de gespervis.com, con el titular «Domina ASL con contexto puertorriqueño»",
        },
        {
          id: "pabellon-fama-deporte",
          kicker: "Patrimonio cultural",
          title: "Pabellón de la Fama del Deporte Humacaeño",
          description:
            "Museo digital con directorio de exaltados, tour virtual 360° y entrevistas en video.",
          imageAlt:
            "Página de inicio del Pabellón de la Fama del Deporte Humacaeño, con botones para ver exaltados y visitar el museo",
        },
        {
          id: "video-produccion",
          kicker: "Video",
          title: "Entrevistas del Pabellón",
          description:
            "De video de celular a película publicada en YouTube, con una línea de producción asistida por IA.",
          imageAlt:
            "Portada de la entrevista a Rafa Ocasio, exaltado del Pabellón, con su retrato",
        },
      ],
    },
    how: {
      eyebrow: "Cómo trabajamos",
      title: "Agentes de IA que construyen, una persona que responde",
      steps: [
        {
          title: "Propuesta clara",
          description: "Alcance, precio y fechas por escrito antes de empezar.",
        },
        {
          title: "Construcción con agentes de IA",
          description:
            "Un sistema propio coordina a los agentes. Cada entrega pasa por revisión humana antes de salir.",
        },
        {
          title: "Entrega verificada",
          description:
            "Nada se publica sin pasar las pruebas, la compilación y la revisión de accesibilidad.",
        },
      ],
      closing:
        "Cada cifra de este sitio tiene un registro que la respalda. Si no hay registro, la cifra no se publica.",
    },
    founder: {
      eyebrow: "Quién está detrás",
      title: "Mario Rafael Ayala, fundador",
      body: "Más de 25 años en ingeniería de software, entre ellos Disney Parks (noviembre de 2015 a septiembre de 2021) y Office Depot. Fundó Nitaíno Digital en enero de 2026 para traer esa disciplina a los negocios de la isla.",
      facts: [
        "Maestría en Ciencias de Cómputos, Magna Cum Laude",
        "Veterano de la Marina de EE. UU.",
        "Bilingüe",
      ],
      link: "Perfil en LinkedIn →",
      photoAlt: "Mario Rafael Ayala, fundador de Nitaíno Digital",
    },
    blog: {
      eyebrow: "Del blog",
      description:
        "Artículos en español e inglés sobre lo que aprendemos construyendo con agentes de IA.",
      link: "Ver todos los artículos",
    },
    contact: {
      title: "Hablemos de tu proyecto",
      lead: "Cuéntanos qué necesitas. La primera llamada es para entender tu negocio y decirte con claridad si podemos ayudar.",
    },
    footer: {
      tagline: "Soluciones digitales con raíces taínas. Las Marías, Puerto Rico.",
      site: "Sitio",
      contact: "Contacto",
    },
  },
  en: {
    nav: {
      label: "Main",
      menu: "Menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      services: "Services",
      caseStudies: "Case studies",
      blog: "Blog",
      contact: "Contact",
    },
    bookCall: "Book a call",
    hero: {
      eyebrow: "Digital studio · Las Marías, Puerto Rico",
      title: "Digital solutions rooted in heritage",
      lead: "AI engineering, web development, video production and training for Puerto Rico businesses that want to sell, teach and serve better online.",
      seeCases: "See case studies",
      facts: [
        "Crafted with pride in Puerto Rico",
        "Spanish and English",
        "25+ years of engineering",
      ],
    },
    services: {
      eyebrow: "What we do",
      title: "Four pillars, one studio",
      pillars: [
        {
          title: "AI engineering",
          description:
            "AI-powered features and agent-based development: from vision-based validators to deliveries coordinated across several agents.",
        },
        {
          title: "Web development",
          description:
            "Websites, online stores and SaaS platforms with Next.js and TypeScript, built to load fast and be accessible.",
        },
        {
          title: "Video production",
          description:
            "From raw footage to published film: transcription, researched graphics and programmatic editing.",
        },
        {
          title: "Training and education",
          description:
            "Corporate accessibility training and community digital-literacy programs, in Spanish and English.",
        },
      ],
      priceLabels: {
        menu: "Digital menu and QR",
        website: "Professional website",
        store: "E-commerce store",
      },
      quoteLabel: "Video and training",
      quoteValue: "by quote",
      link: "See services and pricing →",
    },
    cases: {
      eyebrow: "Case studies",
      title: "Work that is in production",
      featured: {
        id: "cafe-papamin",
        kicker: "E-commerce · Café Papamín, San Sebastián",
        title:
          "From orders by ATH Móvil and WhatsApp to a store that takes cards and PayPal",
        description:
          "Bilingual store with a shipping engine for Puerto Rico, the US mainland, and Hawaii and Alaska. It has taken cards since August 2026 and PayPal since November 2026.",
        imageAlt:
          "Home page of cafepapamin.com, with a cup of coffee and bags of Café Papamín",
        stats: [
          { value: "+124%", label: "Google impressions in 6 months" },
          { value: "+105%", label: "Google clicks in 6 months" },
        ],
        link: "Read the full case →",
      },
      items: [
        {
          id: "dinamico-menu",
          kicker: "Own product",
          title: "Dinamico.menu",
          description:
            "Digital menus for Puerto Rico's food trucks and kioscos, with QR codes and real-time orders.",
          imageAlt:
            "Home page of dinamico.menu, with the Spanish headline “Tu menú digital para el chinchorreo”",
        },
        {
          id: "gespervis-school",
          kicker: "Education",
          title: "Gespervis",
          description:
            "Sign-language education platform with live virtual classrooms and an AI sign validator.",
          imageAlt:
            "Home page of gespervis.com, with the Spanish headline “Domina ASL con contexto puertorriqueño”",
        },
        {
          id: "pabellon-fama-deporte",
          kicker: "Cultural heritage",
          title: "Pabellón de la Fama del Deporte Humacaeño",
          description:
            "Digital museum with a directory of inductees, a 360° virtual tour and video interviews.",
          imageAlt:
            "Home page of the Pabellón de la Fama del Deporte Humacaeño, with buttons to see inductees and visit the museum",
        },
        {
          id: "video-produccion",
          kicker: "Video",
          title: "Pabellón interviews",
          description:
            "From phone footage to a film published on YouTube, through an AI-assisted production line.",
          imageAlt:
            "Cover of the interview with Rafa Ocasio, a Pabellón inductee, with his portrait",
        },
      ],
    },
    how: {
      eyebrow: "How we work",
      title: "AI agents that build, a person who answers",
      steps: [
        {
          title: "A clear proposal",
          description: "Scope, price and dates in writing before we start.",
        },
        {
          title: "Built with AI agents",
          description:
            "Our own system coordinates the agents. Every delivery goes through human review before it ships.",
        },
        {
          title: "Verified delivery",
          description:
            "Nothing is published until it passes the tests, the build and the accessibility review.",
        },
      ],
      closing:
        "Every figure on this site has a record behind it. If there is no record, the figure is not published.",
    },
    founder: {
      eyebrow: "Who is behind it",
      title: "Mario Rafael Ayala, founder",
      body: "More than 25 years in software engineering, including Disney Parks (November 2015 to September 2021) and Office Depot. He founded Nitaíno Digital in January 2026 to bring that discipline to the island's businesses.",
      facts: [
        "MS in Computer Science, Magna Cum Laude",
        "US Navy veteran",
        "Bilingual",
      ],
      link: "LinkedIn profile →",
      photoAlt: "Mario Rafael Ayala, founder of Nitaíno Digital",
    },
    blog: {
      eyebrow: "From the blog",
      description:
        "Articles in Spanish and English about what we learn building with AI agents.",
      link: "See all articles",
    },
    contact: {
      title: "Let's talk about your project",
      lead: "Tell us what you need. The first call is to understand your business and tell you clearly whether we can help.",
    },
    footer: {
      tagline: "Digital solutions rooted in heritage. Las Marías, Puerto Rico.",
      site: "Site",
      contact: "Contact",
    },
  },
};

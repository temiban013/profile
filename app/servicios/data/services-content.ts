import type { ServicesContent } from "../types";

/**
 * Starting price of each service in USD, or "quote". The /servicios cards, the
 * home page strip and the structured data all read these (D102).
 */
const servicePrices = {
  "professional-website": 2500,
  ecommerce: "quote",
  "digital-menu": 800,
  "google-business": 500,
  "video-production": "quote",
  "training-education": "quote",
  "ai-customer-service": "quote",
} as const;

export const servicesContentES: ServicesContent = {
  hero: {
    headline: "Tu Negocio Merece Más Que Solo una Página de Facebook",
    subheadline:
      "Los turistas buscan en Google dónde comer. ¿Pueden encontrar tu negocio?",
    cta: "Descubre Cómo Te Encuentran Los Turistas",
  },
  problem: {
    title: "El Problema con Depender Solo de Facebook",
    painPoints: [
      {
        title: "Los Turistas No Te Ven",
        description:
          "Los visitantes buscan en Google, no en Facebook.",
        icon: "eye-off",
      },
      {
        title: "Facebook Controla Tu Alcance",
        description:
          "Los cambios de algoritmo pueden hacer que tu contenido desaparezca de la noche a la mañana.",
        icon: "lock",
      },
      {
        title: "No Eres Dueño de Tu Presencia",
        description:
          "Si Facebook cierra tu página, pierdes todo. Tu sitio web es tuyo para siempre.",
        icon: "home-question",
      },
    ],
  },
  solution: {
    title: "Una Presencia Web Que Trabaja Para Ti 24/7",
  },
  services: {
    title: "Soluciones Web Para Negocios Puertorriqueños",
    offerings: [
      {
        id: "professional-website",
        name: "Sitio Web Profesional",
        description:
          "Diseño personalizado que refleja tu marca. Mobile-responsive con SEO básico incluido.",
        price: servicePrices["professional-website"],
        features: [
          "Diseño personalizado",
          "Mobile-responsive",
          "SEO básico incluido",
          "Asistencia con hosting",
        ],
        icon: "globe",
      },
      {
        id: "ecommerce",
        name: "Tienda E-Commerce",
        description:
          "Vende en línea 24/7 con procesamiento de pagos y gestión de inventario.",
        price: servicePrices.ecommerce,
        features: [
          "Vende 24/7 en línea",
          "Procesamiento de pagos (tarjeta y PayPal)",
          "Gestión de inventario",
          "Integraciones de envío",
        ],
        icon: "shopping-cart",
      },
      {
        id: "digital-menu",
        name: "Menú Digital & QR",
        description:
          "Menús digitales hermosos con actualizaciones fáciles y soporte multilingüe.",
        price: servicePrices["digital-menu"],
        features: [
          "Menús digitales hermosos",
          "Actualizaciones fáciles",
          "Soporte multilingüe",
          "Analíticas de artículos populares",
        ],
        icon: "qr-code",
      },
      {
        id: "google-business",
        name: "Google Business Optimization",
        description:
          "Reclama y optimiza tu listado con gestión de fotos y estrategia de reseñas.",
        price: servicePrices["google-business"],
        features: [
          "Reclamar y optimizar listado",
          "Optimización de fotos",
          "Estrategia de gestión de reseñas",
          "Configuración de SEO local",
        ],
        icon: "map-pin",
      },
      {
        id: "video-production",
        name: "Producción de Video",
        description:
          "De material crudo a película publicada: transcripción con IA, gráficos investigados y edición programática.",
        price: servicePrices["video-production"],
        features: [
          "Transcripción automática (Whisper)",
          "Gráficos broadcast diseñados con IA",
          "Edición profesional en Kdenlive",
          "Publicación optimizada en YouTube",
        ],
        icon: "film",
      },
      {
        id: "training-education",
        name: "Adiestramiento y Educación",
        description:
          "Programas corporativos de accesibilidad y alfabetización digital comunitaria, en español e inglés.",
        price: servicePrices["training-education"],
        features: [
          "Adiestramiento corporativo en accesibilidad",
          "Cursos de alfabetización digital (hasta 150 horas)",
          "Material didáctico y certificados",
          "Presencial o virtual",
        ],
        icon: "graduation-cap",
      },
      {
        id: "ai-customer-service",
        name: "IA para Servicio al Cliente",
        description:
          "Chatbots y automatización de soporte construidos a la medida de tu negocio.",
        price: servicePrices["ai-customer-service"],
        features: [
          "Chatbot bilingüe entrenado con tu contenido",
          "Automatización de preguntas frecuentes",
          "Integración con web y mensajería",
          "Diseño e implementación a la medida",
        ],
        icon: "bot",
      },
    ],
  },
  comparison: {
    title: "Por Qué Trabajar Directamente con un Desarrollador",
  },
  pricing: {
    title: "Planes Diseñados para Negocios Locales",
    tiers: [
      {
        id: "basic",
        name: "Básico",
        price: 2500,
        features: ["5 páginas", "Diseño responsivo", "SEO básico", "1 mes de soporte"],
        included: [
          "Formulario de contacto",
          "Google Maps integrado",
          "Mobile-responsive",
        ],
      },
      {
        id: "professional",
        name: "Profesional",
        price: 5000,
        popular: true,
        features: [
          "10 páginas",
          "Todo en Básico +",
          "Menú digital interactivo",
          "3 meses de soporte",
        ],
        included: [
          "Galería de fotos optimizada",
          "Google Business setup",
          "Integración redes sociales",
          "Capacitación incluida",
        ],
      },
      {
        id: "ecommerce",
        name: "E-Commerce",
        price: 8000,
        features: [
          "Todo en Profesional +",
          "Tienda en línea completa",
          "Hasta 50 productos",
          "6 meses de soporte",
        ],
        included: [
          "Pagos con tarjeta y PayPal",
          "Gestión de inventario",
          "Envíos integrados",
        ],
      },
    ],
    financing: "Ofrecemos planes de pago flexibles para negocios locales",
  },
  results: {
    title: "Resultados de Nuestros Proyectos",
    items: [
      {
        id: "papamin",
        name: "Café Papamín",
        business: "Tienda de café en línea · San Sebastián",
        result:
          "Antes vendía por ATH Móvil y WhatsApp; hoy cobra con tarjeta y PayPal y envía a Puerto Rico, EE. UU. continental y Hawái/Alaska.",
      },
      {
        id: "pabellon",
        name: "Pabellón de la Fama del Deporte Humacaeño",
        business: "Museo deportivo",
        result:
          "Museo digital con directorio de exaltados, tour virtual 360° y entrevistas en video.",
      },
      {
        id: "gespervis",
        name: "Gespervis",
        business: "Educación en lenguaje de señas",
        result:
          "Plataforma de educación en lenguaje de señas, con salones virtuales en vivo y un validador de señas con IA.",
      },
    ],
  },
  faq: {
    title: "Preguntas Frecuentes",
    items: [
      {
        id: "why-website",
        question: "¿Por qué necesito un sitio web si ya tengo Facebook?",
        answer:
          "Facebook solo alcanza a locales que ya te siguen. Los turistas buscan en Google, no en Facebook. Sin sitio web, pierdes clientes potenciales.",
      },
      {
        id: "timeline",
        question: "¿Cuánto tiempo tarda en construirse un sitio web?",
        answer:
          "Típicamente 4 semanas desde consulta hasta lanzamiento. Semana 1: Estrategia. Semana 2: Diseño. Semana 3: Desarrollo. Semana 4: Lanzamiento y capacitación.",
      },
      {
        id: "updates",
        question: "¿Puedo actualizar el contenido yo mismo?",
        answer:
          "Sí. Te entrego un sitio fácil de actualizar y te capacito personalmente. Para menús digitales, los cambios son tan simples como editar un documento.",
      },
      {
        id: "maintenance",
        question: "¿Qué incluye el mantenimiento?",
        answer:
          "Actualizaciones de seguridad, copias de seguridad, monitoreo de tiempo de actividad, y soporte técnico. Los planes básicos incluyen 1 mes, Profesional 3 meses, E-Commerce 6 meses.",
      },
      {
        id: "mobile",
        question: "¿Funciona en celulares?",
        answer:
          "Absolutamente. Todos mis sitios son mobile-first y se ven perfectos en cualquier dispositivo.",
      },
      {
        id: "google",
        question: "¿Aparecerá mi negocio en Google?",
        answer:
          "Sí. Incluyo SEO básico en todos los planes. Para máxima visibilidad, recomiendo el servicio de Google Business Optimization ($500).",
      },
      {
        id: "english",
        question: "¿Ofrecen servicio en inglés?",
        answer:
          "Sí, soy completamente bilingüe. Puedo crear tu sitio en español, inglés, o ambos idiomas.",
      },
      {
        id: "changes",
        question: "¿Qué pasa si necesito cambios después?",
        answer:
          "Estoy disponible para cambios y mejoras. Los clientes reciben tarifas preferenciales para trabajo adicional después del lanzamiento.",
      },
    ],
  },
  cta: {
    headline: "¿Listo para que los turistas te encuentren?",
    subtext: "Agenda una consulta gratuita de 30 minutos. Sin compromiso.",
    button: "Agendar Mi Consulta Gratis",
    alternative: "O escríbeme directamente: mario@nitainodigital.com",
  },
};

export const servicesContentEN: ServicesContent = {
  hero: {
    headline: "Your Business Deserves More Than Just a Facebook Page",
    subheadline:
      "Tourists search Google to find where to eat. Can they find your business?",
    cta: "Discover How Tourists Find You",
  },
  problem: {
    title: "The Problem with Relying Only on Facebook",
    painPoints: [
      {
        title: "Tourists Can't See You",
        description:
          "Visitors search on Google, not Facebook.",
        icon: "eye-off",
      },
      {
        title: "Facebook Controls Your Reach",
        description:
          "Algorithm changes can make your content disappear overnight.",
        icon: "lock",
      },
      {
        title: "You Don't Own Your Presence",
        description:
          "If Facebook closes your page, you lose everything. Your website is yours forever.",
        icon: "home-question",
      },
    ],
  },
  solution: {
    title: "A Web Presence That Works For You 24/7",
  },
  services: {
    title: "Web Solutions For Puerto Rico Businesses",
    offerings: [
      {
        id: "professional-website",
        name: "Professional Website",
        description:
          "Custom design matching your brand. Mobile-responsive with basic SEO included.",
        price: servicePrices["professional-website"],
        features: [
          "Custom design",
          "Mobile-responsive",
          "Basic SEO included",
          "Hosting setup assistance",
        ],
        icon: "globe",
      },
      {
        id: "ecommerce",
        name: "E-Commerce Store",
        description:
          "Sell online 24/7 with payment processing and inventory management.",
        price: servicePrices.ecommerce,
        features: [
          "Sell 24/7 online",
          "Payment processing (cards and PayPal)",
          "Inventory management",
          "Shipping integrations",
        ],
        icon: "shopping-cart",
      },
      {
        id: "digital-menu",
        name: "Digital Menu & QR",
        description:
          "Beautiful digital menus with easy updates and multi-language support.",
        price: servicePrices["digital-menu"],
        features: [
          "Beautiful digital menus",
          "Easy updates",
          "Multi-language support",
          "Analytics on popular items",
        ],
        icon: "qr-code",
      },
      {
        id: "google-business",
        name: "Google Business Optimization",
        description:
          "Claim and optimize your listing with photo optimization and review strategy.",
        price: servicePrices["google-business"],
        features: [
          "Claim & optimize listing",
          "Photo optimization",
          "Review management strategy",
          "Local SEO setup",
        ],
        icon: "map-pin",
      },
      {
        id: "video-production",
        name: "Video Production",
        description:
          "From raw footage to published film: AI transcription, researched graphics, and programmatic editing.",
        price: servicePrices["video-production"],
        features: [
          "Automatic transcription (Whisper)",
          "AI-designed broadcast graphics",
          "Professional editing in Kdenlive",
          "Optimized YouTube publishing",
        ],
        icon: "film",
      },
      {
        id: "training-education",
        name: "Training & Education",
        description:
          "Corporate accessibility training and community digital-literacy programs, in Spanish and English.",
        price: servicePrices["training-education"],
        features: [
          "Corporate accessibility training",
          "Digital literacy courses (up to 150 hours)",
          "Course materials and certificates",
          "On-site or virtual",
        ],
        icon: "graduation-cap",
      },
      {
        id: "ai-customer-service",
        name: "AI for Customer Service",
        description:
          "Chatbots and support automation built custom for your business.",
        price: servicePrices["ai-customer-service"],
        features: [
          "Bilingual chatbot trained on your content",
          "FAQ automation",
          "Web and messaging integration",
          "Custom design and implementation",
        ],
        icon: "bot",
      },
    ],
  },
  comparison: {
    title: "Why Work Directly with a Developer",
  },
  pricing: {
    title: "Plans Designed for Local Businesses",
    tiers: [
      {
        id: "basic",
        name: "Basic",
        price: 2500,
        features: ["5 pages", "Responsive design", "Basic SEO", "1 month support"],
        included: [
          "Contact form",
          "Google Maps integrated",
          "Mobile-responsive",
        ],
      },
      {
        id: "professional",
        name: "Professional",
        price: 5000,
        popular: true,
        features: [
          "10 pages",
          "Everything in Basic +",
          "Interactive digital menu",
          "3 months support",
        ],
        included: [
          "Optimized photo gallery",
          "Google Business setup",
          "Social media integration",
          "Training included",
        ],
      },
      {
        id: "ecommerce",
        name: "E-Commerce",
        price: 8000,
        features: [
          "Everything in Professional +",
          "Complete online store",
          "Up to 50 products",
          "6 months support",
        ],
        included: [
          "Card and PayPal payments",
          "Inventory management",
          "Integrated shipping",
        ],
      },
    ],
    financing: "We offer flexible payment plans for local businesses",
  },
  results: {
    title: "Results From Our Projects",
    items: [
      {
        id: "papamin",
        name: "Café Papamín",
        business: "Online coffee store · San Sebastián",
        result:
          "It used to sell through ATH Móvil and WhatsApp; today it takes cards and PayPal and ships to Puerto Rico, the US mainland and Hawaii/Alaska.",
      },
      {
        id: "pabellon",
        name: "Pabellón de la Fama del Deporte Humacaeño",
        business: "Sports museum",
        result:
          "Digital museum with a directory of inductees, a 360° virtual tour and video interviews.",
      },
      {
        id: "gespervis",
        name: "Gespervis",
        business: "Sign-language education",
        result:
          "Sign-language education platform with live virtual classrooms and an AI sign validator.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        id: "why-website",
        question: "Why do I need a website if I already have Facebook?",
        answer:
          "Facebook only reaches locals who already follow you. Tourists search on Google, not Facebook. Without a website, you're missing potential customers.",
      },
      {
        id: "timeline",
        question: "How long does it take to build a website?",
        answer:
          "Typically 4 weeks from consultation to launch. Week 1: Strategy. Week 2: Design. Week 3: Development. Week 4: Launch and training.",
      },
      {
        id: "updates",
        question: "Can I update the content myself?",
        answer:
          "Yes. I deliver an easy-to-update site and train you personally. For digital menus, changes are as simple as editing a document.",
      },
      {
        id: "maintenance",
        question: "What does maintenance include?",
        answer:
          "Security updates, backups, uptime monitoring, and technical support. Basic plans include 1 month, Professional 3 months, E-Commerce 6 months.",
      },
      {
        id: "mobile",
        question: "Does it work on mobile?",
        answer:
          "Absolutely. All my sites are mobile-first and look perfect on any device.",
      },
      {
        id: "google",
        question: "Will my business appear on Google?",
        answer:
          "Yes. I include basic SEO in all plans. For maximum visibility, I recommend the Google Business Optimization service ($500).",
      },
      {
        id: "english",
        question: "Do you offer service in English?",
        answer:
          "Yes, I'm fully bilingual. I can create your site in Spanish, English, or both languages.",
      },
      {
        id: "changes",
        question: "What if I need changes after launch?",
        answer:
          "I'm available for changes and improvements. Clients receive preferential rates for additional work after launch.",
      },
    ],
  },
  cta: {
    headline: "Ready for tourists to find you?",
    subtext: "Schedule a free 30-minute consultation. No commitment.",
    button: "Schedule My Free Consultation",
    alternative: "Or write to me directly: mario@nitainodigital.com",
  },
};

// app/page.tsx
import Hero from "@/components/hero";
import ServicesTeaser, { type HomePrices } from "@/components/services-teaser";
import Projects from "@/components/projects";
import HowWeWork from "@/components/how-we-work";
import Founder from "@/components/founder";
import BlogTeaser, { type TeaserPost } from "@/components/blog-teaser";
import Contact from "@/components/contact";
import { StructuredData } from "@/components/seo/structured-data";
import { getAllPosts } from "@/lib/blog/content";
import { homeContent } from "@/lib/data/home-content";
import type { LanguageKey } from "@/lib/i18n";
import { servicesContentES } from "./servicios/data/services-content";
import type { ServiceOffering } from "./servicios/types";

function startingPrice(offeringId: string): ServiceOffering["price"] {
  const offering = servicesContentES.services.offerings.find(
    ({ id }) => id === offeringId
  );
  if (!offering) throw new Error(`Unknown offering "${offeringId}"`);
  return offering.price;
}

const prices: HomePrices = {
  menu: startingPrice("digital-menu"),
  website: startingPrice("professional-website"),
  store: startingPrice("ecommerce"),
};

// getAllPosts() leaves drafts out and sorts newest first
function newestPost(locale: LanguageKey): TeaserPost | null {
  const [post] = getAllPosts({ locale, limit: 1 });
  return post ? { title: post.title, slug: post.slug, date: post.date } : null;
}

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.nitainodigital.com#person",
    name: "Mario Rafael Ayala",
    alternateName: "Mario R. Ayala",
    description: "Founder of Nitaíno Digital. Software engineer with 25+ years of experience, including Disney Parks and Office Depot. US Navy veteran.",
    jobTitle: "Founder & Full-Stack AI Engineer",
    url: "https://www.nitainodigital.com",
    image: "https://www.nitainodigital.com/mra-profile.jpg",
    telephone: "+1-787-458-5702",
    email: "mario@nitainodigital.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Las Marías",
      addressRegion: "PR",
      postalCode: "00670",
      addressCountry: "US"
    },
    alumniOf: [
      {
        "@type": "Organization",
        name: "Ellis University",
        description: "MS Computer Science - Magna Cum Laude"
      },
      {
        "@type": "Organization",
        name: "NY Institute of Technology",
        description: "BS Computer Science - Cum Laude"
      }
    ],
    worksFor: {
      "@type": "Organization",
      "@id": "https://www.nitainodigital.com#organization",
      name: "Nitaíno Digital"
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Master of Science in Computer Science",
        credentialCategory: "degree",
        recognizedBy: {
          "@type": "Organization",
          name: "Ellis University"
        },
        educationalLevel: "Graduate"
      }
    ],
    sameAs: [
      "https://www.nitainodigital.com",
      "https://github.com/temiban013",
      "https://www.linkedin.com/in/marioayalamscs/",
      "https://youtube.com/@mariorafaelayala8703"
    ]
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.nitainodigital.com#organization",
    name: "Nitaíno Digital",
    alternateName: "Nitaino Digital",
    url: "https://www.nitainodigital.com",
    logo: "https://www.nitainodigital.com/nitaino-logo.png",
    founder: {
      "@id": "https://www.nitainodigital.com#person"
    },
    foundingDate: "2026-01",
    description: homeContent.en.hero.lead,
    knowsAbout: [
      "AI Engineering", "Agentic Software Development", "Web Development",
      "E-Commerce", "SaaS Platforms", "Video Production",
      "Corporate Accessibility Training", "Digital Literacy Training",
      "Digital Transformation", "SEO & Generative Engine Optimization"
    ],
    slogan: "Digital solutions rooted in heritage",
    // streetAddress is published in structured data only, never in visible
    // page text (decision D-3, rev. 5). It is the operational-address artifact
    // Twilio's onboarding team asked for in writing; error 18603 fired twice
    // on this address. Machine-readable for automated verification, absent
    // from the rendered footer. Note it remains public and indexable.
    address: {
      "@type": "PostalAddress",
      streetAddress: "15 Calle Santa Ana",
      addressLocality: "Las Marías",
      addressRegion: "PR",
      postalCode: "00670",
      addressCountry: "US"
    },
    areaServed: [
      {
        "@type": "Place",
        name: "Puerto Rico"
      },
      {
        "@type": "Place",
        name: "United States"
      }
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-787-458-5702",
      email: "mario@nitainodigital.com",
      contactType: "customer service",
      availableLanguage: ["English", "Spanish"]
    },
    sameAs: [
      "https://github.com/temiban013",
      "https://www.linkedin.com/in/marioayalamscs/",
      "https://youtube.com/@mariorafaelayala8703"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Nitaíno Digital",
    url: "https://www.nitainodigital.com",
    description: homeContent.en.hero.lead,
    author: {
      "@id": "https://www.nitainodigital.com#organization"
    },
    inLanguage: ["en", "es"],
  };

  // Same names and descriptions as the visible "What we do" cards
  const { pillars } = homeContent.en.services;
  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Nitaíno Digital",
    description: homeContent.en.hero.lead,
    provider: {
      "@id": "https://www.nitainodigital.com#organization"
    },
    serviceType: pillars.map(({ title }) => title),
    areaServed: organizationSchema.areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: homeContent.en.services.eyebrow,
      itemListElement: pillars.map(({ title, description }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title, description },
      })),
    },
  };

  return (
    <>
      <StructuredData data={personSchema} />
      <StructuredData data={organizationSchema} />
      <StructuredData data={websiteSchema} />
      <StructuredData data={professionalServiceSchema} />

      {/* Clears the 72 px fixed navbar */}
      <div className="pt-18">
        <Hero />
        <ServicesTeaser prices={prices} />
        <Projects />
        <HowWeWork />
        <Founder />
        <BlogTeaser posts={{ es: newestPost("es"), en: newestPost("en") }} />
        <Contact />
      </div>
    </>
  );
}

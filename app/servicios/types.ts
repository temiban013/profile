// Type definitions for Services Landing Page

export type Language = "es" | "en";

export interface ServiceOffering {
  id: string;
  name: string;
  description: string;
  /** Starting price in USD, or "quote" for custom-quoted services */
  price: number | "quote";
  features: string[];
  icon: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  popular?: boolean;
  features: string[];
  included: string[];
}

/** A factual project result in our own voice. Client quotes need a written record first. */
export interface ProjectResult {
  id: string;
  name: string;
  business: string;
  result: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServicesContent {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  problem: {
    title: string;
    painPoints: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
  };
  solution: {
    title: string;
  };
  services: {
    title: string;
    offerings: ServiceOffering[];
  };
  comparison: {
    title: string;
  };
  pricing: {
    title: string;
    tiers: PricingTier[];
    financing: string;
  };
  results: {
    title: string;
    items: ProjectResult[];
  };
  faq: {
    title: string;
    items: FAQItem[];
  };
  cta: {
    headline: string;
    subtext: string;
    button: string;
    alternative: string;
  };
}

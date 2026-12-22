// app/llms.txt/route.ts
// llms.txt — emerging convention for AI/LLM site discovery (https://llmstxt.org/)
// Served at /llms.txt as a static text response.
// Every line must be true of the page it points to.
import { CONTACT_CARD } from "@/lib/contact-card";

export const dynamic = 'force-static';

export async function GET() {
  const content = `# Nitaíno Digital

> Puerto Rico–based digital studio for AI engineering, web development, video production, and training & education. Founded in January 2026 by Mario Rafael Ayala, a software engineer with 25+ years of experience (Disney Parks, Office Depot; MS Computer Science, Magna Cum Laude; US Navy veteran). The studio coordinates its AI agents with its own system, and every delivery goes through human review. Tagline: "Digital solutions rooted in heritage" / "Soluciones digitales con raíces taínas."

## Key Pages

- [Home](https://www.nitainodigital.com/): Services, case studies, how the studio works, and the founder
- [Servicios (ES)](https://www.nitainodigital.com/servicios): Service catalog and pricing for Puerto Rico businesses
- [Services (EN)](https://www.nitainodigital.com/services): Redirects to the Spanish service catalog for now
- [Café Papamín case study (ES)](https://www.nitainodigital.com/casos-de-exito/papamin): How a San Sebastián coffee brand grew into a bilingual online store
- [Blog](https://www.nitainodigital.com/blog): Technical articles in English and Spanish
- [Blog subjects](https://www.nitainodigital.com/blog/subjects): The same articles grouped by subject

## Case Studies

- Café Papamín (cafepapamin.com): Bilingual coffee e-commerce — card (Stripe) and PayPal checkout, cost-optimal box packing, multi-carrier rate shopping
- Dinamico.menu (dinamico.menu): Digital menus for Puerto Rico's food trucks and kioscos, with QR codes and real-time orders — own product
- Gespervis (gespervis.com): Sign-language education platform with live virtual classrooms and an AI sign validator
- Pabellón de la Fama del Deporte Humacaeño (www.pfdh.org): Digital museum with a directory of inductees, a 360° virtual tour and video interviews
- Pabellón interviews (YouTube): From phone footage to a published film, through an AI-assisted production line

## Contact

- Email: ${CONTACT_CARD.email}
- Phone and WhatsApp: ${CONTACT_CARD.phones.office.display}
- Book a call: ${CONTACT_CARD.calendlyUrl}

## Resources

- [Sitemap](https://www.nitainodigital.com/sitemap.xml): Canonical URL list
- [Schema JSON-LD](https://www.nitainodigital.com#organization): Structured data — Organization (primary) and founder Person
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

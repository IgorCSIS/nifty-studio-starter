import type { Brand } from "../data/brand";

type JsonLd = Record<string, unknown>;

function cityPlaces(brand: Brand): JsonLd[] {
  return brand.business.serviceAreas.map((city) => ({
    "@type": "City",
    name: `${city}, ${brand.business.region}`,
  }));
}

export function buildLocalBusiness(brand: Brand, siteUrl: string, imageUrl: string): JsonLd {
  const { business } = brand;
  const node: JsonLd = {
    "@type":
      business.schemaType === "LocalBusiness"
        ? "LocalBusiness"
        : ["LocalBusiness", business.schemaType],
    "@id": `${siteUrl}#business`,
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    url: siteUrl,
    image: imageUrl,
    telephone: business.phone,
    email: business.email,
    priceRange: business.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      addressLocality: business.city,
      addressRegion: business.regionCode,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    areaServed: cityPlaces(brand),
    openingHours: business.hours,
  };

  if (brand.demo.enabled) {
    node.disambiguatingDescription = brand.demo.jsonLdNote;
  }

  return node;
}

export function buildServices(brand: Brand, siteUrl: string): JsonLd[] {
  return brand.services.items.map((service) => ({
    "@type": "Service",
    "@id": `${siteUrl}#service-${service.id}`,
    name: service.name,
    description: service.detail,
    serviceType: service.name,
    provider: { "@id": `${siteUrl}#business` },
    areaServed: cityPlaces(brand),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: service.estimateMin,
        maxPrice: service.estimateMax,
        priceCurrency: "USD",
      },
    },
  }));
}

export function buildFaqPage(brand: Brand, siteUrl: string): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}#faq`,
    url: `${siteUrl}#faq`,
    mainEntity: brand.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildJsonLdGraph(brand: Brand, siteUrl: string, imageUrl: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildLocalBusiness(brand, siteUrl, imageUrl),
      ...buildServices(brand, siteUrl),
      buildFaqPage(brand, siteUrl),
    ],
  };
}

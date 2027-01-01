/**
 * What search engines read about the business.
 *
 * There is no review markup on purpose. Google does not show stars a business
 * gives itself, and marking up sample reviews breaks its rules.
 */
import { brand } from "../data/brand";

export function schemaGraph(home: string, page: string, image: string, faq: boolean) {
  const { business, services, demo } = brand;
  const { address } = business;
  const areaServed = business.cities.map((city) => ({ "@type": "City", name: `${city}, ${address.stateName}` }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": business.schemaType,
        "@id": `${home}#business`,
        name: business.name,
        description: business.description,
        ...(demo && { disambiguatingDescription: demo.search }),
        url: home,
        image,
        telephone: business.phone,
        email: business.email,
        openingHours: business.hoursCode,
        areaServed,
        address: {
          "@type": "PostalAddress",
          ...(address.street && { streetAddress: address.street }),
          addressLocality: address.city,
          addressRegion: address.state,
          ...(address.zip && { postalCode: address.zip }),
          addressCountry: "US",
        },
      },
      ...services.items.map((service) => ({
        "@type": "Service",
        "@id": `${home}#service-${service.id}`,
        name: service.name,
        serviceType: service.name,
        description: service.body,
        provider: { "@id": `${home}#business` },
        areaServed,
      })),
      ...(faq
        ? [
            {
              "@type": "FAQPage",
              "@id": `${page}#faq`,
              mainEntity: brand.faq.items.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ]
        : []),
    ],
  };
}

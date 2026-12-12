import { localeHref, localeTag, pick, type Dictionary, type RoutedLocale } from "@/content/i18n";
import { services } from "@/content/services";
import { site } from "@/content/site";

/**
 * schema.org data for search engines: who we are, where we work, what we offer.
 * Only facts from content/site.ts and content/services.ts; nothing invented.
 */
export function OrganizationJsonLd({ dict, locale }: { dict: Dictionary; locale: RoutedLocale }) {
  const url = new URL(localeHref(locale), site.url).toString();
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${new URL("/", site.url).toString()}#organization`,
    name: site.legal.companyName ?? dict.brand.name,
    alternateName: dict.brand.name,
    url,
    logo: new URL("/icon.svg", site.url).toString(),
    description: dict.meta.description,
    email: site.email,
    inLanguage: localeTag[locale],
    areaServed: [
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "Morocco" },
    ],
    sameAs: [site.linkedin],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.nav.services,
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: pick(s.title, locale), description: pick(s.description, locale) },
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}

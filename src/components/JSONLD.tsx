import { businessData } from "@/lib/businessData";

export default function JSONLD() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": businessData.name,
    "alternateName": businessData.shortName,
    "description": businessData.about.summary,
    "url": "https://igniteiq.in",
    "telephone": businessData.contact.phone,
    "email": businessData.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Seetharama Complex, 1st floor, Derebail–Konchady",
      "addressLocality": "Mangaluru",
      "addressRegion": "Karnataka",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "14:30",
        "closes": "20:30"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Coaching Programs",
      "itemListElement": businessData.programs.map((prog, idx) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": prog.title,
          "description": prog.shortDesc
        },
        "position": idx + 1
      }))
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

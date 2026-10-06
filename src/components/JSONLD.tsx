import { businessData } from "@/lib/businessData";

export default function JSONLD() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": "https://igniteiq.in/#organization",
        "name": businessData.name,
        "alternateName": businessData.shortName,
        "description": businessData.about.summary,
        "url": "https://igniteiq.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://igniteiq.in/images/ignite_iq_logo.png",
          "caption": "IgniteIQ Coaching Centre Logo"
        },
        "image": "https://igniteiq.in/images/coaching_center.jpeg",
        "telephone": `+91${businessData.contact.phone}`,
        "email": businessData.contact.email,
        "priceRange": "₹₹",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": businessData.location.address,
          "addressLocality": businessData.location.city,
          "addressRegion": "Karnataka",
          "postalCode": "575006",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "12.9081",
          "longitude": "74.8436"
        },
        "hasMap": businessData.location.mapUrl,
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
          "name": "Academic Coaching Programs",
          "itemListElement": businessData.programs.map((prog, idx) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Course",
              "name": prog.title,
              "description": prog.fullDesc,
              "provider": {
                "@id": "https://igniteiq.in/#organization"
              }
            },
            "position": idx + 1
          }))
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://igniteiq.in/#website",
        "url": "https://igniteiq.in",
        "name": businessData.name,
        "description": businessData.about.summary,
        "publisher": {
          "@id": "https://igniteiq.in/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

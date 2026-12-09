const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.sunayanacommercial.com/#organization",
  name: "Sunayana Commercial Private Limited",
  legalName: "Sunayana Commercial Private Limited",
  url: "https://www.sunayanacommercial.com/",
  logo: {
    "@type": "ImageObject",
    url: "https://www.sunayanacommercial.com/icons/sunayana-logo-v2.png",
    width: 512,
    height: 512,
  },
  image: "https://www.sunayanacommercial.com/icons/sunayana-logo-v2.png",
  description:
    "Sunayana Commercial Private Limited is an RBI-registered NBFC lending through its digital lending partners, ZapCash, built on transparency and regulatory compliance.",
  email: "support@sunayanacommercial.com",
  telephone: "+91-9958940148",
  identifier: {
    "@type": "PropertyValue",
    propertyID: "CIN",
    value: "U51909MH2005PTC320207",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "609, 6th Floor, Inizio, Cardinal Gracious Road, Opp. P&G Plaza, Andheri (E)",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400099",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+91-9958940148",
      email: "support@sunayanacommercial.com",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    {
      "@type": "ContactPoint",
      contactType: "grievance redressal",
      name: "Purva Dhamale, Grievance Redressal Officer",
      telephone: "+91-9679692174",
      email: "grievance@sunayanacommercial.com",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  ],
};

/**
 * Renders Organization JSON-LD for search engines on every page.
 */
export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so the JSON can't break out of the script tag.
        __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

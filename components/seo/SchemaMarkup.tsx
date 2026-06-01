import React from "react";

interface SchemaMarkupProps {
  type: "HVACBusiness" | "FAQ" | "Breadcrumbs";
  data?: any;
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  let schemaData: any = null;

  if (type === "HVACBusiness") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "HVACBusiness",
      "name": "Air Conditioning by Luquire",
      "image": "https://www.acbyluquire.com/images/luquire-building.jpg",
      "@id": "https://www.acbyluquire.com/#hvacbusiness",
      "url": "https://www.acbyluquire.com/",
      "telephone": "(334) 264-9666",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "1155 N Eastern Blvd",
        "addressLocality": "Montgomery",
        "addressRegion": "AL",
        "postalCode": "36117",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 32.392078,
        "longitude": -86.230784
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "07:30",
          "closes": "17:30"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59",
          "description": "Emergency services available 24/7"
        }
      ],
      "sameAs": [
        "https://www.facebook.com/acbyluquire/",
        "https://twitter.com/acbyluquire"
      ],
      "areaServed": [
        { "@type": "AdministrativeArea", "name": "Montgomery" },
        { "@type": "AdministrativeArea", "name": "Prattville" },
        { "@type": "AdministrativeArea", "name": "Pike Road" },
        { "@type": "AdministrativeArea", "name": "Wetumpka" },
        { "@type": "AdministrativeArea", "name": "Millbrook" },
        { "@type": "AdministrativeArea", "name": "Auburn" },
        { "@type": "AdministrativeArea", "name": "Tuskegee" },
        { "@type": "AdministrativeArea", "name": "Tallassee" }
      ],
      "brand": {
        "@type": "Brand",
        "name": "Carrier"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "812"
      }
    };
  }

  if (type === "FAQ") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How quickly can you respond to an emergency service call?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For HVAC and plumbing emergencies, Air Conditioning by Luquire provides fast diagnostic services 24 hours a day, 7 days a week. Our emergency dispatch operators immediately route local technicians throughout Montgomery, Prattville, and Wetumpka."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer financing for new HVAC systems or plumbing installations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we offer flexible financing options for HVAC and plumbing upgrades through trusted financial partners like Carrier Wells Fargo. This includes low monthly payments, promotional interest rates, and quick credit decisions."
          }
        },
        {
          "@type": "Question",
          "name": "What HVAC equipment brands do you service and install?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "As an authorized Carrier expert, we specialize in high-efficiency Carrier heat pumps, AC systems, and gas furnaces. However, our licensed technicians are certified to diagnose, repair, and maintain all heating and cooling brands."
          }
        },
        {
          "@type": "Question",
          "name": "Are residential maintenance plans worth the investment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. Our Luquire Comfort Club maintenance agreements provide two seasonal tune-ups annually, diagnostic discounts, priority scheduling, and increased energy efficiency, saving homeowners up to 15% on energy bills and extending system life."
          }
        }
      ]
    };
  }

  if (type === "Breadcrumbs" && data?.items) {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": data.items.map((item: { name: string; url: string }, index: number) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": `https://www.acbyluquire.com${item.url}`
      }))
    };
  }

  if (!schemaData) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}

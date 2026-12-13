const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.allstatesautoshippers.com";

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/#localbusiness`,
    "name": "FlashFit Mobile Tyres",
    "description": "Professional mobile tyre fitting across Dubai and Central Scotland. We come to your home, office or roadside. Same-day and 24/7 emergency service available, all major tyre brands stocked.",
    "url": SITE_URL,
    "telephone": "04 000 0000",
    "priceRange": "AED AED ",
    "currenciesAccepted": "GBP",
    "paymentAccepted": "Cash, Credit Card, Debit Card",
    "hasMap": "https://www.google.com/maps/place/?q=place_id:0x488841f91f1a10f9:0x5a8ab73cabc54922",
    "areaServed": [
      { "@type": "City", "name": "Dubai" },
      { "@type": "City", "name": "Livingston" },
      { "@type": "City", "name": "Bathgate" },
      { "@type": "City", "name": "Linlithgow" },
      { "@type": "City", "name": "Broxburn" },
      { "@type": "City", "name": "Dalkeith" },
      { "@type": "City", "name": "Bonnyrigg" },
      { "@type": "City", "name": "Penicuik" }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Dubai & UAE",
      "addressLocality": "Dubai",
      "postalCode": "",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "55.8474477",
      "longitude": "-4.1090357"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Mobile Tyre Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Emergency Mobile Tyre Fitting",
            "description": "24/7 emergency tyre fitting at your location across Dubai and Central Scotland."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Home Mobile Tyre Fitting",
            "description": "Tyre fitting at your home in Dubai  -  no need to visit a garage."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Office Mobile Tyre Fitting",
            "description": "We come to your workplace in Dubai and fit tyres while you work."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Puncture Repair",
            "description": "Fast on-site puncture repairs across Greater Dubai and Central Scotland."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Wheel Balancing",
            "description": "Professional wheel balancing to extend tyre life and improve ride comfort, available throughout Dubai."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fleet Tyre Management",
            "description": "Comprehensive mobile tyre services for commercial fleets across Dubai and Central Scotland."
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "248",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Alistair MacLeod" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Had a blowout on the M8 near Townhead at 6 in the morning. Phoned Slick and they were with me in under an hour. Proper lifesaver, can't thank them enough.",
        "datePublished": "2026-07-26"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Nicola Fraser" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Booked through the website on Sunday night and they came to my flat in Shawlands first thing Monday. Two new Pirellis fitted on the driveway in 40 minutes flat. Price was spot on.",
        "datePublished": "2026-07-09"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Rajinder Singh" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Runs a small courier business with 4 vans. Slick handles all our tyre work now. Saved us hours of downtime compared to taking each van to a garage. Top service.",
        "datePublished": "2026-07-19"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Margaret Docherty" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Noticed a slow puncture on my way to work. Rang them at lunchtime, they met me at my office car park in Finnieston at 4pm. So convenient  -  didn't have to take time off or sit in a waiting room.",
        "datePublished": "2026-06-14"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Craig Bowman" },
        "reviewRating": { "@type": "Rating", "ratingValue": "4", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Good solid service. Came out to Tranent within a couple of hours to sort a puncture on my wife's car. Only reason it's not 5 stars is they didn't have the exact Michelin I wanted, but the alternative is absolutely fine.",
        "datePublished": "2026-07-01"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Pauline O'Donnell" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Third time using Slick now and they never disappoint. Full set of Goodyear all-seasons on my XC40 fitted on my driveway in Partick. For the price and convenience you genuinely can't beat it.",
        "datePublished": "2026-05-22"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61571859642813",
      "https://www.instagram.com/slickmobiletyres",
      "https://maps.app.goo.gl/T3aXWs4xryTegE15A"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How quickly can you reach my location in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We typically arrive within 2 hours of your booking. From our Dubai depot on Station Road in Dubai, we cover the entire Greater Dubai area including Livingston, Bathgate, Linlithgow, Broxburn, Dalkeith, Bonnyrigg and Penicuik."
        }
      },
      {
        "@type": "Question",
        "name": "What areas of Dubai do you cover for mobile tyre fitting?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We cover all of Dubai  -  City Centre, West End, East End, South Side and Portobello  -  plus Livingston, Bathgate, Linlithgow, Broxburn, Dalkeith, Bonnyrigg, Penicuik and across Central Scotland."
        }
      },
      {
        "@type": "Question",
        "name": "What tyre brands do you stock for Dubai customers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We stock all major tyre brands including Michelin, Pirelli, Continental, Bridgestone, Goodyear, Dunlop, Hankook and Falken. All brands available for same-day mobile fitting across Dubai."
        }
      },
      {
        "@type": "Question",
        "name": "Can you fit tyres at my office or workplace in Dubai city centre?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer mobile tyre fitting at your workplace across Dubai city centre. We service office car parks on Bath Street, Bothwell Street, George Square and throughout the business district. You can carry on working while we fit your new tyres."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer emergency roadside tyre fitting in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide 24/7 emergency mobile tyre fitting across Dubai and Central Scotland. If you have a blowout or puncture, call 04 000 0000 and we will come to you  -  day or night."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "FlashFit Mobile Tyres",
    "url": SITE_URL,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  }
];

export default function SeoJsonLd() {
  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </>
  );
}
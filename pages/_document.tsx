import Document, { Head, Html, Main, NextScript } from "next/document";
import { SIERRA_AT_SKYEVIEW_AREA_SERVED } from "../lib/sierraAreaServed";
import { SKYE_CANYON_PARK_GEO } from "../lib/areaFacts";
import {
  AGENT_ID,
  BHHS_ORGANIZATION_ID,
  BUSINESS_ID,
  ORGANIZATION_ID,
  PERSON_ID,
  REAL_ESTATE_AGENT_ID,
  SITE_URL,
  WEBSITE_ID,
} from "../lib/schemaIds";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  "name": "Sierra at Skyeview Homes",
  "url": SITE_URL,
  "logo": `${SITE_URL}/headshot-180.png`,
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-702-903-4687",
    "contactType": "customer service",
    "areaServed": SIERRA_AT_SKYEVIEW_AREA_SERVED,
    "availableLanguage": ["English"]
  }
};

/** Brokerage NAP for GBP/footer alignment (visible BHHS Nevada Properties). */
const BHHS_ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": BHHS_ORGANIZATION_ID,
  "name": "Berkshire Hathaway HomeServices Nevada Properties",
  "url": "https://www.bhhsnv.com/",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8925 Vanhoy Creek St.",
    "addressLocality": "Las Vegas",
    "addressRegion": "NV",
    "postalCode": "89166",
    "addressCountry": "US"
  }
};

/** Stable #business alias for AEO entity graphs (same org node). */
const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  "name": "Sierra at Skyeview Homes",
  "url": SITE_URL,
  "telephone": "+1-702-903-4687",
  "parentOrganization": { "@id": ORGANIZATION_ID },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8925 Vanhoy Creek St.",
    "addressLocality": "Las Vegas",
    "addressRegion": "NV",
    "postalCode": "89166",
    "addressCountry": "US"
  }
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  "name": "Sierra at Skyeview Homes",
  "url": SITE_URL,
  "publisher": { "@id": ORGANIZATION_ID }
};

const REAL_ESTATE_AGENT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["RealEstateAgent", "LocalBusiness"],
  "@id": REAL_ESTATE_AGENT_ID,
  "name": "Dr. Jan Duffy",
  "description":
    "Buyer's agent for Sierra at Skyeview new construction homes in Skye Canyon, Northwest Las Vegas.",
  "image": `${SITE_URL}/dr-jan-duffy-headshot.jpg`,
  "jobTitle": "Buyer's Agent & New Home Construction Specialist",
  "url": `${SITE_URL}/about`,
  "worksFor": [
    { "@id": ORGANIZATION_ID },
    { "@id": BHHS_ORGANIZATION_ID }
  ],
  "memberOf": { "@id": BHHS_ORGANIZATION_ID },
  "telephone": "+1-702-903-4687",
  "email": "DrDuffy@SierraSkyeview.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8925 Vanhoy Creek St.",
    "addressLocality": "Las Vegas",
    "addressRegion": "NV",
    "postalCode": "89166",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "36.2565",
    "longitude": "-115.2848"
  },
  "areaServed": SIERRA_AT_SKYEVIEW_AREA_SERVED,
  "priceRange": "$$",
  "knowsAbout": [
    "Sierra at Skyeview Homes",
    "Skye Canyon new construction",
    "Las Vegas real estate",
    "Buyer's agent representation"
  ],
  "openingHoursSpecification": {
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
    "opens": "10:00",
    "closes": "18:00"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-702-903-4687",
    "contactType": "sales",
    "areaServed": SIERRA_AT_SKYEVIEW_AREA_SERVED,
    "availableLanguage": "English"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Sierra at Skyeview Homes",
    "itemListElement": [
      {
        "@type": "Offer",
        "url": `${SITE_URL}/model-1602`,
        "price": "421990",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "SingleFamilyResidence",
          "name": "Sierra at Skyeview Residence 1602",
          "url": `${SITE_URL}/model-1602`,
          "floorSize": {
            "@type": "QuantitativeValue",
            "value": 1602,
            "unitCode": "FTK"
          },
          "numberOfBedrooms": 3,
          "numberOfBathroomsTotal": 2.5
        }
      },
      {
        "@type": "Offer",
        "url": `${SITE_URL}/model-1708`,
        "price": "436990",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "SingleFamilyResidence",
          "name": "Sierra at Skyeview Residence 1708",
          "url": `${SITE_URL}/model-1708`,
          "floorSize": {
            "@type": "QuantitativeValue",
            "value": 1708,
            "unitCode": "FTK"
          },
          "numberOfBedrooms": 3,
          "numberOfBathroomsTotal": 2.5
        }
      },
      {
        "@type": "Offer",
        "url": `${SITE_URL}/model-1965`,
        "price": "456990",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "SingleFamilyResidence",
          "name": "Sierra at Skyeview Residence 1965",
          "url": `${SITE_URL}/model-1965`,
          "floorSize": {
            "@type": "QuantitativeValue",
            "value": 1965,
            "unitCode": "FTK"
          },
          "numberOfBedrooms": 3,
          "numberOfBathroomsTotal": 2.5
        }
      }
    ]
  }
};

/** Stable #agent / #person aliases pointing at the same agent entity. */
const AGENT_ALIAS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": AGENT_ID,
  "name": "Dr. Jan Duffy",
  "url": `${SITE_URL}/about`,
  "mainEntityOfPage": { "@id": REAL_ESTATE_AGENT_ID }
};

const PERSON_ALIAS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  "name": "Dr. Jan Duffy",
  "url": `${SITE_URL}/about`,
  "jobTitle": "Buyer's Agent & New Home Construction Specialist",
  "worksFor": [
    { "@id": ORGANIZATION_ID },
    { "@id": BHHS_ORGANIZATION_ID }
  ],
  "mainEntityOfPage": { "@id": REAL_ESTATE_AGENT_ID }
};

const PLACE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Place",
  "@id": `${SITE_URL}/#skye-canyon`,
  "name": "Skye Canyon, Las Vegas",
  "description": "1,000-acre master-planned community at U.S. 95 and Skye Canyon Park Drive, Las Vegas, NV 89166.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "10111 W. Skye Canyon Park Drive",
    "addressLocality": "Las Vegas",
    "addressRegion": "NV",
    "postalCode": "89166",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": SKYE_CANYON_PARK_GEO.latitude,
    "longitude": SKYE_CANYON_PARK_GEO.longitude
  },
  "containsPlace": { "@type": "Place", "name": "Sierra at Skyeview" }
};

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="utf-8" />
          <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
          <meta name="robots" content="index, follow" />
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
          <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
          <link rel="icon" type="image/png" sizes="144x144" href="/favicon-144x144.png" />
          <link rel="apple-touch-icon" sizes="180x180" href="/headshot-180.png" />
          <link rel="dns-prefetch" href="https://em.realscout.com" />
          <link rel="dns-prefetch" href="https://www.realscout.com" />
          <link rel="sitemap" type="application/xml" href="https://www.sierraskyeview.com/sitemap.xml" />
          
          {/* Google Search Console Verification */}
          {/* 
          INSTRUCTIONS:
          1. Go to https://search.google.com/search-console/
          2. Add property: https://www.sierraskyeview.com
          3. Choose "HTML tag" verification method
          4. Copy the content value from the meta tag
          5. Replace YOUR_VERIFICATION_CODE_HERE below
          6. Uncomment the meta tag
          7. Verify ownership in Search Console
          8. Submit sitemap: https://www.sierraskyeview.com/sitemap.xml
          */}
          {/* <meta name="google-site-verification" content="YOUR_VERIFICATION_CODE_HERE" /> */}
          
          {/* Google Analytics 4 */}
          {/* 
          INSTRUCTIONS:
          1. Go to https://analytics.google.com/
          2. Create new GA4 property for sierraskyeview.com
          3. Get Measurement ID (format: G-XXXXXXXXXX)
          4. Replace G-XXXXXXXXXX below with your Measurement ID
          5. Uncomment the scripts below
          6. Set up conversion goals in GA4:
             - Phone calls (tel: links)
             - Email clicks
             - Form submissions
             - RealScout widget interactions
          */}
          {/* 
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-XXXXXXXXXX', {
                  page_path: window.location.pathname,
                });
                // Track phone call clicks
                document.addEventListener('click', function(e) {
                  if (e.target.href && e.target.href.startsWith('tel:')) {
                    gtag('event', 'phone_click', {
                      'event_category': 'Contact',
                      'event_label': e.target.href
                    });
                  }
                });
                // Track email clicks
                document.addEventListener('click', function(e) {
                  if (e.target.href && e.target.href.startsWith('mailto:')) {
                    gtag('event', 'email_click', {
                      'event_category': 'Contact',
                      'event_label': e.target.href
                    });
                  }
                });
              `,
            }}
          />
          */}
          
          <meta property="og:site_name" content="Sierra at Skyeview Homes" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(BHHS_ORGANIZATION_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(REAL_ESTATE_AGENT_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(AGENT_ALIAS_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_ALIAS_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(PLACE_SCHEMA) }}
          />
        </Head>
        <body className="bg-white text-stone-800 antialiased">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;



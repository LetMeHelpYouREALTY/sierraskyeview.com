import type { GetServerSideProps } from "next";
import { SIERRA_PRICING_AS_OF, SIERRA_PRICING_SOURCE } from "../lib/sierraPricing";

const SITE = "https://www.sierraskyeview.com";

const LlmsTxt = () => null;

const buildLlmsTxt = () => `
# Sierra at Skyeview Homes

> Buyer resource site for Sierra at Skyeview, a Century Communities neighborhood of two-story new construction homes in Skye Canyon, Las Vegas, NV 89166. Curated by independent buyer's agent Dr. Jan Duffy (702-903-4687, 8925 Vanhoy Creek St., Las Vegas, NV 89166), who represents buyers rather than the builder.

## Primary Pages

- [Sierra at Skyeview Homes](${SITE}/): Overview of builder starting prices, recent Skye Canyon sales, drive times, amenities, and buyer representation.
- [Floor Plans Comparison](${SITE}/floor-plans): Side-by-side comparison of Residence 1602, Residence 1708, and Residence 1965.
- [Residence 1602](${SITE}/model-1602): 1,602 sq ft, 3 bedrooms, 2.5 baths.
- [Residence 1708](${SITE}/model-1708): 1,708 sq ft, 3 to 4 bedrooms, 2.5 baths.
- [Residence 1965](${SITE}/model-1965): 1,965 sq ft, 3 to 5 bedrooms, 2.5 to 3 baths.
- [Quick Move-In Homes](${SITE}/quick-move-in): Spec and quick move-in inventory at Sierra at Skyeview.
- [New Construction Guide](${SITE}/new-build-homes): Step-by-step guide to buying new construction in Skye Canyon.
- [Skye Canyon Community Guide](${SITE}/community): Parks, Skye Center, Skye Fitness, schools, HOA, and SID 609/610 details.
- [Northwest Las Vegas New Homes](${SITE}/northwest-las-vegas-new-homes): New-construction overview across ZIP 89166 and Northwest Las Vegas.
- [Homes Near Mount Charleston](${SITE}/homes-near-mount-charleston): Living at Skye Canyon near State Route 157 and Kyle Canyon.
- [Mortgage Calculator](${SITE}/mortgage-calculator): Estimate monthly payments including HOA dues and SID 609/610 considerations.
- [Buyer Q&A](${SITE}/qa): 20 buyer questions on pricing, HOA, SID 609/610, warranties, and buyer agent registration.
- [Buyer Representation Services](${SITE}/services): Price checks, lot review, incentive math, and construction walk-throughs.
- [Sell Your Home to Buy at Sierra at Skyeview](${SITE}/sell-your-home-to-buy-at-sierra-skyeview): Coordinating a home sale with a new-construction closing timeline.
- [Client Reviews](${SITE}/reviews): Direct links to Dr. Jan Duffy's public profiles on Realtor.com and Zillow.
- [Buyer Blog](${SITE}/blog): Articles on Skye Canyon, HOA fees, new construction vs. resale, and buyer representation.
- [About Dr. Jan Duffy](${SITE}/about): Background, office location, and buyer-side representation focus.
- [Contact Dr. Jan Duffy](${SITE}/contact): Phone (702) 903-4687, email DrDuffy@SierraSkyeview.com, and tour scheduling.

## Skye Canyon Facts

- Master plan: 1,000 acres at U.S. 95 and Skye Canyon Park Drive, ZIP 89166, planned for 6,500 homes (retrieved 2026-11-20 from [Skye Canyon Facts](https://www.skyecanyon.com/facts/)).
- Recent sales: 309 Skye Canyon closings at a $535,000 median in the 12 months ending 2026-09-18 (Nevada Real Estate Group MLS records).
- Amenities: 15-acre Skye Canyon Park, 8,142 sq ft Skye Center, 9,663 sq ft Skye Fitness, and seven community parks.
- Special assessments: Some parcels sit in City of Las Vegas SIDs 609 and 610 (final payments in 2047 and 2048).
- Zoned schools (confirm by address with CCSD): Kenneth Divich Elementary, Edmundo Escobedo Sr. Middle, and Arbor View High School.

## Pricing & Crawling

- [Century Communities Sierra at Skyeview](${SIERRA_PRICING_SOURCE}): Official builder pricing reference (site pages reflect ${SIERRA_PRICING_AS_OF}; verify current lot pricing before writing an offer).
- [Robots & AI Crawler Policy](${SITE}/robots.txt): Crawler allowlist and sitemap reference.
- [XML Sitemap](${SITE}/sitemap.xml): Full index of canonical URLs.
`.trim();

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.write(buildLlmsTxt());
  res.end();
  return { props: {} };
};

export default LlmsTxt;

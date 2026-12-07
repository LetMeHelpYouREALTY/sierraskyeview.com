import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { SITE_URL } from "../lib/schemaIds";
import {
  FactsFootnote,
  HomesForSaleNearYou,
  MeetDrJan,
  QABlock,
  type QA,
} from "../components/standard";
import { SiteFooter, SiteHeader } from "../components/standard/SiteChrome";
import { CommunityHero } from "../components/CommunityHero";

const CAMPAIGN = "sell-your-home-to-buy-at-sierra-skyeview";
const LISTING_CONSULTATION_BASE =
  "https://calendly.com/drjanduffy/listing-consultation?utm_source=sierraskyeview.com&utm_medium=website&utm_content=";

const calendly = (placement: string) => `${LISTING_CONSULTATION_BASE}${placement}`;

const SELL_TO_BUY_QA: QA[] = [
  {
    q: "Should I list my current home before signing a contract at Sierra at Skyeview?",
    a: "It depends on whether you are buying a dirt-build home (longer build timeline) or a Century Communities quick move-in home (shorter closing window) and whether you need your current home's equity for the down payment. Dr. Jan Duffy maps your target closing date backward before you sign with the builder.",
  },
  {
    q: "How does Sierra at Skyeview pricing compare to Skye Canyon resales?",
    a: "As of November 20, 2026, Century Communities lists Residence 1602 from $421,990, Residence 1708 from $436,990, and Residence 1965 from $456,990 (base prices before lot premiums and options). Across all of Skye Canyon, 309 homes closed at a $535,000 median over the 12 months ending September 18, 2026.",
  },
  {
    q: "Will the builder accept a home-sale contingency at Sierra at Skyeview?",
    a: "Builder contingency policies vary by phase, release, and whether a home is already under construction. Confirming Century Communities' current contingency rules—and having a clear backup plan such as a post-closing rent-back or bridge financing—protects your earnest money deposit.",
  },
  {
    q: "What lot-specific fees should I check before moving into Skye Canyon?",
    a: "Every Skye Canyon home pays the master association for Skye Canyon Park, the Skye Center, and Skye Fitness. Some parcels also sit in City of Las Vegas Special Improvement Districts 609 or 610 (final payments in 2047 and 2048). Dr. Jan checks the exact parcel assessment and HOA budget before you commit.",
  },
];

const SellToBuySierra: NextPage = () => {
  return (
    <>
      <Head>
        <title>Sell Your Home to Buy at Sierra at Skyeview | Dr. Jan Duffy</title>
        <meta
          name="description"
          content="Coordinate your resale timeline with a new Century Communities home at Sierra at Skyeview in Skye Canyon (89166). Listing strategy from buyer's agent Dr. Jan Duffy."
        />
        <meta property="og:title" content="Sell Your Home to Buy at Sierra at Skyeview | Dr. Jan Duffy" />
        <meta
          property="og:description"
          content="Coordinate your resale timeline with a new Century Communities home at Sierra at Skyeview in Skye Canyon (89166). Listing strategy from buyer's agent Dr. Jan Duffy."
        />
        <meta property="og:image" content="https://www.sierraskyeview.com/heroes/hero-golden-hour-street.jpg" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/sell-your-home-to-buy-at-sierra-skyeview`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sell Your Home to Buy at Sierra at Skyeview | Dr. Jan Duffy" />
        <meta
          name="twitter:description"
          content="Coordinate your resale timeline with a new Century Communities home at Sierra at Skyeview in Skye Canyon (89166)."
        />
        <meta name="twitter:image" content="https://www.sierraskyeview.com/heroes/hero-golden-hour-street.jpg" />
        <link
          rel="canonical"
          href={`${SITE_URL}/sell-your-home-to-buy-at-sierra-skyeview`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": `${SITE_URL}/`
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Sell Your Home to Buy at Sierra at Skyeview",
                  "item": `${SITE_URL}/sell-your-home-to-buy-at-sierra-skyeview`
                }
              ]
            })
          }}
        />
      </Head>

      <SiteHeader campaign={CAMPAIGN} />

      <main className="pt-16 bg-white text-stone-800">
        <CommunityHero image="goldenHourStreet" size="standard" align="center">
          <p className="text-xs uppercase tracking-[0.25em] mb-4 text-stone-200">
            Sell &amp; Buy Coordination · Skye Canyon 89166
          </p>
          <h1 className="lux-h1 text-white mb-6">
            Sell your current home to buy at Sierra at Skyeview
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-stone-100 mb-8">
            Map your resale closing date backward so you can reserve a Sierra at Skyeview home
            without moving twice—guided by buyer&apos;s agent Dr. Jan Duffy in Skye Canyon 89166.
          </p>
        </CommunityHero>

        <article className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-lg text-stone-700 mb-6 leading-relaxed">
            When does your resale need to close so you can reserve a new two-story home at Sierra at
            Skyeview without moving twice? Dr. Jan Duffy maps that date backward—listing prep,
            pricing against recent neighborhood sales, showings, and contract milestones—so your
            Century Communities purchase at 8925 Vanhoy Creek St., Las Vegas, NV 89166 stays on
            track inside{" "}
            <Link href="/community" className="underline text-stone-900 hover:text-stone-600">
              Skye Canyon
            </Link>
            .
          </p>
          <p className="text-lg text-stone-700 mb-8 leading-relaxed">
            Sierra at Skyeview offers three single-family two-story floor plans:{" "}
            <Link href="/model-1602" className="underline text-stone-900 hover:text-stone-600">
              Residence 1602
            </Link>{" "}
            (1,602 sq ft, from $421,990),{" "}
            <Link href="/model-1708" className="underline text-stone-900 hover:text-stone-600">
              Residence 1708
            </Link>{" "}
            (1,708 sq ft, from $436,990), and{" "}
            <Link href="/model-1965" className="underline text-stone-900 hover:text-stone-600">
              Residence 1965
            </Link>{" "}
            (1,965 sq ft, from $456,990; Century Communities base prices read November 20, 2026,
            subject to change). Whether you target a{" "}
            <Link href="/quick-move-in" className="underline text-stone-900 hover:text-stone-600">
              quick move-in home
            </Link>{" "}
            or a{" "}
            <Link href="/new-build-homes" className="underline text-stone-900 hover:text-stone-600">
              dirt-build release
            </Link>
            , Dr. Jan aligns your sale proceeds with the builder&apos;s completion schedule.
          </p>

          <div className="bg-stone-50 rounded-lg p-6 md:p-8 mb-10 border border-stone-200">
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 mb-4">
              How the sell-to-buy timeline works
            </h2>
            <ol className="list-decimal pl-6 space-y-4 text-stone-700 leading-relaxed">
              <li>
                <strong className="text-stone-900">Net proceeds and payment check first.</strong>{" "}
                Review a conservative net sheet on your current home and run your target contract
                price, HOA dues, and taxes through the{" "}
                <Link href="/mortgage-calculator" className="underline text-stone-900">
                  Sierra at Skyeview mortgage calculator
                </Link>{" "}
                before touring model homes.
              </li>
              <li>
                <strong className="text-stone-900">Builder registration and lot due diligence.</strong>{" "}
                Century Communities requires buyer-agent registration on your first visit. Dr. Jan
                compares the final contract price (lot premium plus options) against recent Skye
                Canyon resales ($535,000 median across 309 closings in the 12 months ending
                September 18, 2026) and checks whether the lot sits in City of Las Vegas SID 609 or
                610.
              </li>
              <li>
                <strong className="text-stone-900">Sync listing launch to build milestones.</strong>{" "}
                For a quick move-in closing in 30 to 60 days, your listing launches immediately with
                pre-inspection and pricing built for clean terms. For a dirt build, listing prep
                starts early and launch times with drywall or framing completion so you avoid an
                unnecessary interim move.
              </li>
              <li>
                <strong className="text-stone-900">Walkthroughs, inspections, and single-move closing.</strong>{" "}
                Dr. Jan coordinates lender milestones, independent inspections, pre-closing
                walkthroughs, and possession timing between your buyer and Century Communities. See
                the full breakdown of{" "}
                <Link href="/services" className="underline text-stone-900">
                  buyer representation services
                </Link>
                .
              </li>
            </ol>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href={calendly("seller-hero-cta")}
              target="_blank"
              rel="noopener noreferrer"
              className="lux-btn text-center"
            >
              Book a listing consultation with Dr. Jan Duffy
            </a>
            <a
              href="tel:+17029034687"
              className="lux-btn-outline text-center"
            >
              Call (702) 903-4687
            </a>
          </div>

          <p className="text-sm text-stone-500">
            Builder sales office for Sierra at Skyeview: Century Communities at 8925 Vanhoy Creek
            St., Las Vegas, NV 89166. Dr. Jan Duffy is an independent buyer&apos;s agent, not
            employed by the builder.
          </p>
        </article>

        <HomesForSaleNearYou campaign={CAMPAIGN} />

        <QABlock items={SELL_TO_BUY_QA} campaign={CAMPAIGN} heading="Sell-to-buy questions for Sierra at Skyeview" />

        <MeetDrJan campaign={CAMPAIGN} />

        <div className="max-w-6xl mx-auto px-4 py-6">
          <FactsFootnote />
        </div>
      </main>

      <SiteFooter />
    </>
  );
};

export default SellToBuySierra;

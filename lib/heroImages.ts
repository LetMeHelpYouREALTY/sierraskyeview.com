/**
 * Sierra at Skyeview community lifestyle heroes.
 * Generated from Parallel research on Skye Canyon amenities, elevation,
 * Mount Charleston setting, and Sierra cluster-home architecture.
 */
export const HERO_IMAGES = {
  goldenHourStreet: {
    src: "/heroes/hero-golden-hour-street.jpg",
    alt: "Sierra at Skyeview two-story home on a Skye Canyon street at golden hour with desert mountain views",
  },
  mountainVista: {
    src: "/heroes/hero-mountain-vista.jpg",
    alt: "Elevated view of Sierra at Skyeview homes in Skye Canyon looking toward snow-capped Mount Charleston",
  },
  twilightHome: {
    src: "/heroes/hero-twilight-home.jpg",
    alt: "Twilight exterior of a Sierra at Skyeview home with warm interior lights and desert sunset sky",
  },
  desertTrail: {
    src: "/heroes/hero-desert-trail.jpg",
    alt: "Desert walking trail beside Sierra at Skyeview homes with Mount Charleston on the horizon",
  },
  communityPool: {
    src: "/heroes/hero-community-pool.jpg",
    alt: "Skye Canyon community pool and clubhouse patio with mountain backdrop in northwest Las Vegas",
  },
  communityPark: {
    src: "/heroes/hero-community-park.jpg",
    alt: "Skye Canyon community park with green fields, shade structures, and desert mountain views",
  },
  clusterDrive: {
    src: "/heroes/hero-cluster-drive.jpg",
    alt: "Sierra at Skyeview cluster homes sharing a private drive at sunrise in Skye Canyon 89166",
  },
} as const;

export type HeroImageKey = keyof typeof HERO_IMAGES;

/** Sensible defaults so every public page gets a distinct community view. */
export const PAGE_HERO: Record<string, HeroImageKey> = {
  "/": "goldenHourStreet",
  "/about": "twilightHome",
  "/blog": "desertTrail",
  "/community": "communityPark",
  "/contact": "clusterDrive",
  "/floor-plans": "clusterDrive",
  "/homes-near-mount-charleston": "mountainVista",
  "/mortgage-calculator": "twilightHome",
  "/new-build-homes": "goldenHourStreet",
  "/northwest-las-vegas-new-homes": "mountainVista",
  "/qa": "communityPark",
  "/quick-move-in": "clusterDrive",
  "/reviews": "communityPool",
  "/sell-your-home-to-buy-at-sierra-skyeview": "goldenHourStreet",
  "/services": "communityPool",
  "/model-1602": "clusterDrive",
  "/model-1708": "goldenHourStreet",
  "/model-1965": "twilightHome",
  "/blog/buyers-agent-advantage-independent-representation": "twilightHome",
  "/blog/complete-guide-buying-new-construction-las-vegas": "clusterDrive",
  "/blog/new-construction-vs-resale-which-right-for-you": "goldenHourStreet",
  "/blog/understanding-hoa-fees-what-to-know": "communityPark",
  "/blog/why-choose-skye-canyon-buyers-guide": "mountainVista",
};

export function heroForPath(path: string) {
  const key = PAGE_HERO[path] ?? "goldenHourStreet";
  return HERO_IMAGES[key];
}

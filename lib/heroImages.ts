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

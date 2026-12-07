import Image from "next/image";
import type { ReactNode } from "react";
import { HERO_IMAGES, type HeroImageKey } from "../lib/heroImages";

type CommunityHeroProps = {
  image?: HeroImageKey;
  src?: string;
  alt?: string;
  children: ReactNode;
  /** Tall full-bleed for homepage; shorter for interior pages. */
  size?: "tall" | "standard" | "compact";
  align?: "left" | "center";
  priority?: boolean;
};

const SIZE_CLASS = {
  tall: "min-h-[78vh]",
  standard: "min-h-[52vh] md:min-h-[58vh]",
  compact: "min-h-[40vh]",
} as const;

/**
 * Full-bleed community lifestyle hero. Image is the composition plane;
 * copy sits over a soft gradient for readable type without card chrome.
 */
export function CommunityHero({
  image = "goldenHourStreet",
  src,
  alt,
  children,
  size = "standard",
  align = "center",
  priority = true,
}: CommunityHeroProps) {
  const asset = HERO_IMAGES[image];
  const imageSrc = src ?? asset.src;
  const imageAlt = alt ?? asset.alt;

  return (
    <section className={`relative ${SIZE_CLASS[size]} flex items-end overflow-hidden`}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        sizes="100vw"
        quality={72}
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/15" />
      <div
        className={`relative z-10 w-full max-w-7xl mx-auto px-4 pb-12 md:pb-16 pt-20 text-white ${
          align === "center" ? "text-center" : "text-left"
        }`}
      >
        {children}
      </div>
    </section>
  );
}

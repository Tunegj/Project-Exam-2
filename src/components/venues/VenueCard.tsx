"use client";

import { formatPrice } from "@/lib/format";
import type { Venue } from "@/types/api";
import { Star, Users } from "lucide-react";
import NextImage from "next/image";
import NextLink from "next/link";
import { useState } from "react";

const FALLBACK_IMAGE = "/venue-placeholder.svg";

type VenueCardProps = {
  venue: Venue;
  headingLevel?: "h2" | "h3";
};

/**
 * One venue in the venue list: image, name, city, rating, guests and price.
 * The whole card links to the venue page.
 * @param - props.headingLevel - h2 when the card sits directly under the page h1, otherwise h3(default)
 */
export default function VenueCard({ venue, headingLevel: Heading = "h3" }: VenueCardProps) {
  const image = venue.media?.[0];
  const [hasError, setHasError] = useState(false);
  const imageUrl = !image?.url || hasError ? FALLBACK_IMAGE : image.url;
  const city = venue.location?.city || "Location unknown";

  return (
    <NextLink
      href={`/venues/${venue.id}`}
      className="group focus-visible:outline-coastal block h-full overflow-hidden rounded-xl bg-white shadow-sm focus-visible:outline-2"
    >
      <div className="bg-navy/10 relative aspect-4/3">
        <NextImage
          src={imageUrl}
          alt=""
          fill
          unoptimized
          onError={() => setHasError(true)}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col gap-1 p-4">
        <Heading className="text-navy text-2xl group-hover:underline">{venue.name}</Heading>
        <p className="text-muted text-sm">{city}</p>

        <div className="text-muted mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="flex items-center gap-1 whitespace-nowrap">
            <Star
              aria-hidden
              className={`text-sand size-4 ${venue.rating > 0 ? "fill-sand" : ""}`}
            />

            {venue.rating > 0 ? (
              <>
                <span className="sr-only">Rating: </span>
                {venue.rating.toFixed(1)}
              </>
            ) : (
              "No rating yet"
            )}
          </span>
          <span className="flex items-center gap-1 whitespace-nowrap">
            <Users aria-hidden className="size-4" />
            Up to {venue.maxGuests} guests
          </span>
        </div>
        <p className="text-navy mt-2 font-medium">
          {formatPrice(venue.price)} <span className="text-muted text-sm font-normal">/ night</span>
        </p>
      </div>
    </NextLink>
  );
}

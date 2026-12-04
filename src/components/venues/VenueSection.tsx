import VenueCard from "@/components/venues/VenueCard";
import VenueCardSkeleton from "@/components/venues/VenueCardSkeleton";
import type { Venue } from "@/types/api";
import NextLink from "next/link";

type VenueSectionProps = {
  title: string;
  venues: Venue[];
};

const listClass =
  "-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4";
const itemClass = "w-4/5 shrink-0 snap-start sm:w-auto";

/**
 * A titled row of venue cards on the home page, with a "See all venues" link.
 */
export default function VenueSection({ title, venues }: VenueSectionProps) {
  return (
    <section className="mb-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-3xl">{title}</h2>
        <NextLink href="/venues" className="text-coastal whitespace-nowrap hover:underline">
          See all venues
        </NextLink>
      </div>
      {venues.length === 0 ? (
        <p className="text-muted">No venues to show yet.</p>
      ) : (
        <ul className={listClass}>
          {venues.map((venue) => (
            <li key={venue.id} className={itemClass}>
              <VenueCard venue={venue} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

type VenueSectionSkeletonProps = {
  title: string;
};

/** Placeholder for VenueSection while its venues load. */
export function VenueSectionSkeleton({ title }: VenueSectionSkeletonProps) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-3xl">{title}</h2>
      <div role="status">
        <span className="sr-only">Loading venues...</span>
        <div aria-hidden className={listClass}>
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className={itemClass}>
              <VenueCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

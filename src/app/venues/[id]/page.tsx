import BookingCard from "@/components/bookings/BookingCard";
import Avatar from "@/components/ui/Avatar";
import BackLink from "@/components/ui/BackLink";
import MobileBookingBar from "@/components/venues/MobileBookingBar";
import VenueAmenities from "@/components/venues/VenueAmenities";
import VenueDescription from "@/components/venues/VenueDescription";
import VenueGallery from "@/components/venues/VenueGallery";
import { ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { getVenue } from "@/lib/venues";
import { MapPin, Star, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

type VenuePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string; updated?: string }>;
};

/** Gets the venue once per request, or shows the 404 page if it doesn't exist. */
const loadVenue = cache(async (id: string) => {
  try {
    return await getVenue(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
});

/** Sets the browser tab title and description from the venue. */
export async function generateMetadata({ params }: VenuePageProps): Promise<Metadata> {
  const { id } = await params;
  const venue = await loadVenue(id);

  return {
    title: `${venue.name} | Holidaze`,
    description:
      venue.description.trim().slice(0, 155) || `Book a stay at ${venue.name} on Holidaze.`,
  };
}

/**
 * Venue page: gallery, details, amenities, host and booking card.
 * Shows a success message when coming from "Create venue" or "Edit venue".
 */
export default async function VenuePage({ params, searchParams }: VenuePageProps) {
  const { id } = await params;
  const { created, updated } = await searchParams;
  const successMessage =
    created === "1"
      ? "Your venue has been created."
      : updated === "1"
        ? "Your changes have been saved."
        : "";
  const venue = await loadVenue(id);
  const { city, country } = venue.location;
  const place = [city, country].filter(Boolean).join(", ") || "Location unknown";

  return (
    <div className="pt-8 md:pb-8">
      <BackLink fallbackHref="/venues" />
      {successMessage && (
        <p
          role="status"
          className="bg-sage/10 text-navy border-sage mt-4 rounded-lg border px-4 py-3"
        >
          {successMessage}
        </p>
      )}
      <h1 className="mt-4 mb-2 text-4xl">{venue.name}</h1>
      <p className="text-muted mb-6 flex items-center gap-1">
        <MapPin aria-hidden className="size-4" />
        {place}
      </p>
      <VenueGallery media={venue.media} name={venue.name} />

      <div className="grid gap-8 md:grid-cols-[1fr_22rem] md:items-start">
        <div>
          <ul className="text-muted mb-8 flex flex-col gap-1 text-sm">
            <li className="flex items-center gap-2">
              <Star
                aria-hidden
                className={`text-sand size-5 ${venue.rating > 0 ? "fill-sand" : ""}`}
              />
              {venue.rating > 0 ? venue.rating.toFixed(1) : "No rating yet"}
            </li>
            <li className="flex items-center gap-2">
              <Users aria-hidden className="size-5" />
              Up to {venue.maxGuests} guests
            </li>
            <li className="text-navy text-xl font-medium">
              {formatPrice(venue.price)}{" "}
              <span className="text-muted text-base font-normal">/ night</span>
            </li>
          </ul>
          <VenueAmenities meta={venue.meta} />
          <VenueDescription text={venue.description} />

          {venue.owner && (
            <div className="mb-8 flex items-center gap-3">
              <Avatar
                name={venue.owner.name}
                avatar={venue.owner.avatar}
                className="size-10 text-sm"
              />
              <p className="text-muted text-sm">
                Hosted by <span className="text-navy font-medium">{venue.owner.name}</span>
              </p>
            </div>
          )}
        </div>
        <BookingCard
          price={venue.price}
          bookings={venue.bookings}
          maxGuests={venue.maxGuests}
          ownerName={venue.owner?.name}
          venueId={venue.id}
        />
      </div>
      <MobileBookingBar
        price={venue.price}
        rating={venue.rating}
        venueId={venue.id}
        ownerName={venue.owner?.name}
      />
    </div>
  );
}

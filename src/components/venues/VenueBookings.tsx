"use client";

import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { getVenue } from "@/lib/venues";
import type { VenueDetails } from "@/types/api";
import { ArrowLeft } from "lucide-react";
import NextLink from "next/link";
import { useEffect, useState } from "react";
import VenueBookingCard from "../bookings/VenueBookingCard";

type VenueBookingProps = {
  venueId: string;
};

export default function VenueBookings({ venueId }: VenueBookingProps) {
  const { user, isReady } = useAuth();
  const [venue, setVenue] = useState<VenueDetails | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  useEffect(() => {
    let ignore = false;

    getVenue(venueId)
      .then((data) => {
        if (!ignore) setVenue(data);
      })
      .catch((err) => {
        if (ignore) return;
        setError(
          err instanceof ApiError ? err.message : "Could not load bookings. Please try again.",
        );
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [venueId]);

  if (!isReady || isLoading) return <p className="text-muted">Loading bookings...</p>;
  if (error)
    return (
      <p role="alert" className="text-error">
        {error}
      </p>
    );
  if (!venue) return null;

  if (!user || user.name !== venue.owner?.name) {
    return <p className="text-muted">Only the owner of this venue can see its bookings.</p>;
  }

  const now = new Date();
  const sorted = [...(venue.bookings ?? [])].sort(
    (a, b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime(),
  );
  const upcoming = sorted.filter((b) => new Date(b.dateTo) >= now);
  const past = sorted.filter((b) => new Date(b.dateTo) < now).reverse();
  const bookings = tab === "upcoming" ? upcoming : past;

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <NextLink
        href={`/venues/${venue.id}`}
        className="text-muted hover:text-navy inline-flex items-center gap-3 py-2 text-sm"
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
        Back to venue
      </NextLink>

      <h1 className="mt-4 mb-6 text-4xl">Bookings for {venue.name}</h1>

      <div role="tablist" aria-label="Booking period" className="mb-6 flex gap-2">
        {(["upcoming", "past"] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={`rounded-lg px-4 py-2 font-medium ${tab === value ? "bg-navy text-white" : "text-navy bg-white"}`}
          >
            {value === "upcoming" ? `Upcoming (${upcoming.length})` : `Past (${past.length})`}
          </button>
        ))}
      </div>

      {bookings.length === 0 ? (
        <p className="text-muted">
          {tab === "upcoming" ? "No upcoming bookings." : "No past bookings yet."}
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {bookings.map((booking) => (
            <VenueBookingCard key={booking.id} booking={booking} price={venue.price} />
          ))}
        </div>
      )}
    </section>
  );
}

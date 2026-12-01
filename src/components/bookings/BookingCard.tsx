"use client";

import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/lib/format";
import type { VenueBooking } from "@/types/api";
import BookingCalendar from "./BookingCalendar";

type BookingCardProps = {
  price: number;
  maxGuests: number;
  bookings?: VenueBooking[];
  ownerName?: string;
  venueId: string;
};

/**
 * Booking card on the venue page: price heading plus the booking calendar.
 * Owners see "Your venue" instead of the price.
 */
export default function BookingCard({
  price,
  bookings,
  maxGuests,
  ownerName,
  venueId,
}: BookingCardProps) {
  const { user } = useAuth();
  const isOwner = !!user && user.name === ownerName;

  return (
    <aside
      id="booking"
      className="min-w-0 scroll-mt-4 rounded-xl bg-white p-4 shadow-sm md:sticky md:top-8 md:p-6"
    >
      {isOwner ? (
        <h2 className="mb-4 text-2xl">Your venue</h2>
      ) : (
        <>
          <h2 className="mb-4 text-2xl">
            {formatPrice(price)} <span className="text-muted text-base">/ night</span>
          </h2>
          <p className="text-muted">Check availability</p>
        </>
      )}
      <BookingCalendar
        bookings={bookings}
        price={price}
        maxGuests={maxGuests}
        ownerName={ownerName}
        venueId={venueId}
      />
    </aside>
  );
}

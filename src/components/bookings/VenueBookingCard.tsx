import { formatDisplayDate } from "@/lib/bookingDates";
import { formatPrice } from "@/lib/format";
import type { VenueBooking } from "@/types/api";
import { differenceInCalendarDays } from "date-fns";
import { CalendarDays, Users } from "lucide-react";

type VenueBookingCardProps = {
  booking: VenueBooking;
  price: number;
};

/** One booking on the owner's venue bookings page: guest, dates and total price. */
export default function VenueBookingCard({ booking, price }: VenueBookingCardProps) {
  const from = new Date(booking.dateFrom);
  const to = new Date(booking.dateTo);
  const nights = differenceInCalendarDays(to, from);
  const guestLabel = booking.guests === 1 ? "guest" : "guests";

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="text-xl">{booking.customer?.name ?? "Unknown guest"}</h2>
      {booking.customer?.email && <p className="text-muted text-sm">{booking.customer.email}</p>}

      <ul className="mt-4 space-y-2 text-sm">
        <li className="flex items-center gap-2">
          <CalendarDays className="text-coastal size-4" aria-hidden="true" />
          {formatDisplayDate(from)} – {formatDisplayDate(to)} · {nights}{" "}
          {nights === 1 ? "night" : "nights"}
        </li>
        <li className="flex items-center gap-2">
          <Users className="text-coastal size-4" aria-hidden="true" />
          {booking.guests} {guestLabel}
        </li>
      </ul>

      <p className="text-navy mt-4 font-semibold">{formatPrice(nights * price)} total</p>
    </article>
  );
}

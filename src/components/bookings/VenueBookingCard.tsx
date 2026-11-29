import { formatDisplayDate } from "@/lib/bookingDates";
import { formatPrice } from "@/lib/format";
import type { VenueBooking } from "@/types/api";
import { CalendarDays, Users } from "lucide-react";

type VenueBookingCardProps = {
  booking: VenueBooking;
  price: number;
};

const DAY_MS = 1000 * 60 * 60 * 24;

export default function VenueBookingCard({ booking, price }: VenueBookingCardProps) {
  const from = new Date(booking.dateFrom);
  const to = new Date(booking.dateTo);
  const nights = Math.round((to.getTime() - from.getTime()) / DAY_MS);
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

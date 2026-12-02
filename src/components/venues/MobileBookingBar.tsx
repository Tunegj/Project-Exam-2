"use client";

import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/lib/format";
import { Star } from "lucide-react";
import NextLink from "next/link";

type MobileBookingBarProps = {
  price: number;
  rating: number;
  venueId: string;
  ownerName?: string;
};

/**
 * Sticky bar at the bottom of the venue page on mobile.
 * Shows the price and rating. Guests jump to the booking calendar; the owner goes to the venue's bookings.
 */
export default function MobileBookingBar({
  price,
  rating,
  venueId,
  ownerName,
}: MobileBookingBarProps) {
  const { user } = useAuth();
  const isOwner = !!user && user.name === ownerName;

  const buttonClass =
    "bg-coastal flex h-12 shrink-0 items-center rounded-lg px-5 font-medium whitespace-nowrap text-white";

  return (
    <div className="border-muted/20 sticky bottom-0 z-40 -mx-4 -mb-4 flex items-center justify-between gap-4 border-t bg-white px-4 py-3 md:hidden">
      <div>
        <p className="text-navy font-semibold">
          {formatPrice(price)} <span className="text-muted font-normal">/ night</span>
        </p>
        {rating > 0 && (
          <p className="text-muted flex items-center gap-1 text-sm">
            <Star aria-hidden="true" className="fill-sand text-sand size-4" />
            <span className="sr-only">Rating: </span>
            {rating.toFixed(1)}
          </p>
        )}
      </div>
      {isOwner ? (
        <NextLink href={`/venues/${venueId}/bookings`} className={buttonClass}>
          View bookings
        </NextLink>
      ) : (
        <a href="#booking" className={buttonClass}>
          Check availability
        </a>
      )}
    </div>
  );
}

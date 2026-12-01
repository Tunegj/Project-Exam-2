import { formatPrice } from "@/lib/format";
import { Star } from "lucide-react";

type MobileBookingBarProps = {
  price: number;
  rating: number;
};

/**
 * Sticky bar at the bottom of the venue page on mobile.
 * Shows the price and rating, and jumps to the booking calendar.
 */
export default function MobileBookingBar({ price, rating }: MobileBookingBarProps) {
  return (
    <div className="border-muted/20 sticky bottom-0 z-40 -mx-4 -mb-4 flex items-center justify-between gap-4 border-t bg-white px-4 py-3 md:hidden">
      <div>
        <p className="text-navy font-semibold">
          {formatPrice(price)} <span className="text-muted font-normal">/ night</span>
        </p>
        {rating > 0 && (
          <p className="text-muted flex items-center gap-1 text-sm">
            <Star aria-hidden="true" className="fill-sand text-sand size-4" />
            {rating.toFixed(1)}
          </p>
        )}
      </div>
      <a
        href="#booking"
        className="bg-coastal flex h-12 shrink-0 items-center rounded-lg px-5 font-medium whitespace-nowrap text-white"
      >
        Check availability
      </a>
    </div>
  );
}

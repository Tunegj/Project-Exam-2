"use client";

import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { getProfileBookings } from "@/lib/bookings";
import type { ProfileBooking } from "@/types/api";
import { startOfDay } from "date-fns";
import { useEffect, useState } from "react";
import BookingDetailsModal from "./BookingDetailsModal";
import BookingsEmptyState from "./BookingsEmptyState";
import ProfileBookingCard from "./ProfileBookingCard";

type Tab = "upcoming" | "past";

/**
 * The customers bookings on their profile, split into upcoming and past stays.
 * Upcoming bookings open a details popup; past ones link to the venue.
 */
export default function ProfileBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<ProfileBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("upcoming");
  const [selected, setSelected] = useState<ProfileBooking | null>(null);

  useEffect(() => {
    if (!user) return;
    let ignore = false;
    getProfileBookings(user.name, user.accessToken)
      .then((data) => {
        if (!ignore) setBookings(data);
      })
      .catch((err) => {
        if (!ignore)
          setError(
            err instanceof ApiError
              ? err.message
              : "Could not load your bookings. Please try again later.",
          );
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [user?.name, user?.accessToken]);

  const today = startOfDay(new Date());
  const sorted = [...bookings].sort(
    (a, b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime(),
  );
  const upcoming = sorted.filter((b) => new Date(b.dateTo) >= today);
  const past = sorted.filter((b) => new Date(b.dateTo) < today).reverse();
  const shown = tab === "upcoming" ? upcoming : past;

  return (
    <section aria-label="Your bookings">
      <div role="tablist" className="flex gap-2">
        <button
          id="tab-upcoming"
          aria-controls="bookings-panel"
          type="button"
          role="tab"
          aria-selected={tab === "upcoming"}
          onClick={() => setTab("upcoming")}
          className={`border-b-2 px-4 py-2 text-sm ${tab === "upcoming" ? "border-coastal text-navy" : "border-sand text-muted"}`}
        >
          Upcoming bookings
        </button>

        <button
          id="tab-past"
          aria-controls="bookings-panel"
          type="button"
          role="tab"
          aria-selected={tab === "past"}
          onClick={() => setTab("past")}
          className={`border-b-2 px-4 py-2 text-sm ${tab === "past" ? "border-coastal text-navy" : "border-sand text-muted"}`}
        >
          Past bookings
        </button>
      </div>

      <div role="tabpanel" className="mt-4" id="bookings-panel" aria-labelledby={`tab-${tab}`}>
        {isLoading ? (
          <p className="text-muted">Loading bookings...</p>
        ) : error ? (
          <p role="alert" className="text-error">
            {error}
          </p>
        ) : shown.length === 0 ? (
          <BookingsEmptyState
            title={tab === "upcoming" ? "No upcoming bookings" : "No past stays yet"}
            text={
              tab === "upcoming"
                ? "When you book a stay, it will show up here."
                : "Past stays will show up here."
            }
          />
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {shown.map((b) => (
              <li key={b.id}>
                <ProfileBookingCard
                  booking={b}
                  isPast={tab === "past"}
                  onSelect={() => setSelected(b)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
      {selected && (
        <BookingDetailsModal
          booking={selected}
          onClose={() => setSelected(null)}
          onCancelled={(id) => {
            setBookings((prev) => prev.filter((b) => b.id !== id));
            setSelected(null);
          }}
        />
      )}
    </section>
  );
}

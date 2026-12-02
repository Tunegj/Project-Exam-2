"use client";

import BookingsEmptyState from "@/components/bookings/BookingsEmptyState";
import ManagerVenueCard from "@/components/profile/ManagerVenueCard";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { getProfileVenues } from "@/lib/venues";
import type { VenueDetails } from "@/types/api";
import { useEffect, useState } from "react";

/**
 * Lists the logged-in venue manager's venues.
 * Shows loading, error and empty state. Used inside ManagerTabs.
 */
export default function ManagerVenues() {
  const { user } = useAuth();
  const [venues, setVenues] = useState<VenueDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    let ignore = false;

    getProfileVenues(user.name, user.accessToken)
      .then((data) => {
        if (!ignore) setVenues(data);
      })
      .catch((err) => {
        if (!ignore)
          setError(
            err instanceof ApiError
              ? err.message
              : "Could not load your venues. Please try again later.",
          );
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [user?.name, user?.accessToken]);

  return (
    <div className="flex flex-col gap-4">
      {isLoading && <p className="text-muted">Loading your venues...</p>}
      {error && (
        <p role="alert" className="text-error">
          {error}
        </p>
      )}
      {!isLoading && !error && venues.length === 0 && (
        <BookingsEmptyState
          title="No venues yet"
          text="Create your first venue so guests can find and book it."
          linkHref="/venues/create"
          linkLabel="Create venue"
        />
      )}
      {venues.length > 0 && (
        <ul className="grid gap-6 sm:grid-cols-2">
          {venues.map((venue) => (
            <li key={venue.id}>
              <ManagerVenueCard venue={venue} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

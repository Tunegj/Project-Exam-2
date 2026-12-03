"use client";

import Button from "@/components/ui/Button";
import VenueCard from "@/components/venues/VenueCard";
import VenueCardSkeleton from "@/components/venues/VenueCardSkeleton";
import { ApiError } from "@/lib/api";
import { getVenues, searchVenues } from "@/lib/venues";
import type { PaginationMeta, Venue } from "@/types/api";
import { useEffect, useState } from "react";

/** Turns an fetch error into a user-friendly error message */
function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof TypeError) return "Could not reach server. Check your internet connection";
  return "Something went wrong while loading venues.";
}

/** Searches if there is a query, otherwise fetches all venues */
function fetchVenues(query: string, page: number) {
  return query ? searchVenues(query, page) : getVenues(page);
}

type VenueListProps = {
  query?: string;
};

/**
 * Grid of venue cards with skeletons while loading and a "Load more" button.
 * @param props.query - search text; empty shows all venues.
 */
export default function VenueList({ query = "" }: VenueListProps) {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setError("");

    fetchVenues(query, 1)
      .then((result) => {
        if (ignore) return;
        setVenues(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [query]);

  async function handleLoadMore() {
    if (!meta?.nextPage) return;
    setIsLoadingMore(true);
    setError("");

    try {
      const result = await fetchVenues(query, meta.nextPage);
      setVenues((prev) => [...prev, ...result.data]);
      setMeta(result.meta);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoadingMore(false);
    }
  }

  const gridClasses = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  if (isLoading) {
    return (
      <div role="status">
        <span className="sr-only">Loading venues...</span>
        <div className={gridClasses}>
          {Array.from({ length: 8 }, (_, i) => (
            <VenueCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error && venues.length === 0) {
    return (
      <p role="alert" className="text-error">
        {error}
      </p>
    );
  }

  if (venues.length === 0) {
    return (
      <p className="text-muted">
        {query
          ? `No venues found for "${query}". Try another search.`
          : "No venues found. Check back later!"}
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <ul className={`w-full ${gridClasses}`}>
        {venues.map((venue) => (
          <li key={venue.id}>
            <VenueCard venue={venue} headingLevel="h2" />
          </li>
        ))}
      </ul>

      {error && (
        <p role="alert" className="text-error">
          {error}
        </p>
      )}

      {meta?.nextPage && (
        <Button variant="secondary" isLoading={isLoadingMore} onClick={handleLoadMore}>
          Load more venues
        </Button>
      )}
    </div>
  );
}

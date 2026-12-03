"use client";

import { useDebounce } from "@/hooks/useDebounce";
import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";

type VenueSearchProps = {
  initialQuery?: string;
  live?: boolean;
};

/**
 * Search input for venues.
 * @param props.initialQuery - text to start with, from the URL.
 * @param props.live - update the results while typing (debounced) instead of only on Enter.
 */
export default function VenueSearch({ initialQuery = "", live = false }: VenueSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [text, setText] = useState(initialQuery);
  const debouncedText = useDebounce(text.trim(), 400);
  const inputId = useId();
  const lastQuery = useRef(initialQuery);

  /** Resets the box when the URL changes from outside, e.g. the Venues link. */
  useEffect(() => {
    if (initialQuery !== lastQuery.current) {
      lastQuery.current = initialQuery;
      setText(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    if (!live || debouncedText === lastQuery.current) return;
    lastQuery.current = debouncedText;
    const url = debouncedText ? `${pathname}?q=${encodeURIComponent(debouncedText)}` : pathname;
    router.replace(url, { scroll: false });
  }, [debouncedText, pathname, router, live]);

  /** Goes to /venues with the search text when the form is submitted. */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = text.trim();
    lastQuery.current = query;
    router.push(query ? `/venues?q=${encodeURIComponent(query)}` : "/venues");
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative mb-8 w-full max-w-md">
      <label htmlFor={inputId} className="sr-only">
        Search venues
      </label>
      <Search aria-hidden className="text-muted absolute top-1/2 left-3 size-5 -translate-y-1/2" />
      <input
        id={inputId}
        name="q"
        type="search"
        placeholder="Search for venues..."
        className={`text-navy focus:ring-coastal border-muted h-12 w-full rounded-lg border bg-white ${live ? "pr-4" : "pr-24"} pl-10 outline-none focus:ring-2`}
        value={text}
        onChange={(event) => setText(event.target.value)}
        enterKeyHint="search"
      />
      {!live && (
        <button
          type="submit"
          className="bg-coastal absolute top-1/2 right-1 -translate-y-1/2 rounded-md px-4 py-2 font-medium text-white"
        >
          Search
        </button>
      )}
    </form>
  );
}

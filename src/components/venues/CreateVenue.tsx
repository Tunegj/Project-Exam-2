"use client";

import VenueForm from "@/components/venues/VenueForm";
import { useAuth } from "@/context/AuthContext";
import { createVenue } from "@/lib/venues";
import type { VenueInput } from "@/types/api";
import NextLink from "next/link";
import { useRouter } from "next/navigation";

/**
 * Client wrapper for the create venue page.
 * Sends the form data to the API and opens the new venue.
 */
export default function CreateVenue() {
  const { user, isReady } = useAuth();
  const router = useRouter();

  if (!isReady) return null;

  if (!user) {
    return (
      <p className="text-muted mt-8">
        Please{" "}
        <NextLink href="/login" className="text-coastal underline">
          log in
        </NextLink>{" "}
        as a venue manager to create venues.
      </p>
    );
  }

  if (!user.venueManager) {
    return (
      <p className="text-muted mt-8">
        Only venue managers can create venues. You&apos;re logged in as a customer.
      </p>
    );
  }

  const token = user.accessToken;

  /**
   * Creates the venue, the redirects to its page
   * @param venue - valid data from the form
   */
  async function handleCreate(venue: VenueInput) {
    const created = await createVenue(venue, token);
    router.push(`/venues/${created.id}?created=1`);
  }

  return <VenueForm submitLabel="Create venue" onSubmit={handleCreate} />;
}

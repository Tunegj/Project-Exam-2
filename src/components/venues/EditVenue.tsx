"use client";

import DeleteVenueButton from "@/components/venues/DeleteVenueButton";
import VenueForm from "@/components/venues/VenueForm";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { getVenue, toVenueInput, updateVenue } from "@/lib/venues";
import type { VenueDetails, VenueInput } from "@/types/api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type EditVenueProps = {
  id: string;
};

/**
 * Client wrapper for the edit venue page.
 * Loads the venue, checks that the user owns it, then shows the form.
 * @param props.id - the id of the venue to edit
 */
export default function EditVenue({ id }: EditVenueProps) {
  const { user, isReady } = useAuth();
  const router = useRouter();
  const [venue, setVenue] = useState<VenueDetails | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getVenue(id)
      .then((data) => {
        if (!ignore) setVenue(data);
      })
      .catch((err) => {
        if (!ignore) setError(err instanceof ApiError ? err.message : "Could not load this venue.");
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  if (!isReady) return null;
  if (error)
    return (
      <p role="alert" className="text-error mt-8">
        {error}
      </p>
    );
  if (!venue) return <p className="text-muted mt-8">Loading venue...</p>;
  if (!user || venue.owner?.name !== user.name) {
    return <p className="text-muted mt-8">You can only edit your own venues.</p>;
  }

  const token = user.accessToken;

  /** Saves the changes, then goes back to the venue page. */
  async function handleUpdate(data: VenueInput) {
    await updateVenue(id, data, token);
    router.push(`/venues/${id}?updated=1`);
  }

  return (
    <>
      <VenueForm
        initialValues={toVenueInput(venue)}
        submitLabel="Save changes"
        onSubmit={handleUpdate}
      />

      <section aria-labelledby="danger-zone" className="border-muted/20 mt-12 border-t pt-8">
        <h2 id="danger-zone" className="mb-2 text-2xl">
          Delete venue
        </h2>
        <p className="text-muted mb-4">Guests won't be able to find or book it anymore.</p>
        <DeleteVenueButton venueId={venue.id} venueName={venue.name} />
      </section>
    </>
  );
}

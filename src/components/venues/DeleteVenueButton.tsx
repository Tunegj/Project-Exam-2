"use client";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { deleteVenue } from "@/lib/venues";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type DeleteVenueButtonProps = {
  venueId: string;
  venueName: string;
};

/**
 * Delete button for a venue, with an "Are you sure?" confirmation step.
 * Sends the owner to their profile after deletion.
 */
export default function DeleteVenueButton({ venueId, venueName }: DeleteVenueButtonProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isConfirming) {
      confirmRef.current?.focus();
    }
  }, [isConfirming]);

  async function handleDelete() {
    if (!user) return;
    setIsDeleting(true);
    setError("");
    try {
      await deleteVenue(venueId, user.accessToken);
      router.push("/profile");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not delete the venue. Please try again.",
      );
      setIsDeleting(false);
    }
  }

  if (!isConfirming) {
    return (
      <Button variant="danger" onClick={() => setIsConfirming(true)}>
        Delete venue
      </Button>
    );
  }

  return (
    <div
      ref={confirmRef}
      tabIndex={-1}
      className="border-error/30 rounded-xl border bg-white p-5 outline-none"
    >
      <p className="font-semibold">Delete {venueName}?</p>
      <p className="text-muted mt-1 text-sm">This removes the venue and can't be undone.</p>
      {error && (
        <p role="alert" className="text-error mt-2 text-sm">
          {error}
        </p>
      )}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button variant="danger" isLoading={isDeleting} onClick={handleDelete}>
          Yes, delete
        </Button>
        <Button variant="secondary" onClick={() => setIsConfirming(false)} disabled={isDeleting}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

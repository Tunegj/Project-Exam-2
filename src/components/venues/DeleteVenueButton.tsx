"use client";

import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { deleteVenue } from "@/lib/venues";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "../ui/Button";

type DeleteVenueButtonProps = {
  venueId: string;
  venueName: string;
};

export default function DeleteVenueButton({ venueId, venueName }: DeleteVenueButtonProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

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
    <div className="border-error/30 rounded-xl border bg-white p-5">
      <p className="font-semibold">Delete {venueName}?</p>
      <p className="text-muted mt-1 text-sm">This removes the venue and can't be undone.</p>
      {error && (
        <p role="alert" className="text-error mt-2 text-sm">
          {error}
        </p>
      )}
      <div className="mt-4 flex gap-2">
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

"use client";

import Button from "@/components/ui/Button";
import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

/**
 * Shown by Next.js when a page throws an unexpected error.
 * Lets the user retry without reloading the whole site.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="py-12">
      <h1 className="text-navy mb-2 text-3xl">Something went wrong</h1>
      <p className="text-muted mb-6">
        Please try again. If the problem continues, come back later.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}

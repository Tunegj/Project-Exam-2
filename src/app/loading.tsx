import { LoaderCircle } from "lucide-react";

/**
 * Shown by Next.js while the page is loading.
 */
export default function Loading() {
  return (
    <div className="flex justify-center py-24" role="status">
      <LoaderCircle aria-hidden className="text-coastal size-8 animate-spin" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

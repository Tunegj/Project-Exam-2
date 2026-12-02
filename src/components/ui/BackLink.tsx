"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

type BackLinkProps = {
  fallbackHref: string;
  label?: string;
};

/**
 * Back button. Goes to the previous page or to fallbackHref if there's no history.
 * @param props.fallbackHref - URL to navigate to if there's no history.
 * @param props.label - Text for the back button (default: "Back").
 */
export default function BackLink({ fallbackHref, label = "Back" }: BackLinkProps) {
  const router = useRouter();

  function handleClick() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="text-muted hover:text-navy inline-flex cursor-pointer items-center gap-3 py-2 text-sm"
    >
      <ArrowLeft aria-hidden="true" className="size-5" />
      {label}
    </button>
  );
}

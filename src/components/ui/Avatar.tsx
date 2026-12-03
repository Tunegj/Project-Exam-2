"use client";

import type { Media } from "@/types/api";
import NextImage from "next/image";
import { useState } from "react";

type AvatarProps = {
  name: string;
  avatar: Media | null;
  className?: string;
};

/** Gets two initials from a name, e.g. "John_Doe" -> "JD". */
function getInitials(name: string): string {
  const parts = name.split("_").filter(Boolean);
  const initials = parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2);
  return initials.toUpperCase();
}

/**
 * Round profile picture. Shows initials if there's no image or it fails to load.
 * @param props.className - size and text classes (default: "size-10 text-sm")
 */
export default function Avatar({ name, avatar, className = "size-10 text-sm" }: AvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const hasError = !!avatar?.url && failedUrl === avatar.url;

  if (!avatar?.url || hasError) {
    return (
      <span
        role="img"
        aria-label={`${name}'s avatar`}
        className={`bg-coastal flex shrink-0 items-center justify-center rounded-full font-medium text-white ${className}`}
      >
        {getInitials(name)}
      </span>
    );
  }

  return (
    <NextImage
      src={avatar.url.trim()}
      alt={avatar.alt || `${name}'s avatar`}
      width={96}
      height={96}
      unoptimized
      onError={() => setFailedUrl(avatar.url)}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
}

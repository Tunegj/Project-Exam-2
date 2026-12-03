"use client";

import { getFooterGroups } from "@/components/layout/footerLinks";
import { useAuth } from "@/context/AuthContext";
import { Send } from "lucide-react";
import NextLink from "next/link";

/**
 * Site footer. Shows different link groups for guests, customers and venue managers.
 */
export default function Footer() {
  const { user } = useAuth();
  const groups = getFooterGroups(user);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-ivory mt-auto">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 md:px-12 lg:flex-row lg:items-center lg:justify-between">
        <NextLink href="/" className="font-serif text-2xl">
          Holidaze
        </NextLink>

        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-6">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sand font-sans text-sm font-semibold">{group.title}</h2>
                <ul className="mt-2 space-y-2 text-sm">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <NextLink href={link.href} className="hover:underline">
                        {link.label}
                      </NextLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div>
            <h2 className="text-sand font-sans text-sm font-semibold">Contact</h2>
            <a
              href="mailto:hello@holidaze.no"
              className="mt-2 inline-flex items-center gap-2 text-sm underline"
            >
              <Send aria-hidden="true" className="size-4" />
              hello@holidaze.no
            </a>
          </div>
        </div>

        <p className="text-sm opacity-80">© {year} Holidaze</p>
      </div>
    </footer>
  );
}

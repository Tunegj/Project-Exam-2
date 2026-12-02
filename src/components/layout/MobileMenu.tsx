"use client";

import Button from "@/components/ui/Button";
import type { LoginResponse } from "@/types/auth";
import { Menu, X } from "lucide-react";
import NextLink from "next/link";
import { useRef } from "react";

type MobileMenuProps = {
  user: LoginResponse | null;
  onLogout: () => void;
};

const menuLink = "block py-3 text-white hover:text-sand";

/**
 * Full-screen navigation menu for small screens.
 * Uses the native dialog element (focus trap, Esc to close).
 */
export default function MobileMenu({ user, onLogout }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function open() {
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function handleLogout() {
    close();
    onLogout();
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={open}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="p-2 text-white"
      >
        <Menu aria-hidden className="size-6" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="bg-navy m-0 size-full max-h-none max-w-none px-4 py-3"
      >
        <div className="flex items-center justify-between">
          <NextLink href="/" onClick={close} className="font-serif text-[28px] text-white">
            Holidaze
          </NextLink>
          <button type="button" onClick={close} aria-label="Close menu" className="p-2 text-white">
            <X aria-hidden className="size-6" />
          </button>
        </div>

        <ul className="mt-6">
          <li>
            <NextLink href="/venues" onClick={close} className={menuLink}>
              Venues
            </NextLink>
          </li>

          {user ? (
            <>
              <li>
                <NextLink href="/profile" onClick={close} className={menuLink}>
                  My profile
                </NextLink>
              </li>

              {user.venueManager && (
                <li>
                  <NextLink href="/venues/create" onClick={close} className={menuLink}>
                    Create venue
                  </NextLink>
                </li>
              )}
              <li className="mt-4">
                <Button variant="outline-light" onClick={handleLogout}>
                  Log out
                </Button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NextLink href="/login" onClick={close} className={menuLink}>
                  Log in
                </NextLink>
              </li>
              <li className="mt-4">
                <NextLink
                  href="/register"
                  onClick={close}
                  className="bg-sand text-navy hover:bg-sand/90 inline-flex h-12 items-center rounded-lg px-6 font-medium"
                >
                  Register
                </NextLink>
              </li>
            </>
          )}
        </ul>
      </dialog>
    </div>
  );
}

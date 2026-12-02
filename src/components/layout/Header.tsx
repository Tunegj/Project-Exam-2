"use client";

import MobileMenu from "@/components/layout/MobileMenu";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import NextLink from "next/link";
import { useRouter } from "next/navigation";

const navLink = "text-white hover:text-sand focus-visible:outline-2 focus-visible:outline-white";

/**
 * Site header: logo and links that change for guests, customers and venue managers.
 * On small screens, the navigation collapses into a mobile menu.
 */
export default function Header() {
  const { user, isReady, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className="bg-navy">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3"
      >
        <NextLink href="/" className="font-serif text-[28px] text-white">
          Holidaze
        </NextLink>

        {isReady && (
          <>
            <ul className="hidden items-center gap-6 md:flex">
              <li>
                <NextLink href="/venues" className={navLink}>
                  Venues
                </NextLink>
              </li>

              {user ? (
                <>
                  <li>
                    <NextLink href="/profile" className={`${navLink} flex items-center gap-2`}>
                      {user.avatar?.url && (
                        <Avatar name={user.name} avatar={user.avatar} className="size-7 text-xs" />
                      )}
                      Profile
                    </NextLink>
                  </li>
                  <li>
                    <Button variant="outline-light" onClick={handleLogout}>
                      Log out
                    </Button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <NextLink href="/login" className={navLink}>
                      Log in
                    </NextLink>
                  </li>
                  <li>
                    <NextLink
                      href="/register"
                      className="bg-sand text-navy hover:bg-sand/90 inline-flex h-12 items-center rounded-lg px-6 font-medium"
                    >
                      Register
                    </NextLink>
                  </li>
                </>
              )}
            </ul>

            <MobileMenu user={user} onLogout={handleLogout} />
          </>
        )}
      </nav>
    </header>
  );
}

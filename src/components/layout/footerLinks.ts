export type FooterLink = { label: string; href: string };
export type FooterGroup = { title: string; links: FooterLink[] };

/**
 * Returns the footer link groups for the current user.
 * @param user - The logged-in user, or null for a guest.
 * @returns The link groups to show, in display order.
 */
export function getFooterGroups(user: { venueManager?: boolean } | null): FooterGroup[] {
  const explore: FooterGroup = {
    title: "Explore",
    links: [{ label: "All venues", href: "/venues" }],
  };

  if (!user) {
    return [
      explore,
      {
        title: "Account",
        links: [
          { label: "Log in", href: "/login" },
          { label: "Register", href: "/register" },
        ],
      },
    ];
  }

  const groups: FooterGroup[] = [
    explore,
    {
      title: "Account",
      links: [
        { label: "My profile", href: "/profile" },
        { label: "My bookings", href: "/profile" },
        { label: "Edit profile", href: "/profile" },
      ],
    },
  ];

  if (user.venueManager) {
    groups.push({
      title: "Manage",
      links: [
        { label: "My venues", href: "/profile" },
        { label: "Create venue", href: "/venues/create" },
      ],
    });
  }

  return groups;
}

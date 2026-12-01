export type FooterLink = { label: string; href: string };
export type FooterGroup = { title: string; links: FooterLink[] };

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

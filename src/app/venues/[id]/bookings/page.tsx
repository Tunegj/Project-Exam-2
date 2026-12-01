import VenueBookings from "@/components/venues/VenueBookings";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Venue bookings | Holidaze",
};

/** Bookings page for one venue. Only the venue's owner can see the list. */
export default async function VenueBookingsPage({ params }: PageProps<"/venues/[id]/bookings">) {
  const { id } = await params;

  return <VenueBookings venueId={id} />;
}

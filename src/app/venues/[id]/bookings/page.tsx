import VenueBookings from "@/components/venues/VenueBookings";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata = {
  title: "Venue bookings | Holidaze",
};

export default async function VenueBookingsPage({ params }: PageProps) {
  const { id } = await params;
  return <VenueBookings venueId={id} />;
}

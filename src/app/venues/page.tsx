import VenueList from "@/components/venues/VenueList";
import VenueSearch from "@/components/venues/VenueSearch";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Venues | Holidaze",
  description: "Browse holiday venues to book with Holidaze.",
};

type VenuesPageProps = {
  searchParams: Promise<{ q?: string }>;
};

/** Venues page: Lists all venues, or search results when the URL has ?q= */
export default async function VenuesPage({ searchParams }: VenuesPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  return (
    <div className="py-8">
      <VenueSearch initialQuery={query} live />
      <h1 className="mb-8 text-4xl">{query ? `Search results for "${query}"` : "All venues"}</h1>
      <VenueList query={query} />
    </div>
  );
}

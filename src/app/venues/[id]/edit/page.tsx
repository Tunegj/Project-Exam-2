import BackLink from "@/components/ui/BackLink";
import EditVenue from "@/components/venues/EditVenue";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Edit venue | Holidaze" };

/** Edit venue page. Only the venue's owner can use the form. */
export default async function EditVenuePage({ params }: PageProps<"/venues/[id]/edit">) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-2xl py-8">
      <BackLink fallbackHref="/profile" />
      <h1 className="text-navy mt-4 text-4xl">Edit venue</h1>
      <EditVenue id={id} />
    </div>
  );
}

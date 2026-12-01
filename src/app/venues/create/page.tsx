import BackLink from "@/components/ui/BackLink";
import CreateVenue from "@/components/venues/CreateVenue";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Create venue | Holidaze" };

/** Create venue page. Only venue managers can use this form. */
export default function CreateVenuePage() {
  return (
    <div className="mx-auto max-w-2xl py-8">
      <BackLink fallbackHref="/profile" />
      <h1 className="text-navy mt-4 text-4xl">Create venue</h1>
      <CreateVenue />
    </div>
  );
}

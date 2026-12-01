import RequireAuth from "@/components/auth/RequireAuth";
import ProfileContent from "@/components/profile/ProfileContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My profile | Holidaze",
};

/** Profile page. Only logged in users can see it. */
export default function ProfilePage() {
  return (
    <RequireAuth>
      <ProfileContent />
    </RequireAuth>
  );
}

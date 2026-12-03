"use client";

import ProfileBookings from "@/components/bookings/ProfileBookings";
import EditProfileForm from "@/components/profile/EditProfileForm";
import ManagerTabs from "@/components/profile/ManagerTabs";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { getProfile } from "@/lib/profile";
import type { Profile } from "@/types/api";
import NextImage from "next/image";
import { useEffect, useState } from "react";

/**
 * Profile page content: banner, avatar, info, bio and edit form.
 * Venue managers see their venues and bookings in tab; customers see their bookings.
 */
export default function ProfileContent() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!user) return;
    let ignore = false;

    getProfile(user.name, user.accessToken)
      .then((data) => {
        if (!ignore) setProfile(data);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err instanceof ApiError ? err.message : "Could not load your profile.");
      });

    return () => {
      ignore = true;
    };
  }, [user?.name, user?.accessToken]);

  function handleProfileSaved(updated: Profile) {
    setProfile(updated);
    updateUser({ avatar: updated.avatar });
    setIsEditing(false);
    setSuccessMessage("Profile updated.");
  }

  if (!user) return null;
  if (error)
    return (
      <p role="alert" className="text-error min-h-screen py-12">
        {error}
      </p>
    );
  if (!profile) return <p className="text-muted min-h-screen py-12">Loading profile...</p>;

  return (
    <div className="min-h-screen py-8">
      <div className="bg-coastal/20 relative h-40 overflow-hidden rounded-xl md:h-56">
        {profile.banner?.url && (
          <NextImage
            src={profile.banner.url}
            alt={profile.banner.alt || ""}
            fill
            unoptimized
            priority
            className="object-cover"
          />
        )}
      </div>

      <section className="grid gap-10 pb-12 lg:grid-cols-[18rem_1fr]">
        <div>
          <div className="relative -mt-12 ml-6 w-fit">
            <Avatar
              name={profile.name}
              avatar={profile.avatar}
              className="ring-ivory size-24 text-3xl ring-4"
            />
          </div>
          <h1 className="text-navy mt-4 text-3xl">{profile.name}</h1>
          <p className="text-muted mt-1 text-sm">{profile.email}</p>
          <p className="text-muted mt-1 text-sm">
            {profile.venueManager ? "Venue manager" : "Customer"}
          </p>

          {profile.bio && <p className="text-navy mt-4 max-w-prose">{profile.bio}</p>}

          {isEditing ? (
            <EditProfileForm
              profile={profile}
              token={user.accessToken}
              onSaved={handleProfileSaved}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <Button
              variant="secondary"
              className="mt-6"
              onClick={() => {
                setSuccessMessage("");
                setIsEditing(true);
              }}
            >
              Edit profile
            </Button>
          )}
          <p role="status" className="mt-3 text-sm text-green-700">
            {successMessage}
          </p>
        </div>
        <div className="lg:pt-16">
          {profile.venueManager ? <ManagerTabs /> : <ProfileBookings />}
        </div>
      </section>
    </div>
  );
}

"use client";

import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import { ApiError } from "@/lib/api";
import { updateProfile } from "@/lib/profile";
import type { Profile } from "@/types/api";
import { useState, type SubmitEvent } from "react";

const BIO_MAX = 160;

type EditProfileFormProps = {
  profile: Profile;
  token: string;
  onSaved: (profile: Profile) => void;
  onCancel: () => void;
};

/** Form for editing the logged-in users's avatar and bio. */
export default function EditProfileForm({
  profile,
  token,
  onSaved,
  onCancel,
}: EditProfileFormProps) {
  const [url, setUrl] = useState(profile.avatar?.url ?? "");
  const [bio, setBio] = useState(profile.bio ?? "");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      const updated = await updateProfile(
        profile.name,
        { avatar: { url: url.trim(), alt: `${profile.name}'s avatar` }, bio: bio.trim() },
        token,
      );
      onSaved(updated);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save your profile.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex max-w-md flex-col gap-4">
      <div className="flex items-center gap-4">
        <Avatar
          name={profile.name}
          avatar={url ? { url, alt: "" } : null}
          className="size-24 text-3xl"
        />
        <p className="text-muted text-sm">Preview</p>
      </div>

      <FormField
        label="Image URL"
        name="url"
        type="url"
        required
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        helperText="Paste a link to a public image"
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="bio" className="text-sm font-medium">
          Bio
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          maxLength={BIO_MAX}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          aria-describedby="bio-message"
          className="text-navy focus:ring-coastal border-muted rounded-lg border bg-white px-4 py-3 outline-none focus:ring-2"
        />
        <p id="bio-message" className="text-muted text-sm">
          {bio.length}/{BIO_MAX} characters
        </p>
      </div>

      {error && (
        <p role="alert" className="text-error text-sm">
          {error}
        </p>
      )}
      <div className="flex gap-4">
        <Button type="submit" isLoading={isSaving}>
          Save profile
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

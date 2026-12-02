import type { Profile } from "@/types/api";

export type RegisterData = {
  name: string;
  email: string;
  password: string;
  venueManager: boolean;
};

export type LoginData = {
  email: string;
  password: string;
};

/** What the login endpoint returns: the profile plus the access token */
export type LoginResponse = Profile & {
  accessToken: string;
};

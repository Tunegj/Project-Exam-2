import { apiFetch } from "@/lib/api";
import type { ApiResponse, Profile, UpdateProfileData } from "@/types/api";

/**
 * Gets one Holidaze profile by name
 *
 * @param name - The profile name (also the id in the URL)
 * @param token - The logged-in user's access token
 * @returns The profile
 * @throws {ApiError} If the request fails, e.g 404 if the profile doesn't exist
 */
export async function getProfile(name: string, token: string): Promise<Profile> {
  const response = await apiFetch<ApiResponse<Profile>>(
    `/holidaze/profiles/${encodeURIComponent(name)}`,
    { token },
  );
  return response.data;
}

/**
 * Updates the logged in user's profile. Only the fields you send are changed.
 *
 * @param name - The profile name (also the id in the URL)
 * @param data - Fields to change, e.g. avatar and/or bio
 * @param token - The logged in user's access token.
 * @returns The updated profile
 * @throws {ApiError} If the request fails, e.g 400 for a broke image url
 */
export async function updateProfile(
  name: string,
  data: UpdateProfileData,
  token: string,
): Promise<Profile> {
  const response = await apiFetch<ApiResponse<Profile>>(
    `/holidaze/profiles/${encodeURIComponent(name)}`,
    { method: "PUT", token, body: JSON.stringify(data) },
  );
  return response.data;
}

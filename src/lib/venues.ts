import { apiFetch } from "@/lib/api";
import type { ApiResponse, PaginationMeta, Venue, VenueDetails, VenueInput } from "@/types/api";

export type VenueListResponse = {
  data: Venue[];
  meta: PaginationMeta;
};

/**
 * Gets one page of venues, newest or best rated first.
 *
 * @param page - Page number, starting at 1
 * @param limit - Venues per page
 * @param sort -  "created" (newest) or "rating" (best first)
 * @returns The venues and pagination info
 * @throws {ApiError} If the API answers with an error
 * @throws {TypeError} if there is no network connection
 */
export async function getVenues(
  page = 1,
  limit = 12,
  sort: "created" | "rating" = "created",
): Promise<VenueListResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    sort,
    sortOrder: "desc",
  });

  return apiFetch<VenueListResponse>(`/holidaze/venues?${params}`);
}

/**
 * Searches for venues matching the query.
 * @param query - the search query
 * @param page - Page number, starting at 1
 * @param limit - Venues per page
 * @returns The venues and pagination info
 */
export async function searchVenues(
  query: string,
  page = 1,
  limit = 12,
): Promise<VenueListResponse> {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(limit),
    sort: "created",
    sortOrder: "desc",
  });

  return apiFetch<VenueListResponse>(`/holidaze/venues/search?${params}`);
}

/**
 * Gets one venue with its owner and bookings
 *
 * @param id - The venue id
 * @returns The venue
 * @throws {ApiError} If the API answers with an error, e.g 404 for unkownd ids.
 */
export async function getVenue(id: string): Promise<VenueDetails> {
  const response = await apiFetch<ApiResponse<VenueDetails>>(
    `/holidaze/venues/${encodeURIComponent(id)}?_owner=true&_bookings=true`,
  );
  return response.data;
}

/**
 * Gets a manager's venues, with their bookings.
 * @param name - the profile name
 * @param token - the user's access token
 * @returns the venues this profile owns
 */
export async function getProfileVenues(name: string, token: string): Promise<VenueDetails[]> {
  const response = await apiFetch<ApiResponse<VenueDetails[]>>(
    `/holidaze/profiles/${encodeURIComponent(name)}/venues?_bookings=true`,
    { token },
  );
  return response.data;
}

/**
 * Creates a new venue for the logged-in venue manager.
 * @param venue - The venue data from the form
 * @param token - the user's access token
 * @returns the created venue
 */
export async function createVenue(venue: VenueInput, token: string): Promise<Venue> {
  const response = await apiFetch<ApiResponse<Venue>>("/holidaze/venues", {
    method: "POST",
    token,
    body: JSON.stringify(venue),
  });
  return response.data;
}

/**
 * Updates an existing venue. Only the owner can do this.
 * @param id - the venue's id
 * @param venue - the new venue data from the form
 * @param token - the user's access token
 * @returns the updated venue
 */
export async function updateVenue(id: string, venue: VenueInput, token: string): Promise<Venue> {
  const response = await apiFetch<ApiResponse<Venue>>(
    `/holidaze/venues/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      token,
      body: JSON.stringify(venue),
    },
  );
  return response.data;
}

/**
 * Deletes a venue. Only the owner can do this.
 * @param id - the venue's id
 * @param token - the user's access token
 */
export async function deleteVenue(id: string, token: string): Promise<void> {
  await apiFetch<void>(`/holidaze/venues/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}

/**
 * Turns a venue from the API into starting values for VenueForm.
 * Keeps only the fields the form edits
 * @param venue - the venue as returned by the API
 * @returns - the same venue in the VenueInput shape
 */
export function toVenueInput(venue: Venue): VenueInput {
  return {
    name: venue.name,
    description: venue.description ?? "",
    price: venue.price,
    maxGuests: venue.maxGuests,
    media: venue.media?.map(({ url, alt }) => ({ url, alt: alt ?? "" })) ?? [],
    meta: {
      wifi: venue.meta?.wifi ?? false,
      parking: venue.meta?.parking ?? false,
      breakfast: venue.meta?.breakfast ?? false,
      pets: venue.meta?.pets ?? false,
    },
    location: {
      address: venue.location?.address ?? "",
      city: venue.location?.city ?? "",
      zip: venue.location?.zip ?? "",
      country: venue.location?.country ?? "",
    },
  };
}

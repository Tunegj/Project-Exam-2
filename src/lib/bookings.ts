import { apiFetch } from "@/lib/api";
import type { ApiResponse, CreateBookingData, ProfileBooking, VenueBooking } from "@/types/api";

/**
 * Books a venue for the logged-in user.
 * @param data - venueId, dateFrom, dateTo and guests
 * @param token - the user's access token
 * @returns The new booking.
 */
export async function createBooking(data: CreateBookingData, token: string): Promise<VenueBooking> {
  const response = await apiFetch<ApiResponse<VenueBooking>>("/holidaze/bookings", {
    method: "POST",
    token,
    body: JSON.stringify(data),
  });
  return response.data;
}

/**
 * Gets all of a users bookings, soonest first.
 * @param name - the profile name
 * @param token - the users access token
 */
export async function getProfileBookings(name: string, token: string): Promise<ProfileBooking[]> {
  const response = await apiFetch<ApiResponse<ProfileBooking[]>>(
    `/holidaze/profiles/${encodeURIComponent(name)}/bookings?_venue=true&sort=dateFrom&sortOrder=asc`,
    { token },
  );
  return response.data;
}

/**
 * Deletes a booking by its ID.
 * @param id - the booking ID
 * @param token - the user's access token
 */
export async function deleteBooking(id: string, token: string): Promise<void> {
  await apiFetch<void>(`/holidaze/bookings/${encodeURIComponent(id)}`, { method: "DELETE", token });
}

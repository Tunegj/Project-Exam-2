export type Media = {
  url: string;
  alt: string;
};

export type Profile = {
  name: string;
  email: string;
  bio?: string | null;
  avatar: Media | null;
  banner: Media | null;
  venueManager: boolean;
};

export type UpdateProfileData = {
  avatar?: Media;
  bio?: string;
};

/** The `{data, meta }` wrapper every Noroff API response comes in. */
export type ApiResponse<T> = {
  data: T;
  meta: Record<string, unknown>;
};

export type VenueLocation = {
  address: string | null;
  city: string | null;
  zip: string | null;
  country: string | null;
  continent: string | null;
  lat: number;
  lng: number;
};

export type VenueMeta = {
  wifi: boolean;
  parking: boolean;
  breakfast: boolean;
  pets: boolean;
};

export type Venue = {
  id: string;
  name: string;
  description: string;
  media: Media[];
  price: number;
  maxGuests: number;
  rating: number;
  created: string;
  updated: string;
  meta: VenueMeta;
  location: VenueLocation;
  bookings?: VenueBooking[];
};

export type PaginationMeta = {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
  pageCount: number;
  totalCount: number;
};

export type VenueBooking = {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  customer?: {
    name: string;
    email: string;
    avatar?: Media;
  };
};

/** A venue fetched with `_owner=true` (and usually `_bookings=true`) */
export type VenueDetails = Venue & {
  owner?: Profile;
};

export type CreateBookingData = {
  dateFrom: string;
  dateTo: string;
  guests: number;
  venueId: string;
};

/** A booking fetched from a profile with `_venue=true`. */
export type ProfileBooking = VenueBooking & { venue: Venue };

/** What VenueForm sends when creating or updating a venue. */
export type VenueInput = {
  name: string;
  description: string;
  price: number;
  maxGuests: number;
  media?: Media[];
  meta?: VenueMeta;
  location?: { address?: string; city?: string; zip?: string; country?: string };
};

export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  status: "draft" | "published" | "archived";
  author_id: number;
  meta: {
    categories?: string[];
    tags?: string[];
    seo_title?: string;
    seo_description?: string;
  } | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  author?: {
    id: number;
    name: string;
    email: string;
  };
}

export interface Destination {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  country: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
  highlights: string[];
  gallery: string[];
  attractions: {
    name: string;
    description: string;
    distance: number; // in km
  }[];
  status: "draft" | "published" | "archived";
  meta: {
    seo_title?: string;
    seo_description?: string;
    region?: string;
  } | null;
  created_at: string;
  updated_at: string;
}

export interface Package {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  hotels: number[]; // array of hotel IDs
  price_minor: number; // price in minor units
  currency: string;
  duration_days: number;
  inclusions: string[];
  exclusions: string[];
  valid_from: string;
  valid_to: string;
  status: "draft" | "published" | "archived";
  meta: {
    seo_title?: string;
    seo_description?: string;
    difficulty?: "easy" | "moderate" | "challenging";
    group_size?: {
      min: number;
      max: number;
    };
  } | null;
  created_at: string;
  updated_at: string;
  // Computed fields
  price_display?: string;
  formatted_duration?: string;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}

// Filter interfaces
export interface BlogFilters {
  search?: string;
  category?: string;
  author?: number;
  from?: string;
  to?: string;
  page?: number;
  per_page?: number;
}

export interface DestinationFilters {
  search?: string;
  country?: string;
  city?: string;
  region?: string;
  page?: number;
  per_page?: number;
}

export interface PackageFilters {
  search?: string;
  price_min?: number;
  price_max?: number;
  duration_min?: number;
  duration_max?: number;
  destination?: string;
  valid_from?: string;
  valid_to?: string;
  page?: number;
  per_page?: number;
}

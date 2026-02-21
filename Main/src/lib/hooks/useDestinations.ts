import { useState, useEffect } from "react";
import {
  Destination,
  DestinationFilters,
  PaginatedResponse,
} from "../types/content";
import { mockDestinations } from "../data/mockData";

export function useDestinations(filters: DestinationFilters = {}) {
  const [data, setData] = useState<PaginatedResponse<Destination> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        let filteredDestinations = [...mockDestinations];

        // Apply filters
        if (filters.search) {
          const searchTerm = filters.search.toLowerCase();
          filteredDestinations = filteredDestinations.filter(
            (destination) =>
              destination.name.toLowerCase().includes(searchTerm) ||
              destination.country.toLowerCase().includes(searchTerm) ||
              destination.city.toLowerCase().includes(searchTerm) ||
              destination.description?.toLowerCase().includes(searchTerm)
          );
        }

        if (filters.country) {
          filteredDestinations = filteredDestinations.filter(
            (destination) =>
              destination.country.toLowerCase() ===
              filters.country!.toLowerCase()
          );
        }

        if (filters.city) {
          filteredDestinations = filteredDestinations.filter(
            (destination) =>
              destination.city.toLowerCase() === filters.city!.toLowerCase()
          );
        }

        if (filters.region) {
          filteredDestinations = filteredDestinations.filter(
            (destination) =>
              destination.meta?.region?.toLowerCase() ===
              filters.region!.toLowerCase()
          );
        }

        // Pagination
        const page = filters.page || 1;
        const perPage = filters.per_page || 12;
        const startIndex = (page - 1) * perPage;
        const endIndex = startIndex + perPage;
        const paginatedDestinations = filteredDestinations.slice(
          startIndex,
          endIndex
        );

        const total = filteredDestinations.length;
        const lastPage = Math.ceil(total / perPage);

        setData({
          data: paginatedDestinations,
          pagination: {
            current_page: page,
            last_page: lastPage,
            per_page: perPage,
            total,
            from: startIndex + 1,
            to: Math.min(endIndex, total),
          },
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch destinations"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDestinations();
  }, [filters]);

  return { data, isLoading, error };
}

export function useDestination(slug: string) {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300));

        const foundDestination = mockDestinations.find((d) => d.slug === slug);

        if (!foundDestination) {
          setError("Destination not found");
          return;
        }

        setDestination(foundDestination);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch destination"
        );
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchDestination();
    }
  }, [slug]);

  return { destination, isLoading, error };
}

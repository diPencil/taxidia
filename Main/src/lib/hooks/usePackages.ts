import { useState, useEffect } from "react";
import { Package, PackageFilters, PaginatedResponse } from "../types/content";
import { mockPackages } from "../data/mockData";

export function usePackages(filters: PackageFilters = {}) {
  const [data, setData] = useState<PaginatedResponse<Package> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        let filteredPackages = [...mockPackages];

        // Apply filters
        if (filters.search) {
          const searchTerm = filters.search.toLowerCase();
          filteredPackages = filteredPackages.filter(
            (pkg) =>
              pkg.name.toLowerCase().includes(searchTerm) ||
              pkg.description?.toLowerCase().includes(searchTerm)
          );
        }

        if (filters.price_min !== undefined) {
          filteredPackages = filteredPackages.filter(
            (pkg) => pkg.price_minor >= filters.price_min! * 100 // Convert to minor units
          );
        }

        if (filters.price_max !== undefined) {
          filteredPackages = filteredPackages.filter(
            (pkg) => pkg.price_minor <= filters.price_max! * 100 // Convert to minor units
          );
        }

        if (filters.duration_min !== undefined) {
          filteredPackages = filteredPackages.filter(
            (pkg) => pkg.duration_days >= filters.duration_min!
          );
        }

        if (filters.duration_max !== undefined) {
          filteredPackages = filteredPackages.filter(
            (pkg) => pkg.duration_days <= filters.duration_max!
          );
        }

        if (filters.destination) {
          filteredPackages = filteredPackages.filter(
            (pkg) =>
              pkg.name
                .toLowerCase()
                .includes(filters.destination!.toLowerCase()) ||
              pkg.description
                ?.toLowerCase()
                .includes(filters.destination!.toLowerCase())
          );
        }

        if (filters.valid_from) {
          filteredPackages = filteredPackages.filter(
            (pkg) => new Date(pkg.valid_from) <= new Date(filters.valid_from!)
          );
        }

        if (filters.valid_to) {
          filteredPackages = filteredPackages.filter(
            (pkg) => new Date(pkg.valid_to) >= new Date(filters.valid_to!)
          );
        }

        // Pagination
        const page = filters.page || 1;
        const perPage = filters.per_page || 12;
        const startIndex = (page - 1) * perPage;
        const endIndex = startIndex + perPage;
        const paginatedPackages = filteredPackages.slice(startIndex, endIndex);

        const total = filteredPackages.length;
        const lastPage = Math.ceil(total / perPage);

        setData({
          data: paginatedPackages,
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
          err instanceof Error ? err.message : "Failed to fetch packages"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchPackages();
  }, [filters]);

  return { data, isLoading, error };
}

export function usePackage(slug: string) {
  const [packageData, setPackageData] = useState<Package | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300));

        const foundPackage = mockPackages.find((p) => p.slug === slug);

        if (!foundPackage) {
          setError("Package not found");
          return;
        }

        setPackageData(foundPackage);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch package"
        );
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchPackage();
    }
  }, [slug]);

  return { package: packageData, isLoading, error };
}

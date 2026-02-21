import { useState, useEffect } from "react";
import { Blog, BlogFilters, PaginatedResponse } from "../types/content";
import { mockBlogs } from "../data/mockData";

export function useBlogs(filters: BlogFilters = {}) {
  const [data, setData] = useState<PaginatedResponse<Blog> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        let filteredBlogs = [...mockBlogs];

        // Apply filters
        if (filters.search) {
          const searchTerm = filters.search.toLowerCase();
          filteredBlogs = filteredBlogs.filter(
            (blog) =>
              blog.title.toLowerCase().includes(searchTerm) ||
              blog.excerpt?.toLowerCase().includes(searchTerm) ||
              blog.content.toLowerCase().includes(searchTerm)
          );
        }

        if (filters.category) {
          filteredBlogs = filteredBlogs.filter((blog) =>
            blog.meta?.categories?.includes(filters.category!)
          );
        }

        if (filters.author) {
          filteredBlogs = filteredBlogs.filter(
            (blog) => blog.author_id === filters.author
          );
        }

        if (filters.from) {
          filteredBlogs = filteredBlogs.filter(
            (blog) => new Date(blog.created_at) >= new Date(filters.from!)
          );
        }

        if (filters.to) {
          filteredBlogs = filteredBlogs.filter(
            (blog) => new Date(blog.created_at) <= new Date(filters.to!)
          );
        }

        // Pagination
        const page = filters.page || 1;
        const perPage = filters.per_page || 12;
        const startIndex = (page - 1) * perPage;
        const endIndex = startIndex + perPage;
        const paginatedBlogs = filteredBlogs.slice(startIndex, endIndex);

        const total = filteredBlogs.length;
        const lastPage = Math.ceil(total / perPage);

        setData({
          data: paginatedBlogs,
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
        setError(err instanceof Error ? err.message : "Failed to fetch blogs");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, [filters]);

  return { data, isLoading, error };
}

export function useBlog(slug: string) {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300));

        const foundBlog = mockBlogs.find((b) => b.slug === slug);

        if (!foundBlog) {
          setError("Blog not found");
          return;
        }

        setBlog(foundBlog);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch blog");
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  return { blog, isLoading, error };
}

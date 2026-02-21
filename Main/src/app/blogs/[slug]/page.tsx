"use client";

import { useBlog } from "@/lib/hooks/useBlogs";
import { useBlogs } from "@/lib/hooks/useBlogs";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, User, Share2, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

interface BlogPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPage({ params }: BlogPageProps) {
  const { blog, isLoading, error } = useBlog(params.slug);
  const { data: relatedBlogs } = useBlogs({
    category: blog?.meta?.categories?.[0],
    per_page: 3,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-300 rounded w-1/4"></div>
            <div className="h-96 bg-gray-300 rounded"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4 mb-6">
            <Link href="/blogs">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blogs
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {blog.meta?.categories?.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </div>

            <h1 className="text-4xl font-bold text-gray-900 leading-tight">
              {blog.title}
            </h1>

            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>By {blog.author?.name || "Unknown"}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(blog.published_at || blog.created_at)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4" />
                <span>
                  {Math.ceil(blog.content.split(" ").length / 200)} min read
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <Card>
              <CardContent className="p-0">
                {blog.featured_image && (
                  <div className="relative h-96 w-full">
                    <Image
                      src={blog.featured_image}
                      alt={blog.title}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                )}

                <div className="p-8">
                  <div className="prose prose-lg max-w-none">
                    <div
                      className="whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{
                        __html: blog.content.replace(/\n/g, "<br />"),
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Share Section */}
            <Card className="mt-8">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Enjoyed this article?
                    </h3>
                    <p className="text-gray-600">
                      Share it with your friends and help them discover amazing
                      destinations!
                    </p>
                  </div>
                  <Button className="flex items-center space-x-2">
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-8 space-y-6">
              {/* Author Info */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    About the Author
                  </h3>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                      {blog.author?.name?.charAt(0) || "U"}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {blog.author?.name || "Unknown Author"}
                      </h4>
                      <p className="text-sm text-gray-600">Travel Expert</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Related Articles */}
              {relatedBlogs && relatedBlogs.data.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Related Articles
                    </h3>
                    <div className="space-y-4">
                      {relatedBlogs.data
                        .filter((relatedBlog) => relatedBlog.id !== blog.id)
                        .slice(0, 3)
                        .map((relatedBlog) => (
                          <div
                            key={relatedBlog.id}
                            className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0"
                          >
                            <Link
                              href={`/blogs/${relatedBlog.slug}`}
                              className="block hover:opacity-80 transition-opacity"
                            >
                              <h4 className="font-medium text-gray-900 line-clamp-2 mb-2">
                                {relatedBlog.title}
                              </h4>
                              <p className="text-sm text-gray-600 line-clamp-2">
                                {relatedBlog.excerpt}
                              </p>
                            </Link>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

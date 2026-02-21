import Link from "next/link";
import Image from "next/image";
import { Blog } from "@/lib/types/content";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-xl border border-border group">
      <div className="relative aspect-video w-full">
        {blog.featured_image ? (
          <Image
            src={blog.featured_image}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-linear-to-br from-fuchsia-600 via-purple-600 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">No Image</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />

        <div className="absolute top-3 left-3 right-3 flex items-center gap-2">
          {blog.meta?.categories?.slice(0, 2).map((category) => (
            <Badge key={category} className="bg-white/90 text-black shadow-sm">
              {category}
            </Badge>
          ))}
        </div>

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className="text-2xl md:text-xl font-semibold line-clamp-2">
            {blog.title}
          </h3>
        </div>
      </div>

      <CardContent className="px-4 py-2">
        <p className="text-muted-foreground text-base md:text-base line-clamp-3">
          {blog.excerpt}
        </p>
      </CardContent>

      <CardFooter className="px-4 pt-0 pb-3">
        <div className="flex items-center justify-between w-full text-sm md:text-[0.95rem] text-muted-foreground">
          <div className="flex items-center space-x-2">
            <span>By {blog.author?.name || "Unknown"}</span>
            <span>•</span>
            <span>
              {new Date(
                blog.published_at || blog.created_at
              ).toLocaleDateString()}
            </span>
          </div>

          <Link
            href={`/blogs/${blog.slug}`}
            className="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Read More →
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

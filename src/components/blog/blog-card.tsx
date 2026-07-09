import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[var(--shadow-elegant)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant-lg)]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Badge variant="neutral" className="w-fit">
          {post.category}
        </Badge>
        <h3 className="font-display group-hover:text-primary-700 mt-3 text-lg leading-snug font-semibold text-neutral-900">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-4 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTimeMinutes} menit baca
          </span>
        </div>
      </div>
    </Link>
  );
}

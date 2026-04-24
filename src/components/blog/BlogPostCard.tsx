import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { BlogPostMeta } from "@/lib/blog";

type Props = {
  post: BlogPostMeta;
};

export function BlogPostCard({ post }: Props) {
  const date = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${post.slug}`} className="block group">
      <Card variant="interactive" className="h-full">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {post.categoryLabel}
          </p>
          {post.source === "community" && (
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              Community
            </span>
          )}
        </div>
        <h2 className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
          {post.title}
        </h2>
        <p className="font-sans text-sm text-muted mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-muted">
          <span>{date}</span>
          {post.author && <span>{post.author}</span>}
        </div>
      </Card>
    </Link>
  );
}

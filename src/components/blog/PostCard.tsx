import Link from "next/link";
import { UnsplashImage } from "@/components/ui/UnsplashImage";
import type { BlogPost } from "@/data/blog";

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded border border-border bg-white transition-colors hover:border-primary"
    >
      <div className="relative h-48 overflow-hidden border-b border-border">
        <UnsplashImage
          photo={post.image}
          alt={post.title}
          fill
          sourceWidth={800}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent-dark">{post.category}</p>
        <h3 className="mb-2 font-heading text-lg font-bold leading-snug text-primary">{post.title}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
        <p className="text-xs text-secondary">
          {formatDate(post.date)} · {post.readingTime} de leitura
        </p>
      </div>
    </Link>
  );
}

"use client";

import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { PostCard } from "@/components/blog/PostCard";
import { cn } from "@/lib/cn";
import { BLOG_CATEGORIES, type BlogPost } from "@/data/blog";

export function BlogFilterGrid({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<string>("Todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = category === "Todos" || post.category === category;
      const matchesQuery =
        query.trim().length === 0 ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [posts, category, query]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6">
        <div className="relative max-w-md">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-secondary" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por título ou tema"
            className="w-full rounded border border-border bg-white py-3 pl-11 pr-4 text-sm text-ink outline-none focus:border-primary"
            aria-label="Buscar artigos"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["Todos", ...BLOG_CATEGORIES].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-sm border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors",
                category === item
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-ink-muted hover:border-primary hover:text-primary"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-muted">
          Nenhum artigo encontrado. Tente outro termo ou categoria.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

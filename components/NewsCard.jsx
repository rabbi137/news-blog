"use client";

import Link from "next/link";
import Button from "./Button";

export default function NewsCard({ article, isWishlisted, isRead, onToggleWishlist, onToggleRead }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-950/80 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:shadow-slate-800/40">
      <div className="relative h-56 overflow-hidden bg-slate-900">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-sky-500/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white">
          {article.category}
        </span>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.24em] text-slate-400">
          <span>{article.date}</span>
          <span className={isRead(article.id) ? "text-emerald-300" : "text-slate-500"}>
            {isRead(article.id) ? "Read" : "Unread"}
          </span>
        </div>
        <div className="space-y-3">
          <Link href={`/news/${article.slug}`} className="block">
            <h3 className="text-xl font-semibold text-slate-100 transition hover:text-sky-300">
              {article.title}
            </h3>
          </Link>
          <p className="max-h-16 overflow-hidden text-slate-400">{article.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-3">
          <Button variant="secondary" onClick={() => onToggleRead(article.id)}>
            {isRead(article.id) ? "Mark Unread" : "Mark as Read"}
          </Button>
          <Button variant={isWishlisted(article.id) ? "secondary" : "primary"} onClick={() => onToggleWishlist(article.id)}>
            {isWishlisted(article.id) ? "Saved" : "Save"}
          </Button>
          <Link href={`/news/${article.slug}`} className="ml-auto text-sm font-semibold text-sky-300 hover:text-sky-200">
            View details →
          </Link>
        </div>
      </div>
    </article>
  );
}

"use client";

import NewsCard from "./NewsCard";

export default function NewsList({ items, wishlist, readItems, onToggleWishlist, onToggleRead }) {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700/90 bg-slate-950/70 p-10 text-center text-slate-400">
        No stories found yet. Add some from the News page.
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((article) => (
        <NewsCard
          key={article.id}
          article={article}
          isWishlisted={(id) => wishlist.includes(id)}
          isRead={(id) => readItems.includes(id)}
          onToggleWishlist={onToggleWishlist}
          onToggleRead={onToggleRead}
        />
      ))}
    </div>
  );
}

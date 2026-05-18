"use client";

import Navbar from "../../components/Navbar";
import NewsList from "../../components/NewsList";
import { newsData } from "../../lib/data";
import useWishlist from "../../hooks/useWishlist";
import useReadStatus from "../../hooks/useReadStatus";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { readItems, toggleReadStatus, isRead } = useReadStatus();
  const savedStories = newsData.filter((article) => wishlist.includes(article.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-6 py-10 sm:px-8">
        <section className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400/80">Saved Stories</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Your wishlist is ready.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-400">
            These are the stories you saved to revisit later. Mark them as read once you finish each article.
          </p>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 px-6 py-5 shadow-lg shadow-black/20">
            <p className="text-sm text-slate-400">Saved stories: {wishlist.length}</p>
          </div>

          <NewsList
            items={savedStories}
            wishlist={wishlist}
            readItems={readItems}
            onToggleWishlist={toggleWishlist}
            onToggleRead={toggleReadStatus}
          />
        </section>
      </main>
    </div>
  );
}

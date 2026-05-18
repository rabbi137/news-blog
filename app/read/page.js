"use client";

import Navbar from "../../components/Navbar";
import NewsList from "../../components/NewsList";
import { newsData } from "../../lib/data";
import useWishlist from "../../hooks/useWishlist";
import useReadStatus from "../../hooks/useReadStatus";

export default function ReadPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { readItems, toggleReadStatus } = useReadStatus();
  const readStories = newsData.filter((article) => readItems.includes(article.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-6 py-10 sm:px-8">
        <section className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400/80">Reading History</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Stories you’ve marked as read.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-400">
            Keep track of all the headlines you’ve finished. Remove the read status any time to revisit a story.
          </p>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 px-6 py-5 shadow-lg shadow-black/20">
            <p className="text-sm text-slate-400">Read stories: {readItems.length}</p>
          </div>

          <NewsList
            items={readStories}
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

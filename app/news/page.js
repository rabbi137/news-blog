"use client";

import Navbar from "../../components/Navbar";
import NewsList from "../../components/NewsList";
import { newsData } from "../../lib/data";
import useWishlist from "../../hooks/useWishlist";
import useReadStatus from "../../hooks/useReadStatus";

export default function NewsPage() {
  const { wishlist, toggleWishlist, isWishlisted } = useWishlist();
  const { readItems, toggleReadStatus, isRead } = useReadStatus();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-6 py-10 sm:px-8">
        <section className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400/80">Newsroom</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Browse the latest headlines and discover stories that matter.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-400">
            All of the latest reports, analysis, and featured stories are available here. Save the ones you love or mark them as read for quick access later.
          </p>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-800/90 bg-slate-900/80 px-6 py-5 shadow-lg shadow-black/20">
            <div>
              <h2 className="text-xl font-semibold text-white">All headlines</h2>
              <p className="text-sm text-slate-400">A full list of every story in the newsroom.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <span>Saved: {wishlist.length}</span>
              <span>Read: {readItems.length}</span>
            </div>
          </div>

          <NewsList
            items={newsData}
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

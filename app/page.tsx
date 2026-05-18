import Navbar from "../components/Navbar";
import Link from "next/link";
import { newsData } from "../lib/data";

const featured = newsData.slice(0, 3);

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-16">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400/90">NextNews Reader Hub</p>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Modern news reading, saved stories, and read history in one hub.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Explore headlines from business, tech, finance, lifestyle, and education. Save the stories you love and mark articles as read for fast access later.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/news" className="inline-flex items-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
                Browse News
              </Link>
              <Link href="/wishlist" className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500">
                Saved Stories
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-2xl shadow-black/30">
            <div className="mb-6 flex items-center justify-between text-sm uppercase tracking-[0.3em] text-slate-500">
              <span>Featured stories</span>
              <span>{featured.length} articles</span>
            </div>
            <div className="space-y-4">
              {featured.map((article) => (
                <article key={article.id} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5 transition hover:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.3em] text-sky-400/90">{article.category}</p>
                  <h2 className="mt-3 text-xl font-semibold text-white">{article.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{article.summary}</p>
                  <Link href={`/news/${article.slug}`} className="mt-4 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200">
                    Read story →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

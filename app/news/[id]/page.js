import Link from "next/link";
import { notFound } from "next/navigation";
import { newsData } from "../../../lib/data";
import Navbar from "../../../components/Navbar";

export default function NewsDetailPage({ params }) {
  const article = newsData.find((item) => item.slug === params.id);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-5xl space-y-8 px-6 py-10 sm:px-8">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400/80">News detail</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {article.title}
          </h1>
          <p className="text-slate-400">{article.date} · {article.category}</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/80 shadow-xl shadow-black/20">
          <img src={article.image} alt={article.title} className="h-80 w-full object-cover" />
          <div className="space-y-6 p-8">
            {article.content.map((paragraph, index) => (
              <p key={index} className="text-base leading-8 text-slate-300">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/news" className="text-sm font-semibold text-sky-300 hover:text-sky-200">
            ← Back to News
          </Link>
          <div className="flex flex-wrap gap-3 text-sm text-slate-400">
            <span>Story ID: {article.id}</span>
            <span>Category: {article.category}</span>
          </div>
        </div>
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, UploadCloud } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { initialSummaries } from '../data/studyData';

export const Summaries: React.FC = () => {
  const [selectedId, setSelectedId] = useState(initialSummaries[0].id);
  const activeSummary =
    initialSummaries.find((item) => item.id === selectedId) ?? initialSummaries[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Summaries"
        description="Structured layout for reviewing condensed chapter outlines, core takeaways, and key definitions."
        note="Sample outlines displayed · Live AI summarization engine will be integrated in a later capstone task."
        action={
          <Link
            to="/materials"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white whitespace-nowrap"
          >
            <UploadCloud className="h-4 w-4" />
            <span>Manage Source Files</span>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left column: Summary index */}
        <aside className="lg:col-span-4 glass-surface rounded-xl p-4 space-y-2" aria-label="Sample summaries">
          <p className="px-2 pb-1 text-xs font-medium text-slate-400">
            Saved Sample Outlines ({initialSummaries.length})
          </p>
          {initialSummaries.map((item) => {
            const active = item.id === activeSummary.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-cyan-400/35 bg-cyan-500/12 text-white'
                    : 'border-transparent bg-slate-900/35 text-slate-300 hover:bg-slate-800/55 hover:text-white'
                }`}
              >
                <p className="text-sm font-semibold leading-snug">{item.title}</p>
                <p className="mt-1.5 text-xs text-slate-400">
                  {item.subject} · {item.readTime}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Right column: Summary reader */}
        <article className="lg:col-span-8 glass-surface rounded-xl p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-slate-800/70">
            <p className="text-xs font-medium text-cyan-300">
              {activeSummary.subject} · {activeSummary.readTime} · Updated {activeSummary.updatedAt}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white leading-tight">
              {activeSummary.title}
            </h2>
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
              <FileText className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Source: {activeSummary.sourceDoc}</span>
            </p>
          </div>

          <section>
            <h3 className="font-display text-sm font-semibold text-slate-200">Overview</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeSummary.excerpt}</p>
          </section>

          <section>
            <h3 className="font-display text-sm font-semibold text-slate-200">Key Takeaways</h3>
            <ol className="mt-3 space-y-3">
              {activeSummary.keyPoints.map((point, index) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-cyan-400 tabular-nums">
                    0{index + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="pt-4 border-t border-slate-800/70">
            <h3 className="font-display text-sm font-semibold text-slate-200">Key Concepts</h3>
            <p className="mt-2 text-sm text-slate-400">
              {activeSummary.concepts.join('  ·  ')}
            </p>
          </section>

          <div className="rounded-lg border border-slate-800 bg-[#081226]/70 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
              <p className="text-xs text-slate-400 leading-relaxed">
                This screen previews the summary reading interface using sample course notes. Automated summary generation will be added in a subsequent milestone.
              </p>
            </div>
            <Link
              to="/flashcards"
              className="shrink-0 text-xs font-semibold text-cyan-300 hover:text-cyan-200 whitespace-nowrap"
            >
              Open Flashcards →
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
};

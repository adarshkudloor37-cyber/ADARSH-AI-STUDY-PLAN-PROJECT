import React, { useState } from 'react';
import { BookOpen, FileText, UploadCloud } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GlassLink } from '../components/GlassButton';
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
          <GlassLink to="/materials" variant="secondary" size="sm">
            <UploadCloud className="h-4 w-4" />
            <span>Manage Source Files</span>
          </GlassLink>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <aside className="lg:col-span-4 surface-card rounded-2xl p-4 space-y-2" aria-label="Sample summaries">
          <p className="px-2 pb-1 text-xs font-medium text-slate-500">
            Saved Sample Outlines ({initialSummaries.length})
          </p>
          {initialSummaries.map((item) => {
            const active = item.id === activeSummary.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`glass-btn w-full rounded-xl p-3.5 text-left ${
                  active ? 'glass-btn-primary' : 'glass-btn-ghost'
                }`}
              >
                <p className={`text-sm font-semibold leading-snug ${active ? 'text-white' : 'text-[#0F172A]'}`}>
                  {item.title}
                </p>
                <p className={`mt-1.5 text-xs ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                  {item.subject} · {item.readTime}
                </p>
              </button>
            );
          })}
        </aside>

        <article className="lg:col-span-8 surface-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-slate-100">
            <p className="text-xs font-semibold text-blue-600">
              {activeSummary.subject} · {activeSummary.readTime} · Updated {activeSummary.updatedAt}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] leading-tight">
              {activeSummary.title}
            </h2>
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>Source: {activeSummary.sourceDoc}</span>
            </p>
          </div>

          <section>
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">Overview</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeSummary.excerpt}</p>
          </section>

          <section>
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">Key Takeaways</h3>
            <ol className="mt-3 space-y-3">
              {activeSummary.keyPoints.map((point, index) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-blue-600 tabular-nums">
                    0{index + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="pt-4 border-t border-slate-100">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">Key Concepts</h3>
            <p className="mt-2 text-sm text-slate-500">
              {activeSummary.concepts.join('  ·  ')}
            </p>
          </section>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
              <p className="text-xs text-slate-600 leading-relaxed">
                This screen previews the summary reading interface using sample course notes. Automated summary generation will be added in a subsequent milestone.
              </p>
            </div>
            <GlassLink to="/flashcards" variant="secondary" size="xs" className="shrink-0">
              <span>Open Flashcards →</span>
            </GlassLink>
          </div>
        </article>
      </div>
    </div>
  );
};

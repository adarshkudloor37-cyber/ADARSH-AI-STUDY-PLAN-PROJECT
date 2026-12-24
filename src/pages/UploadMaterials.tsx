import React, { useRef, useState } from 'react';
import { FileText, Search, Trash2, UploadCloud } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { StudyMaterial } from '../data/studyData';

const SUBJECTS = [
  'All Subjects',
  'Operating Systems',
  'Database Systems',
  'Computer Networks',
  'Machine Learning',
  'Algorithms',
];

export const UploadMaterials: React.FC = () => {
  const { materials, addMaterial, removeMaterial, clearMaterials, showToast, settings } = useApp();
  const rowPad = settings.compactTables ? 'py-2' : 'py-3.5';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [subjectFilter, setSubjectFilter] = useState('All Subjects');
  const [query, setQuery] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Operating Systems');
  const [fileType, setFileType] = useState<StudyMaterial['fileType']>('PDF');
  const [formError, setFormError] = useState('');

  const filtered = materials.filter((item) => {
    const matchesSubject = subjectFilter === 'All Subjects' || item.subject === subjectFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || item.title.toLowerCase().includes(q) || item.subject.toLowerCase().includes(q);
    return matchesSubject && matchesQuery;
  });

  const handleSimulatedFilePick = (file: File) => {
    setIsUploading(true);
    const ext = file.name.split('.').pop()?.toUpperCase();
    const mappedType: StudyMaterial['fileType'] =
      ext === 'PPTX' || ext === 'PPT'
        ? 'PPTX'
        : ext === 'DOCX' || ext === 'DOC'
          ? 'DOCX'
          : ext === 'TXT' || ext === 'MD'
            ? 'Notes'
            : 'PDF';
    const mb = file.size / (1024 * 1024);
    const sizeLabel = mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(12, Math.round(file.size / 1024))} KB`;

    window.setTimeout(() => {
      addMaterial({
        title: file.name.replace(/\.[^/.]+$/, ''),
        subject,
        fileType: mappedType,
        sizeLabel,
        pages: Math.max(4, Math.min(90, Math.round(mb * 8) || 12)),
      });
      setIsUploading(false);
    }, 550);
  };

  const handleAddEntry = (event: React.FormEvent) => {
    event.preventDefault();
    if (title.trim().length < 3) {
      setFormError('Enter a descriptive document title (at least 3 characters).');
      return;
    }
    setFormError('');
    setIsUploading(true);
    window.setTimeout(() => {
      addMaterial({
        title: title.trim(),
        subject,
        fileType,
        sizeLabel: fileType === 'Notes' ? '420 KB' : '2.4 MB',
        pages: fileType === 'Notes' ? 8 : 24,
      });
      setTitle('');
      setIsUploading(false);
    }, 450);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Study Materials"
        description="Upload lecture PDFs, slide decks, and personal notes to organize your semester library."
        note="Preview library · Automated document parsing and AI processing will connect in a later capstone phase."
        action={
          materials.length > 0 ? (
            <button
              type="button"
              onClick={clearMaterials}
              className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/50 hover:text-rose-200 whitespace-nowrap"
            >
              Clear list
            </button>
          ) : null
        }
      />

      {/* Upload Workspace Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const dropped = e.dataTransfer.files?.[0];
            if (dropped) {
              handleSimulatedFilePick(dropped);
            } else {
              showToast('Drop a supported PDF, DOCX, PPTX, or TXT file.');
            }
          }}
          className={`lg:col-span-7 glass-surface flex flex-col items-center justify-center rounded-xl border-dashed p-8 text-center transition-colors ${
            isDragging ? 'border-cyan-400 bg-cyan-500/10' : 'border-slate-700'
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/12 text-cyan-400">
            <UploadCloud className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-lg font-semibold text-white">
            {isUploading ? 'Adding document to preview library…' : 'Drag and drop lecture files'}
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-400">
            Supports PDF, PPTX, DOCX, and Markdown notes. Files stay in local browser preview for Task 4.1.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.md"
            className="sr-only"
            onChange={(e) => {
              const picked = e.target.files?.[0];
              if (picked) handleSimulatedFilePick(picked);
              e.target.value = '';
            }}
          />

          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-[#060D1F] transition-all hover:from-cyan-400 hover:to-blue-500 disabled:opacity-60"
          >
            <span>Browse Files</span>
          </button>
        </div>

        {/* Manual Note / Material Entry Form */}
        <form onSubmit={handleAddEntry} className="lg:col-span-5 glass-surface rounded-xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-white">Quick Add Study Note</h2>

          <div>
            <label htmlFor="mat-title" className="block text-xs font-medium text-slate-300">
              Document title
            </label>
            <input
              id="mat-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Virtual Memory & Paging Notes"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="mat-subject" className="block text-xs font-medium text-slate-300">
                Course
              </label>
              <select
                id="mat-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                {SUBJECTS.filter((s) => s !== 'All Subjects').map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="mat-type" className="block text-xs font-medium text-slate-300">
                Format
              </label>
              <select
                id="mat-type"
                value={fileType}
                onChange={(e) => setFileType(e.target.value as StudyMaterial['fileType'])}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="PDF">PDF</option>
                <option value="PPTX">PPTX</option>
                <option value="DOCX">DOCX</option>
                <option value="Notes">Notes</option>
              </select>
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-rose-300">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isUploading}
            className="w-full rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25 disabled:opacity-60"
          >
            Add to Library
          </button>
        </form>
      </div>

      {/* Filters & Materials Table */}
      <section className="glass-surface rounded-xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-4 border-b border-slate-800/70">
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search materials…"
              aria-label="Search study materials"
              className="w-full rounded-lg border border-slate-700 bg-[#081226] py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by subject">
            {SUBJECTS.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubjectFilter(sub)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  subjectFilter === sub
                    ? 'bg-cyan-500/20 text-cyan-200'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {isUploading && (
          <div className="py-4 border-b border-slate-800/50 animate-pulse">
            <div className="h-4 w-2/5 rounded bg-slate-800" />
            <div className="mt-2 h-3 w-1/4 rounded bg-slate-800/70" />
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="py-14 text-center">
            <FileText className="mx-auto h-9 w-9 text-slate-600" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-semibold text-slate-200">
              No study materials found
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {materials.length === 0
                ? 'Upload a lecture file or add your first study note above to populate your library.'
                : 'Try clearing your search query or switching to All Subjects.'}
            </p>
            {(query || subjectFilter !== 'All Subjects') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSubjectFilter('All Subjects');
                }}
                className="mt-4 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-cyan-300 hover:border-cyan-400/40"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800/60 text-xs font-medium text-slate-400">
                  <th className="py-3 pr-4">Document</th>
                  <th className="py-3 px-4">Course</th>
                  <th className="py-3 px-4">Format</th>
                  <th className="py-3 px-4 text-right">Pages</th>
                  <th className="py-3 px-4">Uploaded</th>
                  <th className="py-3 pl-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filtered.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-800/30">
                    <td className={`${rowPad} pr-4`}>
                      <p className="font-medium text-slate-100">{item.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.sizeLabel} · {item.status}
                      </p>
                    </td>
                    <td className={`${rowPad} px-4 text-slate-300`}>{item.subject}</td>
                    <td className={`${rowPad} px-4 font-mono text-xs text-cyan-300`}>{item.fileType}</td>
                    <td className={`${rowPad} px-4 text-right font-mono tabular-nums text-slate-300`}>
                      {item.pages}
                    </td>
                    <td className={`${rowPad} px-4 text-xs text-slate-400 whitespace-nowrap`}>
                      {item.uploadedAt}
                    </td>
                    <td className={`${rowPad} pl-4 text-right`}>
                      <button
                        type="button"
                        onClick={() => removeMaterial(item.id)}
                        aria-label={`Delete "${item.title}"`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

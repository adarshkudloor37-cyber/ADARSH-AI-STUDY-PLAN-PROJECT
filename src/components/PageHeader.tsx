import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  note?: string;
  action?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, note, action }) => {
  return (
    <div className="flex flex-col gap-4 pb-6 border-b border-slate-200/80 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
          {title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">{description}</p>
        {note && <p className="mt-2 text-xs font-medium text-blue-600">{note}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

import React from 'react';
import { LucideIcon, TrendingDown, TrendingUp } from 'lucide-react';

interface DashboardCardProps {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    text: string;
  };
  accent?: 'cyan' | 'blue' | 'emerald' | 'amber';
}

const ACCENT_ICON: Record<NonNullable<DashboardCardProps['accent']>, string> = {
  cyan: 'text-cyan-600 bg-cyan-50 border-cyan-100',
  blue: 'text-blue-600 bg-blue-50 border-blue-100',
  emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100',
  amber: 'text-amber-600 bg-amber-50 border-amber-100',
};

export const DashboardCard: React.FC<DashboardCardProps> = ({
  label,
  value,
  detail,
  icon: Icon,
  trend,
  accent = 'blue',
}) => {
  return (
    <div className="surface-card surface-card-hover rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${ACCENT_ICON[accent]}`}>
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </div>
      </div>

      <p className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F172A] tabular-nums">
        {value}
      </p>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        {trend && (
          <span
            className={`inline-flex items-center gap-1 font-medium tabular-nums ${
              trend.direction === 'up'
                ? 'text-emerald-600'
                : trend.direction === 'down'
                  ? 'text-amber-600'
                  : 'text-slate-500'
            }`}
          >
            {trend.direction === 'up' && <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />}
            {trend.direction === 'down' && <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />}
            {trend.text}
          </span>
        )}
        {trend && (
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
        )}
        <span className="text-slate-500">{detail}</span>
      </div>
    </div>
  );
};

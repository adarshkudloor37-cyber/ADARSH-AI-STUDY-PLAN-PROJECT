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
  cyan: 'text-cyan-400 bg-cyan-500/12 border-cyan-400/20',
  blue: 'text-blue-400 bg-blue-500/12 border-blue-400/20',
  emerald: 'text-emerald-400 bg-emerald-500/12 border-emerald-400/20',
  amber: 'text-amber-400 bg-amber-500/12 border-amber-400/20',
};

export const DashboardCard: React.FC<DashboardCardProps> = ({
  label,
  value,
  detail,
  icon: Icon,
  trend,
  accent = 'cyan',
}) => {
  return (
    <div className="glass-surface rounded-xl p-5 transition-colors duration-150 hover:border-cyan-400/30">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${ACCENT_ICON[accent]}`}>
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </div>
      </div>

      <p className="mt-4 font-display text-3xl font-bold tracking-tight text-white tabular-nums">
        {value}
      </p>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        {trend && (
          <span
            className={`inline-flex items-center gap-1 font-medium tabular-nums ${
              trend.direction === 'up'
                ? 'text-emerald-400'
                : trend.direction === 'down'
                  ? 'text-amber-400'
                  : 'text-slate-400'
            }`}
          >
            {trend.direction === 'up' && <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />}
            {trend.direction === 'down' && <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />}
            {trend.text}
          </span>
        )}
        {trend && (
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
        )}
        <span className="text-slate-400">{detail}</span>
      </div>
    </div>
  );
};

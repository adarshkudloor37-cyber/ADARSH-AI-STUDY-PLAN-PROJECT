import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { WeeklyStudyPoint } from '../data/studyData';

interface ProgressChartProps {
  data: WeeklyStudyPoint[];
  defaultMode?: 'hours' | 'scores';
}

export const ProgressChart: React.FC<ProgressChartProps> = ({
  data,
  defaultMode = 'hours',
}) => {
  const [mode, setMode] = useState<'hours' | 'scores'>(defaultMode);

  return (
    <section className="glass-surface rounded-xl p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Weekly Study Rhythm</h2>
          <p className="mt-0.5 text-sm text-slate-400">
            {mode === 'hours'
              ? 'Logged hours compared against your daily study target.'
              : 'Average practice quiz scores across the past seven days.'}
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart metric view"
          className="inline-flex shrink-0 items-center rounded-lg border border-slate-800 bg-[#071124] p-1"
        >
          <button
            type="button"
            onClick={() => setMode('hours')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'hours'
                ? 'bg-cyan-500/20 text-cyan-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Study Hours
          </button>
          <button
            type="button"
            onClick={() => setMode('scores')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'scores'
                ? 'bg-blue-500/25 text-blue-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Quiz Scores
          </button>
        </div>
      </div>

      {mode === 'hours' && (
        <div className="mt-4 flex items-center gap-5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#1E325C]" aria-hidden="true" />
            Daily target
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-b from-cyan-400 to-blue-600" aria-hidden="true" />
            Logged hours
          </span>
        </div>
      )}

      <div className="mt-4 h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'hours' ? (
            <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="studyHoursGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0.55} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 12 }}
                unit="h"
              />
              <Tooltip
                cursor={{ fill: 'rgba(34,211,238,0.06)' }}
                contentStyle={{
                  backgroundColor: '#0A1630',
                  borderColor: 'rgba(34,211,238,0.28)',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#F1F5F9',
                }}
              />
              <Bar dataKey="target" name="Daily target (h)" fill="#1E325C" radius={[6, 6, 0, 0]} maxBarSize={24} />
              <Bar dataKey="hours" name="Logged hours (h)" fill="url(#studyHoursGrad)" radius={[6, 6, 0, 0]} maxBarSize={24} />
            </BarChart>
          ) : (
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="quizAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.38} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
              />
              <YAxis
                domain={[60, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 12 }}
                unit="%"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0A1630',
                  borderColor: 'rgba(59,130,246,0.35)',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#F1F5F9',
                }}
              />
              <Area
                type="monotone"
                dataKey="quizScore"
                name="Quiz score (%)"
                stroke="#22D3EE"
                strokeWidth={2.5}
                fill="url(#quizAreaGrad)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </section>
  );
};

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
import { GlassButton } from './GlassButton';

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
    <section className="surface-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">Weekly Study Rhythm</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {mode === 'hours'
              ? 'Logged hours compared against your daily study target.'
              : 'Average practice quiz scores across the past seven days.'}
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart metric view"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/90 p-1.5"
        >
          <GlassButton
            variant={mode === 'hours' ? 'primary' : 'ghost'}
            size="xs"
            onClick={() => setMode('hours')}
          >
            <span>Study Hours</span>
          </GlassButton>
          <GlassButton
            variant={mode === 'scores' ? 'primary' : 'ghost'}
            size="xs"
            onClick={() => setMode('scores')}
          >
            <span>Quiz Scores</span>
          </GlassButton>
        </div>
      </div>

      {mode === 'hours' && (
        <div className="mt-4 flex items-center gap-5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-200" aria-hidden="true" />
            Daily target
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-b from-blue-600 to-cyan-500" aria-hidden="true" />
            Logged hours
          </span>
        </div>
      )}

      <div className="mt-4 h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'hours' ? (
            <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="studyHoursLight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.75} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
                unit="h"
              />
              <Tooltip
                cursor={{ fill: 'rgba(37,99,235,0.05)' }}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  borderRadius: '10px',
                  boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
                  fontSize: '12px',
                  color: '#0F172A',
                }}
              />
              <Bar dataKey="target" name="Daily target (h)" fill="#E2E8F0" radius={[6, 6, 0, 0]} maxBarSize={24} />
              <Bar dataKey="hours" name="Logged hours (h)" fill="url(#studyHoursLight)" radius={[6, 6, 0, 0]} maxBarSize={24} />
            </BarChart>
          ) : (
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="quizAreaLight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 12 }}
              />
              <YAxis
                domain={[60, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
                unit="%"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  borderRadius: '10px',
                  boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
                  fontSize: '12px',
                  color: '#0F172A',
                }}
              />
              <Area
                type="monotone"
                dataKey="quizScore"
                name="Quiz score (%)"
                stroke="#2563EB"
                strokeWidth={2.5}
                fill="url(#quizAreaLight)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </section>
  );
};

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, Award, Clock, TrendingUp } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DashboardCard } from '../components/DashboardCard';
import { ProgressChart } from '../components/ProgressChart';
import { useApp } from '../context/AppContext';
import { subjectPerformanceData, weeklyStudyData } from '../data/studyData';
import {
  calculateAverageMastery,
  calculateCompletedQuizzes,
  calculateTotalStudyHours,
  identifyWeakSubjects,
} from '../utils/studyStats';

export const Analytics: React.FC = () => {
  const { settings } = useApp();
  const rowPad = settings.compactTables ? 'py-2' : 'py-3.5';
  const avgMastery = calculateAverageMastery(subjectPerformanceData);
  const totalHours = calculateTotalStudyHours(subjectPerformanceData);
  const totalQuizzes = calculateCompletedQuizzes(subjectPerformanceData);
  const weakSubjects = identifyWeakSubjects(subjectPerformanceData, 75);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance Analytics"
        description="Analyze subject mastery trends, study time balance, and topics needing extra revision."
        note="Charts reflect sample academic data for Task 4.1."
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          label="Average Mastery"
          value={`${avgMastery}%`}
          detail="Across 5 semester subjects"
          icon={Award}
          accent="cyan"
          trend={{ direction: 'up', text: '+4% monthly' }}
        />
        <DashboardCard
          label="Total Hours Logged"
          value={`${totalHours}h`}
          detail="This semester"
          icon={Clock}
          accent="blue"
        />
        <DashboardCard
          label="Quizzes Completed"
          value={String(totalQuizzes)}
          detail="Avg score 84%"
          icon={TrendingUp}
          accent="emerald"
        />
        <DashboardCard
          label="Weak Subjects"
          value={String(weakSubjects.length)}
          detail="Below 75% mastery"
          icon={AlertTriangle}
          accent="amber"
        />
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <ProgressChart data={weeklyStudyData} defaultMode="scores" />
        </div>

        <section className="xl:col-span-5 glass-surface rounded-xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-white">Mastery by Subject</h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Amber bars mark courses currently below your 75% target threshold.
          </p>

          <div className="mt-6 h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subjectPerformanceData}
                layout="vertical"
                margin={{ top: 0, right: 16, left: 4, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  unit="%"
                />
                <YAxis
                  type="category"
                  dataKey="code"
                  width={56}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#CBD5E1', fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(148,163,184,0.06)' }}
                  contentStyle={{
                    backgroundColor: '#0A1630',
                    borderColor: 'rgba(34,211,238,0.28)',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#F1F5F9',
                  }}
                />
                <Bar dataKey="mastery" name="Mastery (%)" radius={[0, 6, 6, 0]} barSize={20}>
                  {subjectPerformanceData.map((entry) => (
                    <Cell
                      key={entry.code}
                      fill={entry.mastery < 75 ? '#F59E0B' : '#22D3EE'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Detailed Course Breakdown Table */}
      <section className="glass-surface rounded-xl p-5 sm:p-6">
        <h2 className="font-display text-lg font-semibold text-white">Course Breakdown</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800/70 text-xs font-medium text-slate-400">
                <th className="py-3 pr-4">Subject</th>
                <th className="py-3 px-4 text-right">Mastery</th>
                <th className="py-3 px-4 text-right">Trend</th>
                <th className="py-3 px-4 text-right">Quizzes</th>
                <th className="py-3 px-4 text-right">Hours</th>
                <th className="py-3 pl-4">Topic to Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {subjectPerformanceData.map((row) => (
                <tr key={row.code} className="hover:bg-slate-800/25 transition-colors">
                  <td className={`${rowPad} pr-4`}>
                    <span className="font-medium text-slate-100">{row.subject}</span>
                    <span className="ml-2 font-mono text-xs text-slate-500">{row.code}</span>
                  </td>
                  <td className={`${rowPad} px-4 text-right font-mono tabular-nums font-semibold text-white`}>
                    {row.mastery}%
                  </td>
                  <td
                    className={`${rowPad} px-4 text-right font-mono tabular-nums text-xs font-medium ${
                      row.trend >= 0 ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {row.trend >= 0 ? `+${row.trend}%` : `${row.trend}%`}
                  </td>
                  <td className={`${rowPad} px-4 text-right font-mono tabular-nums text-slate-300`}>
                    {row.quizzesCompleted}
                  </td>
                  <td className={`${rowPad} px-4 text-right font-mono tabular-nums text-slate-300`}>
                    {row.hoursLogged}h
                  </td>
                  <td className={`${rowPad} pl-4 text-slate-400`}>{row.weakTopic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GlassButton } from '../components/GlassButton';
import { useApp } from '../context/AppContext';
import { ScheduleSession } from '../data/studyData';
import { calculateScheduleCompletion } from '../utils/studyStats';

const DAYS: ('All' | ScheduleSession['day'])[] = [
  'All',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

export const StudySchedule: React.FC = () => {
  const { schedule, toggleSessionComplete, addScheduleSession } = useApp();
  const [dayFilter, setDayFilter] = useState<'All' | ScheduleSession['day']>('All');
  const [showAdd, setShowAdd] = useState(false);

  const [day, setDay] = useState<ScheduleSession['day']>('Thu');
  const [timeRange, setTimeRange] = useState('19:00 – 20:00');
  const [subject, setSubject] = useState('Machine Learning');
  const [topic, setTopic] = useState('');
  const [sessionType, setSessionType] = useState<ScheduleSession['sessionType']>('Deep Study');
  const [priority, setPriority] = useState<ScheduleSession['priority']>('High');
  const [formError, setFormError] = useState('');

  const stats = calculateScheduleCompletion(schedule);
  const visible =
    dayFilter === 'All' ? schedule : schedule.filter((s) => s.day === dayFilter);

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    if (topic.trim().length < 3) {
      setFormError('Enter a study topic name.');
      return;
    }
    setFormError('');
    addScheduleSession({
      day,
      timeRange: timeRange.trim() || '19:00 – 20:00',
      subject,
      topic: topic.trim(),
      sessionType,
      durationHours: 1.0,
      priority,
    });
    setTopic('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Adaptive Study Schedule"
        description="Plan focused weekly study blocks across your courses and check off sessions as you complete them."
        note="Manual weekly planner preview · Automated AI schedule adaptation connects in a later milestone."
        action={
          <GlassButton variant="primary" size="sm" onClick={() => setShowAdd((prev) => !prev)}>
            <Plus className="h-4 w-4" />
            <span>{showAdd ? 'Close Form' : 'Add Study Block'}</span>
          </GlassButton>
        }
      />

      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Weekly Completion</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0F172A] tabular-nums">
              {stats.percentage}%{' '}
              <span className="text-sm font-normal text-slate-500">
                ({stats.completedCount} of {stats.totalCount} sessions · {stats.completedHours}h / {stats.plannedHours}h)
              </span>
            </p>
          </div>
          <p className="text-xs font-medium text-amber-600">
            Suggested focus: Machine Learning &amp; Computer Networks
          </p>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300"
            style={{ width: `${stats.percentage}%` }}
          />
        </div>
      </section>

      {showAdd && (
        <form onSubmit={handleAdd} className="surface-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">New Study Session</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="sch-day" className="block text-xs font-medium text-slate-700">
                Day
              </label>
              <select
                id="sch-day"
                value={day}
                onChange={(e) => setDay(e.target.value as ScheduleSession['day'])}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-blue-600 focus:outline-none"
              >
                {DAYS.filter((d) => d !== 'All').map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sch-time" className="block text-xs font-medium text-slate-700">
                Time slot
              </label>
              <input
                id="sch-time"
                type="text"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="sch-subject" className="block text-xs font-medium text-slate-700">
                Course
              </label>
              <select
                id="sch-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-blue-600 focus:outline-none"
              >
                <option>Operating Systems</option>
                <option>Database Systems</option>
                <option>Computer Networks</option>
                <option>Machine Learning</option>
                <option>Algorithms</option>
              </select>
            </div>
            <div>
              <label htmlFor="sch-type" className="block text-xs font-medium text-slate-700">
                Focus type
              </label>
              <select
                id="sch-type"
                value={sessionType}
                onChange={(e) => setSessionType(e.target.value as ScheduleSession['sessionType'])}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-blue-600 focus:outline-none"
              >
                <option>Deep Study</option>
                <option>Quiz Review</option>
                <option>Flashcards</option>
                <option>Lecture Notes</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-7">
              <label htmlFor="sch-topic" className="block text-xs font-medium text-slate-700">
                Topic
              </label>
              <input
                id="sch-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Gradient Descent convergence intuition"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] placeholder-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="sch-priority" className="block text-xs font-medium text-slate-700">
                Priority
              </label>
              <select
                id="sch-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as ScheduleSession['priority'])}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-blue-600 focus:outline-none"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <GlassButton type="submit" variant="primary" size="sm" fullWidth>
                <span>Save Block</span>
              </GlassButton>
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {formError}
            </p>
          )}
        </form>
      )}

      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-100" role="group" aria-label="Filter schedule by day">
          {DAYS.map((d) => (
            <GlassButton
              key={d}
              variant={dayFilter === d ? 'primary' : 'ghost'}
              size="xs"
              onClick={() => setDayFilter(d)}
            >
              <span>{d}</span>
            </GlassButton>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-slate-600">No sessions scheduled for {dayFilter}.</p>
            <GlassButton variant="secondary" size="xs" onClick={() => setDayFilter('All')} className="mt-3">
              <span>Show entire week</span>
            </GlassButton>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {visible.map((session) => (
              <li
                key={session.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleSessionComplete(session.id)}
                    aria-label={
                      session.completed
                        ? `Mark "${session.topic}" incomplete`
                        : `Mark "${session.topic}" completed`
                    }
                    className={`glass-btn mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                      session.completed
                        ? 'glass-btn-success'
                        : 'glass-btn-ghost text-slate-300 hover:text-blue-600'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium ${
                        session.completed ? 'line-through text-slate-400' : 'text-[#0F172A]'
                      }`}
                    >
                      {session.topic}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {session.subject} · {session.sessionType} · Priority: {session.priority}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pl-9 sm:pl-0 shrink-0 text-xs">
                  <span className="font-mono tabular-nums text-slate-700">
                    {session.day} · {session.timeRange}
                  </span>
                  <span className="font-mono tabular-nums text-slate-400">
                    {session.durationHours}h
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

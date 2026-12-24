import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  CheckSquare,
  Clock,
  FileText,
  Layers,
  Target,
  UploadCloud,
} from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { DashboardCard } from '../components/DashboardCard';
import { ProgressChart } from '../components/ProgressChart';
import { GlassLink } from '../components/GlassButton';
import { useApp } from '../context/AppContext';
import { subjectPerformanceData, weeklyStudyData } from '../data/studyData';
import {
  calculateAverageMastery,
  calculateCompletedQuizzes,
  calculateFlashcardMastery,
  calculateScheduleCompletion,
  calculateTotalStudyHours,
  identifyWeakSubjects,
} from '../utils/studyStats';

const QUICK_TOOLS = [
  {
    title: 'Upload Materials',
    description: 'Add PDFs, slides, or lecture notes',
    to: '/materials',
    icon: UploadCloud,
  },
  {
    title: 'AI Summaries',
    description: 'Review chapter outlines & concepts',
    to: '/summaries',
    icon: FileText,
  },
  {
    title: 'Flashcards',
    description: 'Practice active recall decks',
    to: '/flashcards',
    icon: Layers,
  },
  {
    title: 'Practice Quizzes',
    description: 'Check weak topics with sample sets',
    to: '/quizzes',
    icon: CheckSquare,
  },
];

export const Dashboard: React.FC = () => {
  const { profile, materials, flashcards, schedule, activities, toggleSessionComplete } = useApp();

  const totalHours = calculateTotalStudyHours(subjectPerformanceData);
  const completedQuizzes = calculateCompletedQuizzes(subjectPerformanceData);
  const avgMastery = calculateAverageMastery(subjectPerformanceData);
  const scheduleStats = calculateScheduleCompletion(schedule);
  const flashcardStats = calculateFlashcardMastery(flashcards);
  const weakSubjects = identifyWeakSubjects(subjectPerformanceData, 75);
  const upcomingSessions = schedule.filter((s) => !s.completed).slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Welcome & Profile Overview */}
      <section className="surface-card rounded-2xl p-5 sm:p-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar src={profile.avatarUrl} name={profile.name} size="lg" />
            <div>
              <p className="text-xs font-semibold text-blue-600">
                {profile.semester} · {profile.studentId}
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Welcome back, {profile.name.split(' ')[0]}
              </h1>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                {profile.program} · Weekly goal:{' '}
                <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                  {profile.weeklyGoalHours}h
                </span>
                {weakSubjects.length > 0 && (
                  <>
                    {' '}
                    · Priority focus:{' '}
                    <span className="font-medium text-amber-600">{weakSubjects[0].subject}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <GlassLink
              to="/quizzes"
              variant="primary"
              size="md"
              className="flex-1 sm:flex-none"
            >
              <span>Start Practice Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </GlassLink>
            <GlassLink
              to="/schedule"
              variant="secondary"
              size="md"
              className="flex-1 sm:flex-none"
            >
              <span>View Schedule</span>
            </GlassLink>
          </div>
        </div>
      </section>

      {/* Primary KPI Grid */}
      <section aria-label="Academic metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          label="Total Study Hours"
          value={`${totalHours}h`}
          detail={`${materials.length} materials indexed`}
          icon={Clock}
          accent="blue"
          trend={{ direction: 'up', text: '+3.4h this week' }}
        />
        <DashboardCard
          label="Completed Quizzes"
          value={String(completedQuizzes)}
          detail="Across 5 core courses"
          icon={CheckSquare}
          accent="cyan"
          trend={{ direction: 'up', text: '+2 this week' }}
        />
        <DashboardCard
          label="Learning Progress"
          value={`${avgMastery}%`}
          detail="Overall subject mastery"
          icon={Target}
          accent="emerald"
          trend={{ direction: 'up', text: '+4% vs last month' }}
        />
        <DashboardCard
          label="Flashcards Mastered"
          value={`${flashcardStats.mastered}/${flashcardStats.total}`}
          detail={`${flashcardStats.percentage}% retention deck`}
          icon={BookOpen}
          accent="amber"
          trend={{ direction: 'neutral', text: `${scheduleStats.completedCount}/${scheduleStats.totalCount} sessions done` }}
        />
      </section>

      {/* Main Analytics + Upcoming Study Schedule */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
        <div className="xl:col-span-8 space-y-6">
          <ProgressChart data={weeklyStudyData} />

          {/* Subject-wise Performance Overview */}
          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                  Subject-wise Performance
                </h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  Track mastery across your enrolled courses and identify weak areas early.
                </p>
              </div>
              <Link
                to="/analytics"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap"
              >
                Full analytics
              </Link>
            </div>

            <div className="mt-2 divide-y divide-slate-100">
              {subjectPerformanceData.map((course, idx) => {
                const isWeak = course.mastery < 75;
                return (
                  <div key={course.code} className="py-4">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A]">
                          {course.subject}{' '}
                          <span className="font-mono text-xs font-normal text-slate-400">
                            {course.code}
                          </span>
                        </p>
                        <p className="text-xs text-slate-500">
                          Weak topic: {course.weakTopic} · {course.hoursLogged}h logged · {course.quizzesCompleted} quizzes
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`text-xs font-semibold ${isWeak ? 'text-amber-600' : 'text-emerald-600'}`}>
                          {isWeak ? 'Needs review' : 'On track'}
                        </span>
                        <span className="w-11 text-right font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                          {course.mastery}%
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${course.mastery}%` }}
                        transition={{ duration: 0.7, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
                        className={`h-full rounded-full ${
                          isWeak
                            ? 'bg-gradient-to-r from-amber-500 to-orange-400'
                            : 'bg-gradient-to-r from-blue-600 to-cyan-500'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="xl:col-span-4 space-y-6">
          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-[#0F172A]">Upcoming Schedule</h2>
              </div>
              <Link
                to="/schedule"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap"
              >
                Manage
              </Link>
            </div>

            {upcomingSessions.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-600">All scheduled sessions completed.</p>
                <Link
                  to="/schedule"
                  className="mt-2 inline-block text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Add a new study block
                </Link>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100">
                {upcomingSessions.map((session) => (
                  <li key={session.id} className="flex items-start gap-3 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSessionComplete(session.id)}
                      aria-label={`Mark "${session.topic}" as completed`}
                      className="glass-btn glass-btn-ghost mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-slate-300 hover:text-blue-600"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#0F172A] leading-snug">{session.topic}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {session.day} · <span className="font-mono tabular-nums">{session.timeRange}</span> · {session.subject}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">Quick Study Tools</h2>
            <div className="mt-4 divide-y divide-slate-100">
              {QUICK_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.to}
                    to={tool.to}
                    className="group flex items-center justify-between gap-3 py-3 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A] group-hover:text-blue-700 transition-colors">
                          {tool.title}
                        </p>
                        <p className="truncate text-xs text-slate-500">{tool.description}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">Recent Activity</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {activities.slice(0, 4).map((activity) => (
                <li key={activity.id} className="py-3">
                  <Link to={activity.route} className="block group">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-medium text-[#0F172A] group-hover:text-blue-600 transition-colors">
                        {activity.action}
                      </p>
                      <span className="shrink-0 text-xs text-slate-400">{activity.timestamp}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {activity.subject} · {activity.detail}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

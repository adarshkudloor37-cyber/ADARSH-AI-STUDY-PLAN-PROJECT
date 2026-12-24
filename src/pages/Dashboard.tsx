import React from 'react';
import { Link } from 'react-router-dom';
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
      {/* Welcome & Profile Overview Row */}
      <section className="glass-surface rounded-xl p-5 sm:p-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar src={profile.avatarUrl} name={profile.name} size="lg" />
            <div>
              <p className="text-xs font-medium text-cyan-300">
                {profile.semester} · {profile.studentId}
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Welcome back, {profile.name.split(' ')[0]}
              </h1>
              <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                {profile.program} · Weekly goal: <span className="font-mono text-slate-200 tabular-nums">{profile.weeklyGoalHours}h</span>
                {weakSubjects.length > 0 && (
                  <>
                    {' '}
                    · Priority focus: <span className="text-amber-300">{weakSubjects[0].subject}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/quizzes"
              className="inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-[#060D1F] transition-all duration-150 hover:from-cyan-400 hover:to-blue-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span>Start Practice Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/schedule"
              className="inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap"
            >
              <span>View Schedule</span>
            </Link>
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
          accent="cyan"
          trend={{ direction: 'up', text: '+3.4h this week' }}
        />
        <DashboardCard
          label="Completed Quizzes"
          value={String(completedQuizzes)}
          detail="Across 5 core courses"
          icon={CheckSquare}
          accent="blue"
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
          <section className="glass-surface rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800/70">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Subject-wise Performance
                </h2>
                <p className="mt-0.5 text-sm text-slate-400">
                  Track mastery across your enrolled courses and identify weak areas early.
                </p>
              </div>
              <Link
                to="/analytics"
                className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                Full analytics
              </Link>
            </div>

            <div className="mt-2 divide-y divide-slate-800/60">
              {subjectPerformanceData.map((course) => {
                const isWeak = course.mastery < 75;
                return (
                  <div key={course.code} className="py-4">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-100">
                          {course.subject}{' '}
                          <span className="font-mono text-xs font-normal text-slate-500">
                            {course.code}
                          </span>
                        </p>
                        <p className="text-xs text-slate-400">
                          Weak topic: {course.weakTopic} · {course.hoursLogged}h logged · {course.quizzesCompleted} quizzes
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`text-xs font-medium ${isWeak ? 'text-amber-300' : 'text-emerald-400'}`}>
                          {isWeak ? 'Needs review' : 'On track'}
                        </span>
                        <span className="w-11 text-right font-mono text-sm font-semibold text-white tabular-nums">
                          {course.mastery}%
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isWeak
                            ? 'bg-gradient-to-r from-amber-500 to-orange-400'
                            : 'bg-gradient-to-r from-cyan-400 to-blue-500'
                        }`}
                        style={{ width: `${course.mastery}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right column: Upcoming Schedule, Quick Tools, Recent Activity */}
        <div className="xl:col-span-4 space-y-6">
          {/* Upcoming Study Schedule */}
          <section className="glass-surface rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/70">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-white">Upcoming Schedule</h2>
              </div>
              <Link
                to="/schedule"
                className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                Manage
              </Link>
            </div>

            {upcomingSessions.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-300">All scheduled sessions completed.</p>
                <Link
                  to="/schedule"
                  className="mt-2 inline-block text-xs font-medium text-cyan-400 hover:text-cyan-300"
                >
                  Add a new study block
                </Link>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-slate-800/60">
                {upcomingSessions.map((session) => (
                  <li key={session.id} className="flex items-start gap-3 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSessionComplete(session.id)}
                      aria-label={`Mark "${session.topic}" as completed`}
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-slate-600 text-transparent transition-colors hover:border-cyan-400 hover:text-cyan-400"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-100 leading-snug">{session.topic}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {session.day} · <span className="font-mono tabular-nums">{session.timeRange}</span> · {session.subject}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Quick Access Study Tools */}
          <section className="glass-surface rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-base font-semibold text-white">Quick Study Tools</h2>
            <div className="mt-4 divide-y divide-slate-800/60">
              {QUICK_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.to}
                    to={tool.to}
                    className="group flex items-center justify-between gap-3 py-3 transition-colors hover:text-cyan-300"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0A1630] text-cyan-400 transition-colors group-hover:border-cyan-400/35">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-100 group-hover:text-cyan-200 transition-colors">
                          {tool.title}
                        </p>
                        <p className="truncate text-xs text-slate-400">{tool.description}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-400" />
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Recent Activities */}
          <section className="glass-surface rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-base font-semibold text-white">Recent Activity</h2>
            <ul className="mt-4 divide-y divide-slate-800/60">
              {activities.slice(0, 4).map((activity) => (
                <li key={activity.id} className="py-3">
                  <Link to={activity.route} className="block group">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-medium text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {activity.action}
                      </p>
                      <span className="shrink-0 text-xs text-slate-500">{activity.timestamp}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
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

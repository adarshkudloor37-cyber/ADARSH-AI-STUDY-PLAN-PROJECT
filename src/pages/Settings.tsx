import React from 'react';
import { RotateCcw } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GlassButton } from '../components/GlassButton';
import { useApp } from '../context/AppContext';

export const Settings: React.FC = () => {
  const { settings, updateSettings, resetDemoData } = useApp();

  const toggleRow = (
    key: 'emailReminders' | 'dailyDigest' | 'spacedRepetitionAlerts' | 'compactTables',
    title: string,
    description: string,
  ) => (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-[#0F172A]">{title}</p>
        <p className="mt-0.5 text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={settings[key]}
        aria-label={title}
        onClick={() => updateSettings({ [key]: !settings[key] })}
        className={`glass-btn relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
          settings[key] ? 'glass-btn-primary' : 'glass-btn-secondary'
        }`}
      >
        <span
          className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-[0_2px_6px_rgba(15,23,42,0.25)] transition-transform ${
            settings[key] ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Customize your study session pacing, reminder preferences, and workspace behavior."
        note="Preferences are stored locally in your browser."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <section className="lg:col-span-7 surface-card rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">Notifications &amp; Reminders</h2>
          <div className="mt-2 divide-y divide-slate-100">
            {toggleRow(
              'emailReminders',
              'Study schedule reminders',
              'Receive reminders ahead of planned deep-study sessions.',
            )}
            {toggleRow(
              'spacedRepetitionAlerts',
              'Flashcard review prompts',
              'Flag decks with unmastered cards during weekly check-ins.',
            )}
            {toggleRow(
              'dailyDigest',
              'Daily summary digest',
              'Compile completed quizzes and logged hours each evening.',
            )}
            {toggleRow(
              'compactTables',
              'Compact table rows',
              'Use tighter vertical spacing across analytics and materials lists.',
            )}
          </div>
        </section>

        <div className="lg:col-span-5 space-y-6">
          <section className="surface-card rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">Study Session Defaults</h2>

            <div>
              <label htmlFor="pref-duration" className="block text-xs font-medium text-slate-700">
                Preferred focus block length
              </label>
              <select
                id="pref-duration"
                value={settings.studySessionLength}
                onChange={(e) =>
                  updateSettings({ studySessionLength: e.target.value as '25' | '45' | '60' })
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] focus:border-blue-600 focus:outline-none"
              >
                <option value="25">25 minutes (Pomodoro)</option>
                <option value="45">45 minutes (Balanced)</option>
                <option value="60">60 minutes (Deep Focus)</option>
              </select>
            </div>

            <div>
              <label htmlFor="pref-time" className="block text-xs font-medium text-slate-700">
                Evening study reminder time
              </label>
              <input
                id="pref-time"
                type="time"
                value={settings.reminderTime}
                onChange={(e) => updateSettings({ reminderTime: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] tabular-nums focus:border-blue-600 focus:outline-none"
              />
            </div>
          </section>

          <section className="surface-card rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">Sample Data</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Restore the initial StudyAI demo profile, uploaded materials list, flashcard decks, quiz scores, and weekly schedule.
            </p>
            <GlassButton variant="secondary" size="sm" onClick={resetDemoData}>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restore Sample Data</span>
            </GlassButton>
          </section>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { Avatar } from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { validateEmail } from '../utils/studyStats';

export const Profile: React.FC = () => {
  const { profile, updateProfile } = useApp();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [program, setProgram] = useState(profile.program);
  const [semester, setSemester] = useState(profile.semester);
  const [university, setUniversity] = useState(profile.university);
  const [targetGpa, setTargetGpa] = useState(profile.targetGpa);
  const [weeklyGoalHours, setWeeklyGoalHours] = useState(String(profile.weeklyGoalHours));
  const [bio, setBio] = useState(profile.bio);
  const [error, setError] = useState('');

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError('Enter your full name.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    const parsedGoal = Number(weeklyGoalHours);
    if (!Number.isFinite(parsedGoal) || parsedGoal < 1 || parsedGoal > 80) {
      setError('Weekly study goal must be between 1 and 80 hours.');
      return;
    }
    setError('');
    updateProfile({
      name: name.trim(),
      email: email.trim(),
      program: program.trim(),
      semester: semester.trim(),
      university: university.trim(),
      targetGpa: targetGpa.trim(),
      weeklyGoalHours: parsedGoal,
      bio: bio.trim(),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="Manage your academic profile, degree details, and weekly study targets."
        note="Changes are saved locally in your browser during Task 4.1."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <aside className="lg:col-span-4 glass-surface rounded-xl p-6 text-center">
          <div className="flex justify-center">
            <Avatar src={profile.avatarUrl} name={profile.name} size="lg" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-white">{profile.name}</h2>
          <p className="mt-1 text-sm text-cyan-300">{profile.semester}</p>
          <p className="mt-0.5 text-xs text-slate-400">{profile.program}</p>

          <dl className="mt-6 space-y-3 border-t border-slate-800/70 pt-5 text-left text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-400">Student ID</dt>
              <dd className="font-mono text-xs text-slate-200 tabular-nums">{profile.studentId}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-400">Target GPA</dt>
              <dd className="font-mono text-xs text-slate-200 tabular-nums">{profile.targetGpa}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-400">Weekly Goal</dt>
              <dd className="font-mono text-xs text-cyan-300 tabular-nums">{profile.weeklyGoalHours} hours</dd>
            </div>
          </dl>
        </aside>

        <form onSubmit={handleSave} className="lg:col-span-8 glass-surface rounded-xl p-6 sm:p-7 space-y-5">
          <h2 className="font-display text-lg font-semibold text-white">Academic Details</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-slate-300">
                Full name
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-slate-300">
                Email address
              </label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-university" className="block text-xs font-medium text-slate-300">
                University
              </label>
              <input
                id="prof-university"
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-program" className="block text-xs font-medium text-slate-300">
                Program / Major
              </label>
              <input
                id="prof-program"
                type="text"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-semester" className="block text-xs font-medium text-slate-300">
                Current semester
              </label>
              <input
                id="prof-semester"
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="prof-gpa" className="block text-xs font-medium text-slate-300">
                  Target GPA
                </label>
                <input
                  id="prof-gpa"
                  type="text"
                  value={targetGpa}
                  onChange={(e) => setTargetGpa(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-goal" className="block text-xs font-medium text-slate-300">
                  Weekly goal (h)
                </label>
                <input
                  id="prof-goal"
                  type="number"
                  min={1}
                  max={80}
                  value={weeklyGoalHours}
                  onChange={(e) => setWeeklyGoalHours(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] px-3 py-2.5 text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="prof-bio" className="block text-xs font-medium text-slate-300">
              Academic bio
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] p-3.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-300">
              {error}
            </p>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-[#060D1F] transition-all hover:from-cyan-400 hover:to-blue-500"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

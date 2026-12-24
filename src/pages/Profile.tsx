import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { Avatar } from '../components/Avatar';
import { GlassButton } from '../components/GlassButton';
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
        <aside className="lg:col-span-4 surface-card rounded-2xl p-6 text-center">
          <div className="flex justify-center">
            <Avatar src={profile.avatarUrl} name={profile.name} size="lg" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">{profile.name}</h2>
          <p className="mt-1 text-sm font-medium text-blue-600">{profile.semester}</p>
          <p className="mt-0.5 text-xs text-slate-500">{profile.program}</p>

          <dl className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-left text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Student ID</dt>
              <dd className="font-mono text-xs text-[#0F172A] tabular-nums">{profile.studentId}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Target GPA</dt>
              <dd className="font-mono text-xs text-[#0F172A] tabular-nums">{profile.targetGpa}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Weekly Goal</dt>
              <dd className="font-mono text-xs font-semibold text-blue-600 tabular-nums">{profile.weeklyGoalHours} hours</dd>
            </div>
          </dl>
        </aside>

        <form onSubmit={handleSave} className="lg:col-span-8 surface-card rounded-2xl p-6 sm:p-7 space-y-5">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">Academic Details</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-slate-700">
                Full name
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-slate-700">
                Email address
              </label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-university" className="block text-xs font-medium text-slate-700">
                University
              </label>
              <input
                id="prof-university"
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-program" className="block text-xs font-medium text-slate-700">
                Program / Major
              </label>
              <input
                id="prof-program"
                type="text"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-semester" className="block text-xs font-medium text-slate-700">
                Current semester
              </label>
              <input
                id="prof-semester"
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="prof-gpa" className="block text-xs font-medium text-slate-700">
                  Target GPA
                </label>
                <input
                  id="prof-gpa"
                  type="text"
                  value={targetGpa}
                  onChange={(e) => setTargetGpa(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-goal" className="block text-xs font-medium text-slate-700">
                  Weekly goal (h)
                </label>
                <input
                  id="prof-goal"
                  type="number"
                  min={1}
                  max={80}
                  value={weeklyGoalHours}
                  onChange={(e) => setWeeklyGoalHours(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] tabular-nums focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="prof-bio" className="block text-xs font-medium text-slate-700">
              Academic bio
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm text-[#0F172A] focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {error}
            </p>
          )}

          <div className="flex justify-end pt-2">
            <GlassButton type="submit" variant="primary" size="md">
              <span>Save Profile Changes</span>
            </GlassButton>
          </div>
        </form>
      </div>
    </div>
  );
};

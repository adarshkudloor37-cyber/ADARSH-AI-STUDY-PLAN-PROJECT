import React, { useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { scoreQuizAttempt } from '../utils/studyStats';

export const Quiz: React.FC = () => {
  const { quizzes, recordQuizScore } = useApp();
  const [selectedQuizId, setSelectedQuizId] = useState(quizzes[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeQuiz = quizzes.find((q) => q.id === selectedQuizId) ?? quizzes[0];
  const answeredCount = activeQuiz.questions.filter((q) => answers[q.id] !== undefined).length;
  const result = scoreQuizAttempt(answers, activeQuiz.questions);

  const handleSwitchQuiz = (quizId: string) => {
    setSelectedQuizId(quizId);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    recordQuizScore(activeQuiz.id, result.percentage);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Practice Quizzes"
        description="Test your recall across sample question sets and review answer explanations immediately."
        note="Sample question sets displayed · Adaptive AI quiz generation connects in a later capstone milestone."
      />

      {/* Quiz Set Selector */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {quizzes.map((quiz) => {
          const active = quiz.id === activeQuiz.id;
          return (
            <button
              key={quiz.id}
              type="button"
              onClick={() => handleSwitchQuiz(quiz.id)}
              className={`glass-surface rounded-xl p-5 text-left transition-colors ${
                active
                  ? 'border-cyan-400/45 bg-cyan-500/12'
                  : 'hover:border-slate-600'
              }`}
            >
              <p className="text-xs font-medium text-cyan-300">{quiz.subject}</p>
              <h2 className="mt-1 font-display text-base font-semibold text-white">{quiz.title}</h2>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {quiz.durationMinutes}m
                </span>
                <span aria-hidden="true">·</span>
                <span>{quiz.questions.length} questions</span>
                <span aria-hidden="true">·</span>
                <span>{quiz.difficulty}</span>
              </div>
              {quiz.lastScore !== undefined && (
                <p className="mt-2.5 text-xs text-slate-300 font-mono tabular-nums">
                  Last score: <span className="text-cyan-300 font-semibold">{quiz.lastScore}%</span>
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Quiz Runner */}
      <section className="glass-surface rounded-xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-col gap-3 pb-5 border-b border-slate-800/70 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-white">{activeQuiz.title}</h2>
            <p className="mt-1 text-xs text-slate-400 font-mono tabular-nums">
              Answered {answeredCount} of {activeQuiz.questions.length}
            </p>
          </div>

          {submitted && (
            <div className="text-left sm:text-right">
              <p className="font-display text-2xl font-bold text-cyan-300 tabular-nums">
                {result.percentage}%
              </p>
              <p className="text-xs text-slate-400 font-mono tabular-nums">
                {result.correct} / {result.total} correct
              </p>
            </div>
          )}
        </div>

        <div className="space-y-7">
          {activeQuiz.questions.map((question, qIndex) => {
            const selected = answers[question.id];
            const isCorrect = submitted && selected === question.correctIndex;

            return (
              <fieldset key={question.id} className="space-y-3">
                <legend className="text-sm sm:text-base font-medium text-slate-100 leading-snug">
                  <span className="mr-2 font-mono text-xs text-cyan-400 tabular-nums">
                    Q{qIndex + 1}.
                  </span>
                  {question.prompt}
                </legend>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {question.options.map((option, optIndex) => {
                    const isPicked = selected === optIndex;
                    const isRightOption = submitted && optIndex === question.correctIndex;
                    const isWrongPick = submitted && isPicked && optIndex !== question.correctIndex;

                    let styleClass =
                      'border-slate-700/80 bg-[#081226]/70 text-slate-300 hover:border-slate-500 hover:text-white';
                    if (isRightOption) {
                      styleClass = 'border-emerald-500/50 bg-emerald-500/12 text-emerald-200';
                    } else if (isWrongPick) {
                      styleClass = 'border-rose-500/50 bg-rose-500/12 text-rose-200';
                    } else if (isPicked) {
                      styleClass = 'border-cyan-400/60 bg-cyan-500/15 text-white';
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [question.id]: optIndex }))
                        }
                        className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span>{option}</span>
                        {isRightOption && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                        {isWrongPick && <XCircle className="h-4 w-4 shrink-0 text-rose-400" />}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p
                    className={`text-xs leading-relaxed ${
                      isCorrect ? 'text-emerald-300/90' : 'text-slate-300'
                    }`}
                  >
                    <span className="font-semibold">
                      {isCorrect ? 'Correct: ' : 'Explanation: '}
                    </span>
                    {question.explanation}
                  </p>
                )}
              </fieldset>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/70">
          {submitted ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-cyan-400/40"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retake Quiz</span>
            </button>
          ) : (
            <p className="text-xs text-slate-400">
              Select an answer for each question to submit this practice check.
            </p>
          )}

          {!submitted && (
            <button
              type="button"
              disabled={answeredCount < activeQuiz.questions.length}
              onClick={handleSubmit}
              className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-[#060D1F] transition-all hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Submit Answers
            </button>
          )}
        </div>
      </section>
    </div>
  );
};

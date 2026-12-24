import React, { useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GlassButton } from '../components/GlassButton';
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {quizzes.map((quiz) => {
          const active = quiz.id === activeQuiz.id;
          return (
            <button
              key={quiz.id}
              type="button"
              onClick={() => handleSwitchQuiz(quiz.id)}
              className={`glass-btn rounded-2xl p-5 text-left ${
                active ? 'glass-btn-primary' : 'glass-btn-secondary'
              }`}
            >
              <p className={`text-xs font-semibold ${active ? 'text-cyan-100' : 'text-blue-600'}`}>
                {quiz.subject}
              </p>
              <h2 className={`mt-1 font-display text-base font-semibold ${active ? 'text-white' : 'text-[#0F172A]'}`}>
                {quiz.title}
              </h2>
              <div className={`mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${active ? 'text-blue-100' : 'text-slate-500'}`}>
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
                <p className={`mt-2.5 text-xs font-mono tabular-nums ${active ? 'text-white/90' : 'text-slate-600'}`}>
                  Last score:{' '}
                  <span className={`font-semibold ${active ? 'text-cyan-100' : 'text-blue-600'}`}>
                    {quiz.lastScore}%
                  </span>
                </p>
              )}
            </button>
          );
        })}
      </div>

      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-col gap-3 pb-5 border-b border-slate-100 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">{activeQuiz.title}</h2>
            <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
              Answered {answeredCount} of {activeQuiz.questions.length}
            </p>
          </div>

          {submitted && (
            <div className="text-left sm:text-right">
              <p className="font-display text-2xl font-bold text-blue-600 tabular-nums">
                {result.percentage}%
              </p>
              <p className="text-xs text-slate-500 font-mono tabular-nums">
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
                <legend className="text-sm sm:text-base font-medium text-[#0F172A] leading-snug">
                  <span className="mr-2 font-mono text-xs font-semibold text-blue-600 tabular-nums">
                    Q{qIndex + 1}.
                  </span>
                  {question.prompt}
                </legend>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {question.options.map((option, optIndex) => {
                    const isPicked = selected === optIndex;
                    const isRightOption = submitted && optIndex === question.correctIndex;
                    const isWrongPick = submitted && isPicked && optIndex !== question.correctIndex;

                    let styleClass = 'glass-btn glass-btn-ghost text-slate-800';
                    if (isRightOption) {
                      styleClass = 'glass-btn glass-btn-success';
                    } else if (isWrongPick) {
                      styleClass = 'glass-btn glass-btn-danger';
                    } else if (isPicked) {
                      styleClass = 'glass-btn glass-btn-primary';
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [question.id]: optIndex }))
                        }
                        className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium ${styleClass}`}
                      >
                        <span>{option}</span>
                        {isRightOption && <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />}
                        {isWrongPick && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p
                    className={`text-xs leading-relaxed ${
                      isCorrect ? 'text-emerald-700' : 'text-slate-600'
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

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          {submitted ? (
            <GlassButton variant="secondary" size="md" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
              <span>Retake Quiz</span>
            </GlassButton>
          ) : (
            <p className="text-xs text-slate-500">
              Select an answer for each question to submit this practice check.
            </p>
          )}

          {!submitted && (
            <GlassButton
              variant="primary"
              size="md"
              disabled={answeredCount < activeQuiz.questions.length}
              onClick={handleSubmit}
            >
              <span>Submit Answers</span>
            </GlassButton>
          )}
        </div>
      </section>
    </div>
  );
};

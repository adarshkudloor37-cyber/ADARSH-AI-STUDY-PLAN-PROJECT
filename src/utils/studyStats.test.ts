import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAverageMastery,
  calculateCompletedQuizzes,
  calculateFlashcardMastery,
  calculateScheduleCompletion,
  calculateTotalStudyHours,
  identifyWeakSubjects,
  scoreQuizAttempt,
  validateEmail,
} from './studyStats';

const sampleSubjects = [
  { subject: 'Database Systems', mastery: 91, hoursLogged: 11.5, quizzesCompleted: 7 },
  { subject: 'Machine Learning', mastery: 68, hoursLogged: 6.5, quizzesCompleted: 3 },
  { subject: 'Computer Networks', mastery: 74, hoursLogged: 7.0, quizzesCompleted: 4 },
];

test('mastery, hours, and quiz totals compute accurately', () => {
  assert.equal(calculateAverageMastery(sampleSubjects), 78);
  assert.equal(calculateAverageMastery([]), 0);
  assert.equal(calculateTotalStudyHours(sampleSubjects), 25);
  assert.equal(calculateCompletedQuizzes(sampleSubjects), 14);
});

test('weak subject detection filters below threshold and sorts ascending', () => {
  const weak = identifyWeakSubjects(sampleSubjects, 75);
  assert.equal(weak.length, 2);
  assert.equal(weak[0].subject, 'Machine Learning');
  assert.equal(weak[1].subject, 'Computer Networks');
});

test('schedule completion aggregates counts and hours cleanly', () => {
  const result = calculateScheduleCompletion([
    { durationHours: 1.5, completed: true },
    { durationHours: 1.0, completed: false },
    { durationHours: 0.75, completed: true },
  ]);
  assert.equal(result.completedCount, 2);
  assert.equal(result.totalCount, 3);
  assert.equal(result.percentage, 67);
  assert.equal(result.completedHours, 2.3);
  assert.equal(result.plannedHours, 3.3);
});

test('flashcard mastery computes percentage safely', () => {
  assert.deepEqual(calculateFlashcardMastery([]), { mastered: 0, total: 0, percentage: 0 });
  assert.deepEqual(
    calculateFlashcardMastery([{ mastered: true }, { mastered: false }, { mastered: true }]),
    { mastered: 2, total: 3, percentage: 67 },
  );
});

test('quiz scoring evaluates selected answers correctly', () => {
  const questions = [
    { id: 'q1', correctIndex: 2 },
    { id: 'q2', correctIndex: 0 },
  ];
  assert.deepEqual(scoreQuizAttempt({ q1: 2, q2: 1 }, questions), {
    correct: 1,
    total: 2,
    percentage: 50,
  });
  assert.deepEqual(scoreQuizAttempt({ q1: 2, q2: 0 }, questions), {
    correct: 2,
    total: 2,
    percentage: 100,
  });
});

test('email validation accepts standard addresses and rejects malformed strings', () => {
  assert.equal(validateEmail('ananya.rao@campus.edu'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail('missing@domain'), false);
});

import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Plus, RotateCw } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { calculateFlashcardMastery } from '../utils/studyStats';

export const Flashcards: React.FC = () => {
  const { flashcards, toggleFlashcardMastered, addFlashcard } = useApp();

  const decks = ['All Decks', ...Array.from(new Set(flashcards.map((c) => c.deck)))];
  const [selectedDeck, setSelectedDeck] = useState('All Decks');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [showAddForm, setShowAddForm] = useState(false);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [subject, setSubject] = useState('Operating Systems');
  const [error, setError] = useState('');

  const deckCards =
    selectedDeck === 'All Decks'
      ? flashcards
      : flashcards.filter((c) => c.deck === selectedDeck);

  const safeIndex = deckCards.length > 0 ? index % deckCards.length : 0;
  const activeCard = deckCards[safeIndex];
  const stats = calculateFlashcardMastery(deckCards);

  const handleSelectDeck = (deck: string) => {
    setSelectedDeck(deck);
    setIndex(0);
    setFlipped(false);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + deckCards.length) % deckCards.length);
    setFlipped(false);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % deckCards.length);
    setFlipped(false);
  };

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault();
    if (front.trim().length < 5 || back.trim().length < 5) {
      setError('Enter both a question prompt and an answer (minimum 5 characters each).');
      return;
    }
    setError('');
    addFlashcard({
      deck: selectedDeck === 'All Decks' ? `${subject} Core` : selectedDeck,
      subject,
      front: front.trim(),
      back: back.trim(),
      difficulty: 'Core',
    });
    setFront('');
    setBack('');
    setShowAddForm(false);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Flashcards"
        description="Practice active recall with interactive study decks. Track mastered cards locally as you revise."
        note="Sample decks loaded · Automated flashcard generation from uploaded notes connects in a later phase."
        action={
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-[#060D1F] transition-all hover:from-cyan-400 hover:to-blue-500 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>{showAddForm ? 'Close Form' : 'New Flashcard'}</span>
          </button>
        }
      />

      {showAddForm && (
        <form onSubmit={handleCreate} className="glass-surface rounded-xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-white">Add Card to Deck</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="fc-front" className="block text-xs font-medium text-slate-300">
                Front (Question)
              </label>
              <textarea
                id="fc-front"
                rows={3}
                value={front}
                onChange={(e) => setFront(e.target.value)}
                placeholder="Write a prompt or concept question…"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] p-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="fc-back" className="block text-xs font-medium text-slate-300">
                Back (Answer)
              </label>
              <textarea
                id="fc-back"
                rows={3}
                value={back}
                onChange={(e) => setBack(e.target.value)}
                placeholder="Write a clear concise answer…"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#081226] p-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <select
              aria-label="Card subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#081226] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
            >
              <option>Operating Systems</option>
              <option>Database Systems</option>
              <option>Computer Networks</option>
              <option>Machine Learning</option>
              <option>Algorithms</option>
            </select>

            <button
              type="submit"
              className="rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-5 py-2 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/25"
            >
              Save Card
            </button>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-300">
              {error}
            </p>
          )}
        </form>
      )}

      {/* Deck filter bar + mastery readout */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter decks">
          {decks.map((deck) => (
            <button
              key={deck}
              type="button"
              onClick={() => handleSelectDeck(deck)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedDeck === deck
                  ? 'bg-cyan-500/20 text-cyan-200'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              {deck}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400 font-mono tabular-nums">
          Mastered: <span className="text-cyan-300 font-semibold">{stats.mastered}/{stats.total}</span> ({stats.percentage}%)
        </p>
      </div>

      {/* Interactive Study Card */}
      {activeCard ? (
        <div className="mx-auto max-w-2xl space-y-5">
          <button
            type="button"
            onClick={() => setFlipped((prev) => !prev)}
            className="glass-surface group flex min-h-[290px] w-full flex-col justify-between rounded-2xl p-7 sm:p-9 text-left transition-all duration-150 hover:border-cyan-400/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <div className="flex w-full items-center justify-between text-xs text-slate-400">
              <span>
                {activeCard.subject} · {activeCard.difficulty}
              </span>
              <span className="font-mono tabular-nums">
                {safeIndex + 1} / {deckCards.length}
              </span>
            </div>

            <div className="my-8">
              <p className="text-xs font-medium text-cyan-400">
                {flipped ? 'Answer' : 'Question'}
              </p>
              <p className="mt-2 font-display text-xl sm:text-2xl font-semibold leading-snug text-white">
                {flipped ? activeCard.back : activeCard.front}
              </p>
            </div>

            <div className="flex w-full items-center justify-between text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 group-hover:text-cyan-300 transition-colors">
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                {flipped ? 'Click to view question' : 'Click to reveal answer'}
              </span>
              <span className={activeCard.mastered ? 'text-emerald-400 font-medium' : 'text-slate-500'}>
                {activeCard.mastered ? 'Mastered' : 'In review'}
              </span>
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous flashcard"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/60 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-slate-500"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next flashcard"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/60 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-slate-500"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleFlashcardMastered(activeCard.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                activeCard.mastered
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200 hover:bg-cyan-500/22'
              }`}
            >
              <Check className="h-4 w-4" />
              <span>{activeCard.mastered ? 'Marked Mastered' : 'Mark as Mastered'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-surface rounded-xl py-16 text-center">
          <p className="text-sm text-slate-300">No flashcards in this deck yet.</p>
        </div>
      )}
    </div>
  );
};

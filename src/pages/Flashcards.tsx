import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Plus, RotateCw } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GlassButton } from '../components/GlassButton';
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
          <GlassButton
            variant="primary"
            size="sm"
            onClick={() => setShowAddForm((prev) => !prev)}
          >
            <Plus className="h-4 w-4" />
            <span>{showAddForm ? 'Close Form' : 'New Flashcard'}</span>
          </GlassButton>
        }
      />

      {showAddForm && (
        <form onSubmit={handleCreate} className="surface-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">Add Card to Deck</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="fc-front" className="block text-xs font-medium text-slate-700">
                Front (Question)
              </label>
              <textarea
                id="fc-front"
                rows={3}
                value={front}
                onChange={(e) => setFront(e.target.value)}
                placeholder="Write a prompt or concept question…"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm text-[#0F172A] placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="fc-back" className="block text-xs font-medium text-slate-700">
                Back (Answer)
              </label>
              <textarea
                id="fc-back"
                rows={3}
                value={back}
                onChange={(e) => setBack(e.target.value)}
                placeholder="Write a clear concise answer…"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm text-[#0F172A] placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <select
              aria-label="Card subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-blue-600 focus:outline-none"
            >
              <option>Operating Systems</option>
              <option>Database Systems</option>
              <option>Computer Networks</option>
              <option>Machine Learning</option>
              <option>Algorithms</option>
            </select>

            <GlassButton type="submit" variant="secondary" size="sm">
              <span>Save Card</span>
            </GlassButton>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {error}
            </p>
          )}
        </form>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter decks">
          {decks.map((deck) => (
            <GlassButton
              key={deck}
              variant={selectedDeck === deck ? 'primary' : 'ghost'}
              size="xs"
              onClick={() => handleSelectDeck(deck)}
            >
              <span>{deck}</span>
            </GlassButton>
          ))}
        </div>
        <p className="text-xs text-slate-500 font-mono tabular-nums">
          Mastered: <span className="text-blue-600 font-semibold">{stats.mastered}/{stats.total}</span> ({stats.percentage}%)
        </p>
      </div>

      {activeCard ? (
        <div className="mx-auto max-w-2xl space-y-5">
          <button
            type="button"
            onClick={() => setFlipped((prev) => !prev)}
            className="surface-card surface-card-hover group flex min-h-[290px] w-full flex-col justify-between rounded-2xl p-7 sm:p-9 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div className="flex w-full items-center justify-between text-xs text-slate-500">
              <span>
                {activeCard.subject} · {activeCard.difficulty}
              </span>
              <span className="font-mono tabular-nums">
                {safeIndex + 1} / {deckCards.length}
              </span>
            </div>

            <div className="my-8">
              <p className="text-xs font-semibold text-blue-600">
                {flipped ? 'Answer' : 'Question'}
              </p>
              <p className="mt-2 font-display text-xl sm:text-2xl font-semibold leading-snug text-[#0F172A]">
                {flipped ? activeCard.back : activeCard.front}
              </p>
            </div>

            <div className="flex w-full items-center justify-between text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 group-hover:text-blue-600 transition-colors">
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                {flipped ? 'Click to view question' : 'Click to reveal answer'}
              </span>
              <span className={activeCard.mastered ? 'text-emerald-600 font-semibold' : 'text-slate-400'}>
                {activeCard.mastered ? 'Mastered' : 'In review'}
              </span>
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <GlassButton variant="secondary" size="sm" onClick={handlePrev} aria-label="Previous flashcard">
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </GlassButton>
              <GlassButton variant="secondary" size="sm" onClick={handleNext} aria-label="Next flashcard">
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </GlassButton>
            </div>

            <GlassButton
              variant={activeCard.mastered ? 'success' : 'primary'}
              size="sm"
              onClick={() => toggleFlashcardMastered(activeCard.id)}
            >
              <Check className="h-4 w-4" />
              <span>{activeCard.mastered ? 'Marked Mastered' : 'Mark as Mastered'}</span>
            </GlassButton>
          </div>
        </div>
      ) : (
        <div className="surface-card rounded-2xl py-16 text-center">
          <p className="text-sm text-slate-500">No flashcards in this deck yet.</p>
        </div>
      )}
    </div>
  );
};

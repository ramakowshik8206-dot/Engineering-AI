import React, { useEffect, useState } from 'react';
import { SubjectCentre } from '../types';

interface TutorMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface TutorViewProps {
  subjects: SubjectCentre[];
  initialSubjectTitle?: string;
  initialPrompt?: string;
  onBackHome: () => void;
}

const STARTER_PROMPTS = [
  'Derive the Bias-Variance decomposition and explain how regularization affects both terms.',
  'Verify dimensional consistency of Maxwell’s displacement current I_d = ε₀·A·(dE/dt).',
  'Minimize F(A,B,C,D) = ∑m(0,1,2,5,8,9,10) with a Karnaugh Map step by step.',
  'Contrast Anumāna and Arthāpatti in the Six Pramāṇas with engineering examples.',
];

export function TutorView({
  subjects,
  initialSubjectTitle,
  initialPrompt,
  onBackHome,
}: TutorViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>(
    initialSubjectTitle ?? 'All 9 Subject Centres'
  );
  const [input, setInput] = useState<string>(initialPrompt ?? '');
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubjectTitle) setSelectedSubject(initialSubjectTitle);
    if (initialPrompt) setInput(initialPrompt);
  }, [initialSubjectTitle, initialPrompt]);

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          subjectTitle:
            selectedSubject === 'All 9 Subject Centres' ? undefined : selectedSubject,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Unable to get a response from the tutor.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Network error reaching AI Tutor.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage();
  };

  return (
    <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline self-start min-h-[40px]"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>All 9 centres</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Engineering AI Tutor
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Step-by-step derivations, SI unit checks, and exam-ready explanations.
            </p>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Studio context
            </span>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 min-h-[40px] font-body text-body-md"
            >
              <option value="All 9 Subject Centres">All 9 Subject Centres</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.numberLabel} · {s.title}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Starter prompts when empty */}
      {messages.length === 0 && (
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            SUGGESTED EXAM PROMPTS
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md font-body text-body-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Thread */}
      {messages.length > 0 && (
        <div className="flex flex-col gap-gutter-sm">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-lg p-gutter-md border ${
                msg.role === 'user'
                  ? 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant self-end max-w-2xl'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-light-outline-variant dark:border-dark-outline-variant w-full'
              }`}
            >
              <div className="font-mono text-label-md text-light-secondary dark:text-dark-secondary mb-1">
                {msg.role === 'user' ? 'YOU' : 'AI TUTOR'}
              </div>
              <div className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface whitespace-pre-wrap leading-relaxed">
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      )}

      {loading && (
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md font-mono text-mono-md text-light-primary dark:text-dark-primary">
          Working through derivation…
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-dark-error rounded-lg p-gutter-md font-body text-body-md text-light-on-error-container dark:text-dark-on-error-container"
        >
          {error}
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-sm flex flex-col sm:flex-row gap-gutter-sm"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a derivation, formula check, or Part B question…"
          className="flex-1 bg-transparent px-3 py-2 min-h-[44px] font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-lg py-2 min-h-[44px] font-label text-label-lg disabled:opacity-50 whitespace-nowrap shrink-0 hover:bg-light-primary-container"
        >
          {loading ? 'Thinking…' : 'Ask Tutor'}
        </button>
      </form>
    </div>
  );
}

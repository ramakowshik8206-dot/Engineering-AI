import { useEffect, useMemo, useState } from 'react';
import { MOCK_QUESTIONS, MODEL_PAPERS } from '../data/papers';

interface MockExamsViewProps {
  onBackHome: () => void;
  onRecordMockCompletion: (scorePct: number) => void;
}

export function MockExamsView({
  onBackHome,
  onRecordMockCompletion,
}: MockExamsViewProps) {
  const [mode, setMode] = useState<'papers' | 'quiz'>('papers');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(MODEL_PAPERS[0].id);

  // Quiz state
  const [quizSubject, setQuizSubject] = useState<string>('all');
  const [quizRunning, setQuizRunning] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const filteredPapers = useMemo(() => {
    if (subjectFilter === 'all') return MODEL_PAPERS;
    return MODEL_PAPERS.filter((p) => p.subjectId === subjectFilter);
  }, [subjectFilter]);

  const quizPool = useMemo(() => {
    if (quizSubject === 'all') return MOCK_QUESTIONS;
    return MOCK_QUESTIONS.filter((q) => q.subjectId === quizSubject);
  }, [quizSubject]);

  useEffect(() => {
    if (!quizRunning || quizFinished) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setQuizFinished(true);
          setQuizRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quizRunning, quizFinished]);

  const startQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(quizPool.length * 60);
    setQuizFinished(false);
    setQuizRunning(true);
  };

  const finishQuiz = () => {
    setQuizRunning(false);
    setQuizFinished(true);
    const correct = quizPool.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const pct = quizPool.length > 0 ? Math.round((correct / quizPool.length) * 100) : 0;
    onRecordMockCompletion(pct);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const correctCount = quizPool.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline self-start min-h-[40px]"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>All 9 centres</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Mock Exams &amp; 50 Papers
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Browse 50 archived papers with Part A/B marking schemes or run a timed objective sprint.
            </p>
          </div>

          <div className="flex gap-gutter-xs">
            <button
              type="button"
              onClick={() => setMode('papers')}
              className={`rounded px-gutter-md py-1.5 min-h-[40px] font-mono text-mono-md border whitespace-nowrap shrink-0 ${
                mode === 'papers'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              50 Papers Archive
            </button>
            <button
              type="button"
              onClick={() => setMode('quiz')}
              className={`rounded px-gutter-md py-1.5 min-h-[40px] font-mono text-mono-md border whitespace-nowrap shrink-0 ${
                mode === 'quiz'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              Timed Mock Sprint
            </button>
          </div>
        </div>
      </div>

      {mode === 'papers' ? (
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap gap-gutter-xs">
            {[
              { id: 'all', label: 'All Studios (50)' },
              { id: 'ds-ai', label: 'Data Science (10)' },
              { id: 'calc-la', label: 'Calculus & LA (10)' },
              { id: 'em-quantum', label: 'EM & Quantum (10)' },
              { id: 'eee', label: 'EEE (10)' },
              { id: 'english', label: 'English (10)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubjectFilter(tab.id)}
                className={`rounded px-gutter-sm py-1.5 min-h-[40px] font-mono text-mono-md tabular-nums border whitespace-nowrap shrink-0 ${
                  subjectFilter === tab.id
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {filteredPapers.map((paper) => {
              const expanded = expandedPaperId === paper.id;
              return (
                <div
                  key={paper.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-mono text-label-md text-light-secondary dark:text-dark-secondary tabular-nums">
                        {paper.paperCode} · {paper.difficulty} · {paper.maxMarks} marks · {paper.durationMinutes} min
                      </div>
                      <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {paper.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPaperId(expanded ? null : paper.id)
                      }
                      className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-3 py-1.5 min-h-[36px] font-label text-label-md text-light-primary dark:text-dark-primary shrink-0"
                    >
                      {expanded ? 'Collapse' : 'Inspect'}
                    </button>
                  </div>

                  {expanded && (
                    <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm text-body-md">
                      <div>
                        <div className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1">
                          PART A SAMPLE QUESTIONS
                        </div>
                        {paper.partA.map((q) => (
                          <div key={q.question} className="mb-2">
                            <p className="font-medium text-light-on-surface dark:text-dark-on-surface">
                              {q.question} ({q.marks}m)
                            </p>
                            <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {q.solution}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1">
                          PART B RUBRICS
                        </div>
                        {paper.partB.map((q) => (
                          <div key={q.question} className="mb-2">
                            <p className="font-medium text-light-on-surface dark:text-dark-on-surface">
                              {q.question} ({q.marks}m)
                            </p>
                            <p className="font-mono text-label-md text-light-secondary dark:text-dark-secondary">
                              {q.markingScheme}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          {!quizRunning && !quizFinished && (
            <div className="flex flex-col gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Configure timed mock sprint
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Select a subject scope to start a countdown-timed objective test with instant worked explanations.
                </p>
              </div>

              <div className="flex flex-wrap gap-gutter-xs">
                {[
                  { id: 'all', label: 'Mixed All 5 Studios (10 Qs)' },
                  { id: 'ds-ai', label: 'Data Science & AI' },
                  { id: 'calc-la', label: 'Calculus & Linear Algebra' },
                  { id: 'em-quantum', label: 'EM & Quantum' },
                  { id: 'eee', label: 'EEE' },
                  { id: 'english', label: 'Professional English' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setQuizSubject(opt.id)}
                    className={`rounded px-gutter-sm py-1.5 min-h-[40px] font-mono text-mono-md border whitespace-nowrap shrink-0 ${
                      quizSubject === opt.id
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={startQuiz}
                className="self-start rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-lg py-2.5 min-h-[44px] font-label text-label-lg hover:bg-light-primary-container"
              >
                Start {quizPool.length}-Question Timer ({quizPool.length} min)
              </button>
            </div>
          )}

          {quizRunning && quizPool[currentIdx] && (
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2 pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary tabular-nums">
                  QUESTION {currentIdx + 1} OF {quizPool.length} · {quizPool[currentIdx].subjectTitle}
                </span>
                <span className="font-mono text-title-md text-light-primary dark:text-dark-primary tabular-nums">
                  {formatTime(secondsLeft)}
                </span>
              </div>

              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {quizPool[currentIdx].prompt}
              </h3>

              <div className="flex flex-col gap-gutter-xs">
                {quizPool[currentIdx].options.map((opt, idx) => {
                  const chosen = answers[quizPool[currentIdx].id] === idx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [quizPool[currentIdx].id]: idx,
                        }))
                      }
                      className={`text-left rounded-lg p-gutter-md min-h-[48px] border transition-colors ${
                        chosen
                          ? 'border-2 border-light-primary dark:border-dark-primary bg-light-surface-container-low dark:bg-dark-surface-container'
                          : 'border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
                      }`}
                    >
                      <span className="font-mono text-mono-md mr-2 text-light-primary dark:text-dark-primary">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                        {opt}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-2 min-h-[44px] font-label text-label-lg disabled:opacity-40"
                >
                  Previous
                </button>
                <div className="flex gap-gutter-sm">
                  {currentIdx < quizPool.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => i + 1)}
                      className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2 min-h-[44px] font-label text-label-lg"
                    >
                      Next question
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={finishQuiz}
                      className="rounded-full bg-success text-on-success px-gutter-lg py-2 min-h-[44px] font-label text-label-lg"
                    >
                      Submit &amp; Grade
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {quizFinished && (
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div>
                  <span className="font-mono text-mono-md text-success tabular-nums">
                    MOCK SPRINT GRADED
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    Score: {correctCount}/{quizPool.length} ({Math.round((correctCount / Math.max(1, quizPool.length)) * 100)}%)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={startQuiz}
                  className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2 min-h-[44px] font-label text-label-lg self-start"
                >
                  Retake sprint
                </button>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {quizPool.map((q, idx) => {
                  const userAns = answers[q.id];
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          Q{idx + 1} · {q.subjectTitle}
                        </span>
                        <span
                          className={`font-mono text-label-md font-semibold ${
                            isCorrect ? 'text-success' : 'text-light-error dark:text-dark-error'
                          }`}
                        >
                          {isCorrect ? 'CORRECT' : 'REVIEW'}
                        </span>
                      </div>
                      <p className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {q.prompt}
                      </p>
                      <p className="font-body text-body-md text-success">
                        Answer: {q.options[q.correctIndex]}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

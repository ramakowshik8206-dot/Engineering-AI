import { useMemo, useState } from 'react';
import { FORMULAS } from '../data/formulas';
import { MODEL_PAPERS } from '../data/papers';
import { PENDING_SUBJECTS } from '../data/subjects';
import { AppView, SubjectCentre, SubjectFilter } from '../types';

const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBamV5D5zruT6J-fGIPaSAR6hsyA9sebC4VZOEbEQuwU_dl8dmK_toh5ueKEimu6IT0ZV7sj9hKP5ews8vaJxXxcgv2pWh1SCfgNRZPwCFYyKMSAgBaU_XPSy6jQziCb8BE1Z3Cz-vUHP5ruFac1GTg56BsJ8p36-1vJEKy7_a4sxrX0z87le0AjIyd_kv_iJEMx_9FPR_8G9662rbU55i1TL8dkl4rXoPsdtuqYSLuJFHM8V4A-OjmsxNri8yXdg';

interface HomeViewProps {
  subjects: SubjectCentre[];
  selectedSubjectId: string;
  revisedUnitIds: string[];
  unlockedSubjectIds: string[];
  onSelectSubject: (subjectId: string) => void;
  onNavigate: (view: AppView) => void;
  onOpenSyllabusModal: () => void;
  onOpenFormula: (formulaId: string) => void;
}

export function HomeView({
  subjects,
  selectedSubjectId,
  revisedUnitIds,
  unlockedSubjectIds,
  onSelectSubject,
  onNavigate,
  onOpenSyllabusModal,
  onOpenFormula,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<SubjectFilter>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const fullStudioCount = subjects.length;
  const remainingPending = PENDING_SUBJECTS.filter(
    (p) => !unlockedSubjectIds.includes(p.id)
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSubjects = useMemo(() => {
    return subjects.filter((s) => {
      if (!normalizedQuery) return true;
      const inMeta =
        s.title.toLowerCase().includes(normalizedQuery) ||
        s.subtitle.toLowerCase().includes(normalizedQuery) ||
        s.code.toLowerCase().includes(normalizedQuery);
      const inUnits = s.units.some(
        (u) =>
          u.title.toLowerCase().includes(normalizedQuery) ||
          u.summary.toLowerCase().includes(normalizedQuery) ||
          u.keyTopics.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
          u.derivation.title.toLowerCase().includes(normalizedQuery)
      );
      const inSources = s.sources?.some(
        (src) =>
          src.title.toLowerCase().includes(normalizedQuery) ||
          src.takeaway.toLowerCase().includes(normalizedQuery)
      );
      return inMeta || inUnits || Boolean(inSources);
    });
  }, [subjects, normalizedQuery]);

  const matchingFormulas = useMemo(() => {
    if (!normalizedQuery) return [];
    return FORMULAS.filter(
      (f) =>
        f.name.toLowerCase().includes(normalizedQuery) ||
        f.equation.toLowerCase().includes(normalizedQuery) ||
        f.subjectShort.toLowerCase().includes(normalizedQuery)
    ).slice(0, 4);
  }, [normalizedQuery]);

  const matchingPapers = useMemo(() => {
    if (!normalizedQuery) return [];
    return MODEL_PAPERS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.paperCode.toLowerCase().includes(normalizedQuery)
    ).slice(0, 3);
  }, [normalizedQuery]);

  const showPendingCard =
    filter === 'all' &&
    remainingPending.length > 0 &&
    (!normalizedQuery ||
      remainingPending.some((p) => p.title.toLowerCase().includes(normalizedQuery)));

  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg md:py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Learn anything. Understand{' '}
                <em className="text-light-primary dark:text-dark-primary italic">
                  everything.
                </em>
              </h1>
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-2xl">
                Nine subject centres, 14 dimension-checked formulas, and a revision planner built around your exam date.
              </p>
            </div>

            {/* Mobile hero image placement matches Stitch HTML directly */}
            <div className="lg:hidden">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Geometric knowledge sphere connecting nine engineering disciplines"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-48 object-cover rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest"
                />
              ) : (
                <HeroFallbackVisual className="h-48" />
              )}
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('formula-lab')}
                className="inline-flex items-center justify-center rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md sm:px-6 py-2.5 min-h-[44px] font-label hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="text-label-lg">Formula Lab</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md sm:px-6 py-2.5 min-h-[44px] font-label hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="text-label-lg">Plan Revision</span>
              </button>
            </div>

            <dl className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div>
                <dt className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Subjects
                </dt>
                <dd className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  9
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Papers
                </dt>
                <dd className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  50
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Formulas
                </dt>
                <dd className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  14
                </dd>
              </div>
            </dl>
          </div>

          <div className="hidden lg:block lg:col-span-5">
            {!heroImgFailed ? (
              <img
                src={HERO_IMAGE_URL}
                alt="Geometric knowledge sphere connecting nine engineering disciplines"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full min-h-[280px] max-h-[340px] object-cover rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest"
              />
            ) : (
              <HeroFallbackVisual className="h-full min-h-[280px]" />
            )}
          </div>
        </div>
      </section>

      {/* Subject Centres List */}
      <section
        id="subjects"
        className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Nine subject centres
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Tap a subject to open its notes, formulae, and model papers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs">
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`rounded px-gutter-sm py-1.5 min-h-[40px] font-mono text-mono-md tabular-nums border transition-colors duration-150 whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
              }`}
            >
              All (9)
            </button>
            <button
              type="button"
              aria-pressed={filter === 'full'}
              onClick={() => setFilter('full')}
              className={`rounded px-gutter-sm py-1.5 min-h-[40px] font-mono text-mono-md tabular-nums border transition-colors duration-150 whitespace-nowrap shrink-0 ${
                filter === 'full'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
              }`}
            >
              Full Studios ({fullStudioCount})
            </button>
          </div>
        </div>

        <label className="flex flex-col gap-gutter-xs max-w-xl">
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Search all {fullStudioCount} studios
          </span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 pointer-events-none"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes, derivations, solutions…"
              className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant pl-9 pr-gutter-md py-gutter-sm min-h-[44px] text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
            />
          </div>
        </label>

        {/* Cross-studio quick hits when searching */}
        {normalizedQuery && (matchingFormulas.length > 0 || matchingPapers.length > 0) && (
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              DIRECT FORMULA &amp; PAPER MATCHES
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
              {matchingFormulas.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onOpenFormula(f.id)}
                  className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm hover:border-light-primary dark:hover:border-dark-primary transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {f.name}
                    </div>
                    <div className="font-mono text-label-md text-light-secondary dark:text-dark-secondary truncate">
                      {f.equation}
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0">
                    functions
                  </span>
                </button>
              ))}
              {matchingPapers.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onNavigate('mock-exams')}
                  className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm hover:border-light-primary dark:hover:border-dark-primary transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {p.title}
                    </div>
                    <div className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {p.paperCode} · {p.maxMarks} marks
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0">
                    description
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-sm md:gap-gutter-md">
          {filteredSubjects.map((subject) => {
            const isSelected = subject.id === selectedSubjectId;
            const revisedInSubject = subject.units.filter((u) =>
              revisedUnitIds.includes(u.id)
            ).length;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className={`text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-xs transition-colors duration-150 hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? 'border-2 border-light-primary dark:border-dark-primary'
                    : 'border border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-gutter-xs w-full">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-mono-md tabular-nums ${
                        isSelected
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-light-secondary dark:text-dark-secondary'
                      }`}
                    >
                      {subject.numberLabel} · FULL STUDIO
                    </span>
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        isSelected
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected ? 'check_circle' : 'arrow_forward'}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {subject.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {subject.subtitle}
                  </p>
                </div>

                {revisedInSubject > 0 && (
                  <div className="pt-gutter-xs mt-gutter-xs border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 w-full flex items-center justify-between font-mono text-label-md text-success tabular-nums">
                    <span>Revised</span>
                    <span>
                      {revisedInSubject}/{subject.units.length} units
                    </span>
                  </div>
                )}
              </button>
            );
          })}

          {showPendingCard && (
            <button
              type="button"
              onClick={onOpenSyllabusModal}
              className="text-left bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <div className="flex flex-col gap-gutter-xs w-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {remainingPending.length === 1
                      ? `${remainingPending[0].numberLabel} · AWAITING SYLLABUS`
                      : `06–09 · AWAITING SYLLABUS`}
                  </span>
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    aria-hidden="true"
                  >
                    upload_file
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {remainingPending.map((p) => p.title).join(', ')}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Upload an official syllabus document to unlock full study studios.
                </p>
              </div>
            </button>
          )}
        </div>

        {filteredSubjects.length === 0 && !showPendingCard && (
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No subjects or topics matched “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-1.5 text-label-lg text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
            >
              Clear search
            </button>
          </div>
        )}
      </section>

      {/* Study Tools Section */}
      <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Study tools
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm md:gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('formula-lab')}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md min-h-[84px] flex flex-col items-start justify-between gap-gutter-xs text-left hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                science
              </span>
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Lab Studio
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('mock-exams')}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md min-h-[84px] flex flex-col items-start justify-between gap-gutter-xs text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                timer
              </span>
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Mock Exams
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md min-h-[84px] flex flex-col items-start justify-between gap-gutter-xs text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                calendar_month
              </span>
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Planner
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tutor')}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md min-h-[84px] flex flex-col items-start justify-between gap-gutter-xs text-left hover:border-success transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-[20px] text-success"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                AI Tutor
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function HeroFallbackVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex flex-col items-center justify-center p-4 ${className}`}
    >
      <svg
        viewBox="0 0 240 160"
        className="w-48 h-32 text-light-primary dark:text-dark-primary"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="80" r="56" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
        <ellipse cx="120" cy="80" rx="56" ry="22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" />
        <ellipse cx="120" cy="80" rx="22" ry="56" stroke="#006876" strokeWidth="1.5" strokeOpacity="0.6" />
        <circle cx="120" cy="24" r="4" fill="currentColor" />
        <circle cx="176" cy="80" r="4" fill="#006876" />
        <circle cx="120" cy="136" r="4" fill="currentColor" />
        <circle cx="64" cy="80" r="4" fill="#0A7A45" />
      </svg>
      <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        9 Engineering Subject Centres
      </span>
    </div>
  );
}

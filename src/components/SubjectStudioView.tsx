import { useState } from 'react';
import { FORMULAS } from '../data/formulas';
import { MODEL_PAPERS } from '../data/papers';
import { AppView, SubjectCentre } from '../types';

interface SubjectStudioViewProps {
  subject: SubjectCentre;
  revisedUnitIds: string[];
  onToggleUnitRevised: (unitId: string) => void;
  onBackHome: () => void;
  onOpenFormula: (formulaId: string) => void;
  onAskTutor: (subjectTitle: string, prompt?: string) => void;
  onNavigate: (view: AppView) => void;
}

type StudioTab = 'units' | 'formulas' | 'papers' | 'slo';

export function SubjectStudioView({
  subject,
  revisedUnitIds,
  onToggleUnitRevised,
  onBackHome,
  onOpenFormula,
  onAskTutor,
  onNavigate,
}: SubjectStudioViewProps) {
  const [tab, setTab] = useState<StudioTab>('units');
  const [activeUnitIdx, setActiveUnitIdx] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(null);

  const subjectFormulas = FORMULAS.filter((f) => f.subjectId === subject.id);
  const subjectPapers = MODEL_PAPERS.filter((p) => p.subjectId === subject.id);
  const activeUnit = subject.units[activeUnitIdx] ?? subject.units[0];
  const revisedCount = subject.units.filter((u) => revisedUnitIds.includes(u.id)).length;
  const isRevised = activeUnit ? revisedUnitIds.includes(activeUnit.id) : false;

  return (
    <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
      {/* Studio Subheader */}
      <div className="flex flex-col gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline min-h-[40px]"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>All 9 centres</span>
          </button>
          <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {subject.numberLabel} · {subject.code} · {revisedCount}/{subject.units.length} revised
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {subject.title}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl mt-1">
              {subject.overview}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onAskTutor(
                subject.title,
                activeUnit
                  ? `Explain key exam concepts and derivations from ${subject.title} Unit ${activeUnit.unitNumber}: ${activeUnit.title}.`
                  : undefined
              )
            }
            className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2 min-h-[44px] inline-flex items-center justify-center gap-2 font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-container"
          >
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            <span>Ask Tutor about Unit {activeUnit?.unitNumber ?? 1}</span>
          </button>
        </div>

        {/* Studio Navigation Tabs */}
        <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
          {(
            [
              { id: 'units', label: `Units & Notes (${subject.units.length})` },
              { id: 'formulas', label: `Formulas (${subjectFormulas.length})` },
              { id: 'papers', label: `Papers (${subjectPapers.length})` },
              {
                id: 'slo',
                label: subject.sources ? `Sources (${subject.sources.length})` : 'SLO Bank',
              },
            ] as { id: StudioTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded px-gutter-sm py-1.5 min-h-[40px] font-mono text-mono-md tabular-nums border transition-colors whitespace-nowrap shrink-0 ${
                tab === t.id
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab: Units & Notes */}
      {tab === 'units' && activeUnit && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
          {/* Unit Selector */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
            {subject.units.map((u, idx) => {
              const done = revisedUnitIds.includes(u.id);
              const selected = idx === activeUnitIdx;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    setActiveUnitIdx(idx);
                    setShowSolution(false);
                  }}
                  className={`text-left rounded-lg p-gutter-md flex items-start justify-between gap-2 transition-colors ${
                    selected
                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-lowest dark:hover:bg-dark-surface-container'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-mono text-label-md text-light-secondary dark:text-dark-secondary tabular-nums">
                      UNIT 0{u.unitNumber}
                    </div>
                    <div className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {u.title}
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${
                      done ? 'text-success filled' : 'text-light-outline dark:text-dark-outline'
                    }`}
                    aria-label={done ? 'Revised' : 'Not revised'}
                  >
                    {done ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Unit Study Sheet */}
          <div className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
              <div>
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                  UNIT 0{activeUnit.unitNumber} · STUDY SHEET
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  {activeUnit.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitRevised(activeUnit.id)}
                className={`rounded-full px-gutter-md py-2 min-h-[44px] inline-flex items-center gap-2 font-label text-label-lg border whitespace-nowrap shrink-0 transition-colors ${
                  isRevised
                    ? 'bg-success text-on-success border-success'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {isRevised ? 'check_circle' : 'task_alt'}
                </span>
                <span>{isRevised ? 'Unit Revised' : 'Mark Revised'}</span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeUnit.summary}
            </p>

            {/* Key Syllabus Topics */}
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Core syllabus concepts
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                {activeUnit.keyTopics.map((topic) => (
                  <li
                    key={topic}
                    className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Derivation */}
            <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Key derivation: {activeUnit.derivation.title}
                </h3>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                {activeUnit.derivation.steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm flex flex-col gap-1"
                  >
                    <div className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      0{i + 1}. {step.title}
                    </div>
                    <div className="font-mono text-mono-md text-light-primary dark:text-dark-primary overflow-x-auto py-0.5">
                      {step.equation}
                    </div>
                    <div className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {step.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Worked Example */}
            <div className="border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Worked exam problem
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
                >
                  {showSolution ? 'Hide solution' : 'Show solution'}
                </button>
              </div>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {activeUnit.workedExample.prompt}
              </p>
              {showSolution && (
                <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm flex flex-col gap-1">
                  <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                    {activeUnit.workedExample.solution}
                  </div>
                  <div className="font-title text-body-md font-semibold text-success">
                    Answer: {activeUnit.workedExample.answer}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Formulas */}
      {tab === 'formulas' && (
        <div className="flex flex-col gap-gutter-md">
          {subjectFormulas.length === 0 ? (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Quantitative formulas live in the Formula Lab
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  This studio focuses on structured writing frameworks and primary sources. Open the Formula Lab to explore all 14 dimension-checked formulas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('formula-lab')}
                className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2 min-h-[44px] font-label text-label-lg whitespace-nowrap shrink-0"
              >
                Open Formula Lab
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {subjectFormulas.map((formula) => (
                <div
                  key={formula.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-sm"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary tabular-nums">
                        FORMULA {formula.indexLabel} · DIMENSION CHECKED
                      </span>
                      <span className="font-mono text-label-md text-success">
                        {formula.lhsDimension}
                      </span>
                    </div>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {formula.name}
                    </h3>
                    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm font-mono text-mono-md text-light-primary dark:text-dark-primary overflow-x-auto">
                      {formula.equation}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {formula.dimensionProof}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenFormula(formula.id)}
                    className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-2 min-h-[44px] font-label text-label-lg text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container self-start"
                  >
                    Open in Formula Lab
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Papers */}
      {tab === 'papers' && (
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {subjectPapers.length} archived question papers &amp; marking schemes for {subject.title}.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('mock-exams')}
              className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2 min-h-[44px] font-label text-label-lg whitespace-nowrap shrink-0"
            >
              Start Timed Mock Exam
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {subjectPapers.map((paper) => {
              const expanded = expandedPaperId === paper.id;
              return (
                <div
                  key={paper.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-mono text-label-md text-light-secondary dark:text-dark-secondary tabular-nums">
                        {paper.paperCode} · {paper.maxMarks} marks · {paper.durationMinutes} min
                      </div>
                      <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {paper.session}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPaperId(expanded ? null : paper.id)
                      }
                      className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-3 py-1.5 min-h-[36px] font-label text-label-md text-light-primary dark:text-dark-primary shrink-0"
                    >
                      {expanded ? 'Hide Q&A' : 'View Key Q&A'}
                    </button>
                  </div>

                  {expanded && (
                    <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm">
                      <div>
                        <div className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1">
                          PART A (2 MARKS)
                        </div>
                        {paper.partA.map((q) => (
                          <div key={q.question} className="mb-2 text-body-md">
                            <p className="font-medium text-light-on-surface dark:text-dark-on-surface">
                              Q: {q.question}
                            </p>
                            <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              Ans: {q.solution}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1">
                          PART B (16 MARKS)
                        </div>
                        {paper.partB.map((q) => (
                          <div key={q.question} className="mb-2 text-body-md">
                            <p className="font-medium text-light-on-surface dark:text-dark-on-surface">
                              Q: {q.question}
                            </p>
                            <p className="font-mono text-label-md text-light-secondary dark:text-dark-secondary">
                              Rubric: {q.markingScheme}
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
      )}

      {/* Tab: SLO Bank or 20 Sources */}
      {tab === 'slo' && (
        <div className="flex flex-col gap-gutter-md">
          {subject.sources ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
              {subject.sources.map((src) => (
                <div
                  key={src.title}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-1"
                >
                  <span className="font-mono text-label-md text-light-secondary dark:text-dark-secondary">
                    {src.category}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {src.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {src.takeaway}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {subject.units.map((u) => (
                <div
                  key={u.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <span className="font-mono text-label-md text-light-secondary dark:text-dark-secondary tabular-nums">
                    UNIT 0{u.unitNumber} · STUDENT LEARNING OUTCOMES
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {u.title}
                  </h3>
                  <ul className="flex flex-col gap-1.5 mt-1">
                    {u.sloTargets.map((slo) => (
                      <li
                        key={slo}
                        className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-start gap-2"
                      >
                        <span className="material-symbols-outlined text-[16px] text-light-primary dark:text-dark-primary mt-1 shrink-0">
                          subdirectory_arrow_right
                        </span>
                        <span>{slo}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

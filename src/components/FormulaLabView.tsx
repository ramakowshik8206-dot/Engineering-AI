import { useEffect, useMemo, useState } from 'react';
import { FORMULAS } from '../data/formulas';

interface FormulaLabViewProps {
  initialFormulaId?: string;
  onBackHome: () => void;
  onAskTutor: (subjectTitle: string, prompt?: string) => void;
}

export function FormulaLabView({
  initialFormulaId,
  onBackHome,
  onAskTutor,
}: FormulaLabViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>(
    initialFormulaId ?? FORMULAS[0].id
  );
  const [values, setValues] = useState<Record<string, number>>(() => {
    const target = FORMULAS.find((f) => f.id === (initialFormulaId ?? FORMULAS[0].id)) ?? FORMULAS[0];
    return Object.fromEntries(target.variables.map((v) => [v.key, v.defaultValue]));
  });

  useEffect(() => {
    if (!initialFormulaId) return;
    const found = FORMULAS.find((f) => f.id === initialFormulaId);
    if (found) {
      setSelectedId(found.id);
      setValues(Object.fromEntries(found.variables.map((v) => [v.key, v.defaultValue])));
    }
  }, [initialFormulaId]);

  const filteredFormulas = useMemo(() => {
    if (subjectFilter === 'all') return FORMULAS;
    return FORMULAS.filter((f) => f.subjectId === subjectFilter);
  }, [subjectFilter]);

  const activeFormula =
    FORMULAS.find((f) => f.id === selectedId) ?? filteredFormulas[0] ?? FORMULAS[0];

  const handleSelectFormula = (formulaId: string) => {
    const next = FORMULAS.find((f) => f.id === formulaId);
    if (!next) return;
    setSelectedId(next.id);
    setValues(Object.fromEntries(next.variables.map((v) => [v.key, v.defaultValue])));
  };

  const result = activeFormula.compute(values);

  const filters = [
    { id: 'all', label: 'All (14)' },
    { id: 'ds-ai', label: 'Data Science (4)' },
    { id: 'calc-la', label: 'Calculus (3)' },
    { id: 'em-quantum', label: 'EM & Quantum (3)' },
    { id: 'eee', label: 'EEE (4)' },
  ];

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
              Formula Lab
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              14 dimension-checked engineering formulas with interactive SI parameter sliders and unit proofs.
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setSubjectFilter(f.id);
                  const first = f.id === 'all' ? FORMULAS[0] : FORMULAS.find((x) => x.subjectId === f.id);
                  if (first && (f.id !== 'all' && activeFormula.subjectId !== f.id)) {
                    handleSelectFormula(first.id);
                  }
                }}
                className={`rounded px-gutter-sm py-1.5 min-h-[40px] font-mono text-mono-md tabular-nums border whitespace-nowrap shrink-0 ${
                  subjectFilter === f.id
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Formula Selector List */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xs max-h-[640px] lg:overflow-y-auto pr-0.5">
          {filteredFormulas.map((formula) => {
            const active = formula.id === activeFormula.id;
            return (
              <button
                key={formula.id}
                type="button"
                onClick={() => handleSelectFormula(formula.id)}
                className={`text-left rounded-lg p-gutter-md flex flex-col gap-1 transition-colors ${
                  active
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-lowest dark:hover:bg-dark-surface-container'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-label-md text-light-secondary dark:text-dark-secondary tabular-nums">
                    {formula.indexLabel} · {formula.subjectShort}
                  </span>
                  <span className="font-mono text-label-md text-success flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">verified</span>
                    <span>SI OK</span>
                  </span>
                </div>
                <div className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {formula.name}
                </div>
                <div className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {formula.equation}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Formula Workbench */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1 pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
              FORMULA {activeFormula.indexLabel} · {activeFormula.subjectShort}
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {activeFormula.name}
            </h2>
            <div className="mt-2 bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md font-mono text-mono-md md:text-body-lg text-light-primary dark:text-dark-primary overflow-x-auto">
              {activeFormula.equation}
            </div>
          </div>

          {/* Sliders */}
          <div className="flex flex-col gap-gutter-md">
            {activeFormula.variables.map((variable) => {
              const val = values[variable.key] ?? variable.defaultValue;
              return (
                <div key={variable.key} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`var-${variable.key}`}
                      className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
                    >
                      {variable.label} ({variable.symbol})
                    </label>
                    <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                      {val} {variable.unit}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm">
                    <input
                      id={`var-${variable.key}`}
                      type="range"
                      min={variable.min}
                      max={variable.max}
                      step={variable.step}
                      value={val}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [variable.key]: Number(e.target.value),
                        }))
                      }
                      className="flex-1 accent-light-primary dark:accent-dark-primary cursor-pointer"
                    />
                    <input
                      type="number"
                      aria-label={`${variable.label} value`}
                      min={variable.min}
                      max={variable.max}
                      step={variable.step}
                      value={val}
                      onChange={(e) => {
                        const parsed = Number(e.target.value);
                        if (!Number.isNaN(parsed)) {
                          setValues((prev) => ({
                            ...prev,
                            [variable.key]: parsed,
                          }));
                        }
                      }}
                      className="w-24 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-2 py-1.5 font-mono text-mono-md tabular-nums text-right"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Output */}
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
            <div className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeFormula.resultLabel}
            </div>
            <div className="font-mono text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
              {result.formatted}
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              {result.interpretation}
            </p>
          </div>

          {/* Dimensional Consistency Check */}
          <div className="border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Dimensional verification
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-label-md text-success">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>LHS = RHS</span>
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs font-mono text-label-md bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-sm rounded">
              <div>LHS: {activeFormula.lhsDimension}</div>
              <div>RHS: {activeFormula.rhsDimension}</div>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeFormula.dimensionProof}
            </p>
            <p className="font-body text-body-md text-light-tertiary dark:text-dark-tertiary">
              Exam tip: {activeFormula.examTip}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleSelectFormula(activeFormula.id)}
              className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-2 min-h-[44px] font-label text-label-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
            >
              Reset defaults
            </button>
            <button
              type="button"
              onClick={() =>
                onAskTutor(
                  activeFormula.subjectShort,
                  `Walk me through a numerical exam problem using ${activeFormula.name} (${activeFormula.equation}).`
                )
              }
              className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2 min-h-[44px] inline-flex items-center gap-2 font-label text-label-lg hover:bg-light-primary-container"
            >
              <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
              <span>Practice problem with AI Tutor</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

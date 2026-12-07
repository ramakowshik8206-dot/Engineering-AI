import React, { useState } from 'react';
import { PENDING_SUBJECTS } from '../data/subjects';
import { AppView, PendingSubjectSpec, SubjectCentre } from '../types';

interface MenuDrawerProps {
  open: boolean;
  currentView: AppView;
  theme: 'light' | 'dark';
  onClose: () => void;
  onNavigate: (view: AppView) => void;
  onToggleTheme: () => void;
  onOpenSyllabusModal: () => void;
}

export function MenuDrawer({
  open,
  currentView,
  theme,
  onClose,
  onNavigate,
  onToggleTheme,
  onOpenSyllabusModal,
}: MenuDrawerProps) {
  if (!open) return null;

  const links: { view: AppView; label: string; icon: string; desc: string }[] = [
    { view: 'home', label: 'Home & 9 Centres', icon: 'apps', desc: 'Subject studios & search' },
    { view: 'formula-lab', label: 'Formula Lab', icon: 'science', desc: '14 dimension-checked formulas' },
    { view: 'mock-exams', label: 'Mock Exams & Papers', icon: 'timer', desc: '50 papers & timed sprint' },
    { view: 'planner', label: 'Revision Planner', icon: 'calendar_month', desc: 'Schedule built to exam date' },
    { view: 'tutor', label: 'Ask AI Tutor', icon: 'auto_awesome', desc: 'Step-by-step derivations' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 w-full max-w-xs bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-l border-light-outline-variant dark:border-dark-outline-variant h-full flex flex-col justify-between p-gutter-md overflow-y-auto">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Navigation
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>

          <nav className="flex flex-col gap-gutter-xs">
            {links.map((item) => {
              const active = currentView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => {
                    onNavigate(item.view);
                    onClose();
                  }}
                  className={`w-full text-left rounded-lg p-gutter-sm min-h-[52px] flex items-center gap-gutter-sm border transition-colors ${
                    active
                      ? 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary'
                      : 'border-transparent hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px] shrink-0">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="font-title text-body-md font-semibold">{item.label}</div>
                    <div className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {item.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSyllabusModal();
            }}
            className="w-full text-left rounded-lg p-gutter-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-light-primary dark:hover:border-dark-primary flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary">
              upload_file
            </span>
            <div>
              <div className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface">
                Unlock Subjects 06–09
              </div>
              <div className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Upload or load syllabus
              </div>
            </div>
          </button>
        </div>

        <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
          <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
            Appearance
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-1.5 min-h-[40px] flex items-center gap-2 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
          >
            <span className="material-symbols-outlined text-[18px]">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}

interface AccountModalProps {
  open: boolean;
  theme: 'light' | 'dark';
  subjects: SubjectCentre[];
  revisedUnitIds: string[];
  completedMockCount: number;
  bestMockScore: number | null;
  onClose: () => void;
  onToggleTheme: () => void;
  onResetProgress: () => void;
}

export function AccountModal({
  open,
  theme,
  subjects,
  revisedUnitIds,
  completedMockCount,
  bestMockScore,
  onClose,
  onToggleTheme,
  onResetProgress,
}: AccountModalProps) {
  if (!open) return null;

  const totalUnits = subjects.reduce((sum, s) => sum + s.units.length, 0);
  const pct = totalUnits > 0 ? Math.round((revisedUnitIds.length / totalUnits) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md" role="dialog" aria-modal="true" aria-label="Student account">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-11 h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary inline-flex items-center justify-center font-headline text-title-lg">
              B
            </span>
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                B.Tech Student Workspace
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                SRM AI Engineering · Semester Study Progress
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant inline-flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <dl className="grid grid-cols-3 gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <dt className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Units Revised
            </dt>
            <dd className="font-title text-title-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
              {revisedUnitIds.length}/{totalUnits}
            </dd>
          </div>
          <div>
            <dt className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Readiness
            </dt>
            <dd className="font-title text-title-lg tabular-nums text-light-primary dark:text-dark-primary">
              {pct}%
            </dd>
          </div>
          <div>
            <dt className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Mocks Done
            </dt>
            <dd className="font-title text-title-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
              {completedMockCount}
              {bestMockScore !== null ? ` (${bestMockScore}%)` : ''}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between py-2 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Color theme
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-1.5 text-label-md font-semibold flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
              {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Local study data
            </span>
            <button
              type="button"
              onClick={onResetProgress}
              className="rounded-full border border-light-error/40 text-light-error dark:text-dark-error px-gutter-md py-1.5 text-label-md font-semibold hover:bg-light-error-container/30"
            >
              Reset progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SyllabusModalProps {
  open: boolean;
  unlockedSubjectIds: string[];
  onClose: () => void;
  onUnlockSubject: (spec: PendingSubjectSpec, rawSyllabus: string) => void;
}

export function SyllabusModal({
  open,
  unlockedSubjectIds,
  onClose,
  onUnlockSubject,
}: SyllabusModalProps) {
  const availablePending = PENDING_SUBJECTS.filter(
    (p) => !unlockedSubjectIds.includes(p.id)
  );
  const [selectedId, setSelectedId] = useState<string>(
    availablePending[0]?.id ?? PENDING_SUBJECTS[0].id
  );
  const activeSpec =
    availablePending.find((p) => p.id === selectedId) ?? availablePending[0];

  const [syllabusText, setSyllabusText] = useState<string>(
    activeSpec?.defaultSyllabusSample ?? ''
  );

  if (!open || !activeSpec) return null;

  const handleSelectSpec = (spec: PendingSubjectSpec) => {
    setSelectedId(spec.id);
    setSyllabusText(spec.defaultSyllabusSample);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.trim()) {
        setSyllabusText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!syllabusText.trim()) return;
    onUnlockSubject(activeSpec, syllabusText);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md" role="dialog" aria-modal="true" aria-label="Unlock pending subject studio">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
              06–09 · SYLLABUS UNLOCKER
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Unlock a pending study studio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant inline-flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-gutter-xs">
          {availablePending.map((spec) => (
            <button
              key={spec.id}
              type="button"
              onClick={() => handleSelectSpec(spec)}
              className={`rounded px-gutter-sm py-1.5 font-mono text-mono-md border ${
                spec.id === activeSpec.id
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              {spec.numberLabel} · {spec.title}
            </button>
          ))}
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Upload syllabus (.txt / .md) or edit unit outline below
          </span>
          <input
            type="file"
            accept=".txt,.md,.csv"
            onChange={handleFileUpload}
            className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant file:mr-3 file:rounded-full file:border file:border-light-outline-variant file:bg-light-surface-container-low file:px-3 file:py-1.5 file:text-label-md file:font-semibold"
          />
        </label>

        <textarea
          rows={6}
          value={syllabusText}
          onChange={(e) => setSyllabusText(e.target.value)}
          placeholder="Paste Unit 1–5 syllabus lines here..."
          className="w-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-sm font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
        />

        <div className="flex items-center justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-2 min-h-[44px] font-label text-label-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-lg py-2 min-h-[44px] font-label text-label-lg hover:bg-light-primary-container"
          >
            Unlock {activeSpec.title}
          </button>
        </div>
      </form>
    </div>
  );
}

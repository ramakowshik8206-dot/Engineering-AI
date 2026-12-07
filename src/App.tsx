import { useEffect, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import {
  AccountModal,
  MenuDrawer,
  SyllabusModal,
} from './components/DrawersAndModals';
import { FormulaLabView } from './components/FormulaLabView';
import { HomeView } from './components/HomeView';
import { MockExamsView } from './components/MockExamsView';
import { ConfidenceLevel, PlannerView } from './components/PlannerView';
import { SubjectStudioView } from './components/SubjectStudioView';
import { TutorView } from './components/TutorView';
import { SUBJECT_CENTRES } from './data/subjects';
import { AppView, PendingSubjectSpec, SubjectCentre } from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function defaultExamDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().slice(0, 10);
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('ds-ai');
  const [selectedFormulaId, setSelectedFormulaId] = useState<string | undefined>(
    undefined
  );
  const [tutorSeed, setTutorSeed] = useState<{
    subjectTitle?: string;
    prompt?: string;
  }>({});

  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    readStorage<'light' | 'dark'>('srm_theme', 'light')
  );
  const [revisedUnitIds, setRevisedUnitIds] = useState<string[]>(() =>
    readStorage<string[]>('srm_revised_units', [])
  );
  const [unlockedSubjects, setUnlockedSubjects] = useState<SubjectCentre[]>(() =>
    readStorage<SubjectCentre[]>('srm_unlocked_subjects', [])
  );
  const [examDate, setExamDate] = useState<string>(() =>
    readStorage<string>('srm_exam_date', defaultExamDateString())
  );
  const [dailyHours, setDailyHours] = useState<number>(() =>
    readStorage<number>('srm_daily_hours', 3)
  );
  const [confidenceMap, setConfidenceMap] = useState<
    Record<string, ConfidenceLevel>
  >(() => readStorage<Record<string, ConfidenceLevel>>('srm_confidence', {}));
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() =>
    readStorage<string[]>('srm_completed_tasks', [])
  );
  const [mockScores, setMockScores] = useState<number[]>(() =>
    readStorage<number[]>('srm_mock_scores', [])
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);

  const allSubjects = [...SUBJECT_CENTRES, ...unlockedSubjects];
  const activeSubject =
    allSubjects.find((s) => s.id === selectedSubjectId) ?? allSubjects[0];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('srm_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(
      'srm_revised_units',
      JSON.stringify(revisedUnitIds)
    );
  }, [revisedUnitIds]);

  useEffect(() => {
    window.localStorage.setItem(
      'srm_unlocked_subjects',
      JSON.stringify(unlockedSubjects)
    );
  }, [unlockedSubjects]);

  useEffect(() => {
    window.localStorage.setItem('srm_exam_date', JSON.stringify(examDate));
  }, [examDate]);

  useEffect(() => {
    window.localStorage.setItem('srm_daily_hours', JSON.stringify(dailyHours));
  }, [dailyHours]);

  useEffect(() => {
    window.localStorage.setItem(
      'srm_confidence',
      JSON.stringify(confidenceMap)
    );
  }, [confidenceMap]);

  useEffect(() => {
    window.localStorage.setItem(
      'srm_completed_tasks',
      JSON.stringify(completedTaskIds)
    );
  }, [completedTaskIds]);

  useEffect(() => {
    window.localStorage.setItem('srm_mock_scores', JSON.stringify(mockScores));
  }, [mockScores]);

  const navigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    navigate('subject');
  };

  const handleOpenFormula = (formulaId: string) => {
    setSelectedFormulaId(formulaId);
    navigate('formula-lab');
  };

  const handleAskTutor = (subjectTitle: string, prompt?: string) => {
    setTutorSeed({ subjectTitle, prompt });
    navigate('tutor');
  };

  const handleToggleUnitRevised = (unitId: string) => {
    setRevisedUnitIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const handleUnlockSubject = (
    spec: PendingSubjectSpec,
    rawSyllabus: string
  ) => {
    const lines = rawSyllabus
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const parsedUnits = (lines.length > 0 ? lines.slice(0, 5) : ['Unit 1: Core Foundations']).map(
      (line, idx) => ({
        id: `${spec.id}-u${idx + 1}`,
        unitNumber: idx + 1,
        title: line.replace(/^Unit\s*\d+\s*[:.-]\s*/i, ''),
        summary: `Custom syllabus unit imported for ${spec.title}.`,
        keyTopics: line
          .replace(/^Unit\s*\d+\s*[:.-]\s*/i, '')
          .split(/[,&]+/)
          .map((t) => t.trim())
          .filter(Boolean),
        sloTargets: [
          `Master core principles of ${line.replace(/^Unit\s*\d+\s*[:.-]\s*/i, '')}`,
        ],
        derivation: {
          title: 'Syllabus Concept Breakdown',
          steps: [
            {
              title: 'Imported Topic Focus',
              equation: line,
              note: 'Ask the AI Tutor for worked derivations and practice questions on this unit.',
            },
          ],
        },
        workedExample: {
          prompt: `Review key definitions and numerical problems for ${line}.`,
          solution: 'Open the AI Tutor with this unit selected to generate targeted practice questions.',
          answer: 'Ready for guided study',
        },
      })
    );

    const newCentre: SubjectCentre = {
      id: spec.id,
      code: spec.code,
      numberLabel: spec.numberLabel,
      status: 'full',
      title: spec.title,
      subtitle: `${parsedUnits.length} units · Unlocked from uploaded syllabus`,
      paperCount: 0,
      unitCount: parsedUnits.length,
      accentTone: 'secondary',
      overview: `Custom unlocked study studio for ${spec.title} (${spec.code}), parsed from your uploaded syllabus document.`,
      units: parsedUnits,
    };

    setUnlockedSubjects((prev) => [
      ...prev.filter((s) => s.id !== spec.id),
      newCentre,
    ]);
    setSelectedSubjectId(spec.id);
    navigate('subject');
  };

  const handleResetProgress = () => {
    setRevisedUnitIds([]);
    setCompletedTaskIds([]);
    setMockScores([]);
    setUnlockedSubjects([]);
    setConfidenceMap({});
    setAccountOpen(false);
  };

  const bestMockScore =
    mockScores.length > 0 ? Math.max(...mockScores) : null;

  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body min-h-screen flex flex-col">
      <AppHeader
        currentView={currentView}
        onNavigate={navigate}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main id="main" className="flex-1">
        {currentView === 'home' && (
          <HomeView
            subjects={allSubjects}
            selectedSubjectId={selectedSubjectId}
            revisedUnitIds={revisedUnitIds}
            unlockedSubjectIds={unlockedSubjects.map((s) => s.id)}
            onSelectSubject={handleSelectSubject}
            onNavigate={navigate}
            onOpenSyllabusModal={() => setSyllabusModalOpen(true)}
            onOpenFormula={handleOpenFormula}
          />
        )}

        {currentView === 'subject' && activeSubject && (
          <SubjectStudioView
            subject={activeSubject}
            revisedUnitIds={revisedUnitIds}
            onToggleUnitRevised={handleToggleUnitRevised}
            onBackHome={() => navigate('home')}
            onOpenFormula={handleOpenFormula}
            onAskTutor={handleAskTutor}
            onNavigate={navigate}
          />
        )}

        {currentView === 'formula-lab' && (
          <FormulaLabView
            initialFormulaId={selectedFormulaId}
            onBackHome={() => navigate('home')}
            onAskTutor={handleAskTutor}
          />
        )}

        {currentView === 'mock-exams' && (
          <MockExamsView
            onBackHome={() => navigate('home')}
            onRecordMockCompletion={(pct) =>
              setMockScores((prev) => [...prev, pct])
            }
          />
        )}

        {currentView === 'planner' && (
          <PlannerView
            subjects={allSubjects}
            examDate={examDate}
            dailyHours={dailyHours}
            confidenceMap={confidenceMap}
            completedTaskIds={completedTaskIds}
            revisedUnitIds={revisedUnitIds}
            onChangeExamDate={setExamDate}
            onChangeDailyHours={setDailyHours}
            onChangeConfidence={(subjectId, level) =>
              setConfidenceMap((prev) => ({ ...prev, [subjectId]: level }))
            }
            onToggleTask={(taskId) =>
              setCompletedTaskIds((prev) =>
                prev.includes(taskId)
                  ? prev.filter((id) => id !== taskId)
                  : [...prev, taskId]
              )
            }
            onSelectSubject={handleSelectSubject}
            onBackHome={() => navigate('home')}
          />
        )}

        {currentView === 'tutor' && (
          <TutorView
            subjects={allSubjects}
            initialSubjectTitle={tutorSeed.subjectTitle}
            initialPrompt={tutorSeed.prompt}
            onBackHome={() => navigate('home')}
          />
        )}
      </main>

      <footer className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-md md:px-gutter-lg py-gutter-md">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Independent study platform, not an official SRM publication.
          </p>
          <div className="flex items-center gap-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <button
              type="button"
              onClick={() => navigate('formula-lab')}
              className="hover:text-light-primary dark:hover:text-dark-primary"
            >
              Formula Lab
            </button>
            <button
              type="button"
              onClick={() => navigate('mock-exams')}
              className="hover:text-light-primary dark:hover:text-dark-primary"
            >
              Mock Exams
            </button>
            <button
              type="button"
              onClick={() => navigate('planner')}
              className="hover:text-light-primary dark:hover:text-dark-primary"
            >
              Planner
            </button>
          </div>
        </div>
      </footer>

      <MenuDrawer
        open={menuOpen}
        currentView={currentView}
        theme={theme}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenSyllabusModal={() => setSyllabusModalOpen(true)}
      />

      <AccountModal
        open={accountOpen}
        theme={theme}
        subjects={allSubjects}
        revisedUnitIds={revisedUnitIds}
        completedMockCount={mockScores.length}
        bestMockScore={bestMockScore}
        onClose={() => setAccountOpen(false)}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onResetProgress={handleResetProgress}
      />

      <SyllabusModal
        open={syllabusModalOpen}
        unlockedSubjectIds={unlockedSubjects.map((s) => s.id)}
        onClose={() => setSyllabusModalOpen(false)}
        onUnlockSubject={handleUnlockSubject}
      />
    </div>
  );
}

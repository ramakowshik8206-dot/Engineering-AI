export type AppView =
  | 'home'
  | 'subject'
  | 'formula-lab'
  | 'mock-exams'
  | 'planner'
  | 'tutor';

export type SubjectFilter = 'all' | 'full';

export interface DerivationStep {
  title: string;
  equation: string;
  note: string;
}

export interface StudyUnit {
  id: string;
  unitNumber: number;
  title: string;
  summary: string;
  keyTopics: string[];
  sloTargets: string[];
  derivation: {
    title: string;
    steps: DerivationStep[];
  };
  workedExample: {
    prompt: string;
    solution: string;
    answer: string;
  };
}

export interface SubjectCentre {
  id: string;
  code: string;
  numberLabel: string;
  status: 'full' | 'pending';
  title: string;
  subtitle: string;
  paperCount: number;
  unitCount: number;
  accentTone: 'primary' | 'secondary';
  overview: string;
  units: StudyUnit[];
  sources?: { title: string; category: string; takeaway: string }[];
}

export interface PendingSubjectSpec {
  id: string;
  code: string;
  numberLabel: string;
  title: string;
  defaultSyllabusSample: string;
}

export interface FormulaVariable {
  key: string;
  symbol: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface FormulaSpec {
  id: string;
  indexLabel: string;
  name: string;
  subjectId: string;
  subjectShort: string;
  equation: string;
  resultLabel: string;
  resultUnit: string;
  lhsDimension: string;
  rhsDimension: string;
  dimensionVerified: boolean;
  dimensionProof: string;
  examTip: string;
  variables: FormulaVariable[];
  compute: (values: Record<string, number>) => {
    numericValue: number;
    formatted: string;
    interpretation: string;
  };
}

export interface ModelPaper {
  id: string;
  subjectId: string;
  subjectTitle: string;
  paperCode: string;
  title: string;
  session: string;
  durationMinutes: number;
  maxMarks: number;
  difficulty: 'Core' | 'Standard' | 'Challenge';
  partA: { question: string; marks: number; solution: string }[];
  partB: { question: string; marks: number; markingScheme: string }[];
}

export interface MockQuestion {
  id: string;
  subjectId: string;
  subjectTitle: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  marks: number;
}

export interface PlannerTask {
  id: string;
  dayOffset: number;
  dateLabel: string;
  subjectId: string;
  subjectTitle: string;
  focusTopic: string;
  durationHours: number;
  completed: boolean;
}

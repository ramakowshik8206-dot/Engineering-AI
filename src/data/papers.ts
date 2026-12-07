import { MockQuestion, ModelPaper } from '../types';

const PAPER_SESSIONS = [
  'Nov 2025 End-Sem · Set A',
  'Nov 2025 End-Sem · Set B',
  'May 2025 End-Sem · Set A',
  'May 2025 End-Sem · Set B',
  'Nov 2024 End-Sem · Set A',
  'Nov 2024 Model Paper · Set C',
  'May 2024 End-Sem · Set A',
  'CT-1 & CT-2 Combined Bank',
  'CT-3 Full Syllabus Mock',
  'University Ranker Challenge',
];

const SUBJECT_PAPER_META: {
  subjectId: string;
  subjectTitle: string;
  code: string;
  partATemplate: { question: string; marks: number; solution: string }[];
  partBTemplate: { question: string; marks: number; markingScheme: string }[];
}[] = [
  {
    subjectId: 'ds-ai',
    subjectTitle: 'Data Science & AI',
    code: '21CSC201T',
    partATemplate: [
      { question: 'Distinguish between L₁ (Lasso) and L₂ (Ridge) regularization in linear models.', marks: 2, solution: 'L₁ adds λ∑|w_i| inducing sparse zero weights (feature selection); L₂ adds λ∑w_i² shrinking weights smoothly without zeroing them.' },
      { question: 'Calculate binary entropy H(p) when a decision tree split has p = 0.50.', marks: 2, solution: 'H(0.5) = −[0.5 log₂(0.5) + 0.5 log₂(0.5)] = −[−0.5 − 0.5] = 1.000 bit (maximum impurity).' },
    ],
    partBTemplate: [
      { question: 'Derive the Bias-Variance decomposition for squared error loss and explain how k-NN k-value shifts the trade-off.', marks: 16, markingScheme: 'Setup E[(y − f̂)²] (4m) · Expansion & noise isolation σ² (6m) · Bias² + Var interpretation for small vs large k (6m).' },
      { question: 'Formulate Scaled Dot-Product Attention(Q, K, V) and trace why √d_k scaling stabilizes gradients.', marks: 16, markingScheme: 'Q, K, V projections (4m) · Variance proof of dot product = d_k (6m) · Softmax saturation & multi-head concatenation (6m).' },
    ],
  },
  {
    subjectId: 'calc-la',
    subjectTitle: 'Calculus & Linear Algebra',
    code: '21MAB101T',
    partATemplate: [
      { question: 'State Cayley-Hamilton theorem and verify its trace/determinant form for a 2×2 matrix.', marks: 2, solution: 'Every square matrix satisfies its own characteristic equation: A² − tr(A)·A + det(A)·I = 0.' },
      { question: 'Write the condition for a second-order damped ODE to be critically damped.', marks: 2, solution: 'Damping ratio ζ = c / (2√(mk)) = 1, yielding repeated real characteristic roots.' },
    ],
    partBTemplate: [
      { question: 'Reduce the quadratic form Q = 3x² + 5y² + 3z² − 2xy + 2xz − 2yz to canonical form by orthogonal transformation.', marks: 16, markingScheme: 'Symmetric matrix A (3m) · Eigenvalues λ = 2, 3, 6 (5m) · Orthonormal modal matrix P (5m) · Canonical sum + rank/index/signature (3m).' },
      { question: 'Derive the Cartesian radius of curvature ρ = [1 + (y′)²]^(3/2) / |y″| and find the evolute of y² = 4ax.', marks: 16, markingScheme: 'dψ/ds derivation (6m) · Center of curvature (x̄, ȳ) for parabola (6m) · Eliminating parameter t to get 27ay² = 4(x − 2a)³ (4m).' },
    ],
  },
  {
    subjectId: 'em-quantum',
    subjectTitle: 'Electromagnetics & Quantum',
    code: '21PYB102J',
    partATemplate: [
      { question: 'Why did Maxwell introduce displacement current I_d = ε₀ dΦ_E/dt into Ampère’s law?', marks: 2, solution: 'To satisfy charge continuity ∇·J + ∂ρ/∂t = 0 across time-varying capacitor gaps where conduction current is zero.' },
      { question: 'State the physical meaning of |ψ(x, t)|² in Born’s quantum interpretation.', marks: 2, solution: '|ψ(x, t)|² dx represents the probability of locating the particle within interval [x, x + dx] at time t.' },
    ],
    partBTemplate: [
      { question: 'Derive the free-space electromagnetic wave equation for E and B from Maxwell’s equations and compute c = 1/√(μ₀ε₀).', marks: 16, markingScheme: 'Four Maxwell equations in vacuum (4m) · Curl-of-curl identity (6m) · Wave velocity c ≈ 3×10⁸ m/s & transverse orthogonality (6m).' },
      { question: 'Solve the 1D time-independent Schrödinger equation for a particle in an infinite potential well of width L.', marks: 16, markingScheme: 'Schrödinger ODE inside/outside well (4m) · Boundary conditions ψ(0)=ψ(L)=0 (4m) · Normalization √(2/L) & E_n = n²h²/(8mL²) (8m).' },
    ],
  },
  {
    subjectId: 'eee',
    subjectTitle: 'Electronics & Electrical Engg.',
    code: '21EES101T',
    partATemplate: [
      { question: 'State the condition for maximum efficiency in a single-phase transformer.', marks: 2, solution: 'Maximum efficiency occurs when variable copper loss (I²R) equals constant iron/core loss (P_i).' },
      { question: 'Simplify the Boolean expression F = A·B + A·B̄ + Ā·B using K-Map or Boolean laws.', marks: 2, solution: 'A(B + B̄) + ĀB = A + ĀB = A + B.' },
    ],
    partBTemplate: [
      { question: 'Derive the Maximum Power Transfer theorem for a DC network and determine efficiency at peak load power.', marks: 16, markingScheme: 'Thevenin equivalent setup (4m) · Calculus maximization dP_L/dR_L = 0 yielding R_L = R_th (8m) · P_max = V_th²/(4R_th) and η = 50% (4m).' },
      { question: 'Minimize F(A, B, C, D) = ∑m(0, 1, 2, 5, 8, 9, 10) + d(4, 12) using a 4-variable Karnaugh Map and realize with NAND gates.', marks: 16, markingScheme: 'K-Map plotting with don’t-cares (4m) · Prime implicants grouping (6m) · Minimal SOP & two-level NAND realization (6m).' },
    ],
  },
  {
    subjectId: 'english',
    subjectTitle: 'Professional English',
    code: '21LEH101T',
    partATemplate: [
      { question: 'Differentiate between the Results and Discussion sections in an IMRD engineering paper.', marks: 2, solution: 'Results present objective measured data and statistics without speculation; Discussion interprets meaning, anomalies, and limitations.' },
      { question: 'Define Anupalabdhi among the Six Pramāṇas with an engineering debugging example.', marks: 2, solution: 'Valid cognition of non-existence under observable conditions—e.g., confirming zero packet loss on a monitored link.' },
    ],
    partBTemplate: [
      { question: 'Analyze how Nyāya’s Six Pramāṇas validate an empirical engineering study alongside modern peer-review standards.', marks: 16, markingScheme: 'Definitions of all 6 Pramāṇas (6m) · Mapping Pratyakṣa/Anumāna/Śabda to lab testing & citations (6m) · Concrete case example (4m).' },
      { question: 'Draft an Assertion-Evidence 5-slide architecture and BLUF executive memo proposing a campus solar microgrid upgrade.', marks: 16, markingScheme: 'BLUF memo structure with quantified ROI (8m) · 5 assertion-headline slide outlines with visual specs (8m).' },
    ],
  },
];

export const MODEL_PAPERS: ModelPaper[] = SUBJECT_PAPER_META.flatMap((meta) =>
  PAPER_SESSIONS.map((session, idx) => ({
    id: `${meta.subjectId}-paper-${idx + 1}`,
    subjectId: meta.subjectId,
    subjectTitle: meta.subjectTitle,
    paperCode: `${meta.code}-${String(idx + 1).padStart(2, '0')}`,
    title: `${meta.subjectTitle} · ${session}`,
    session,
    durationMinutes: idx >= 7 && idx <= 8 ? 90 : 180,
    maxMarks: idx >= 7 && idx <= 8 ? 50 : 100,
    difficulty: idx === 9 ? 'Challenge' : idx >= 5 ? 'Standard' : 'Core',
    partA: meta.partATemplate,
    partB: meta.partBTemplate,
  }))
);

export const MOCK_QUESTIONS: MockQuestion[] = [
  {
    id: 'mq-1',
    subjectId: 'ds-ai',
    subjectTitle: 'Data Science & AI',
    prompt: 'In Ridge regression J(w) = ‖Xw − y‖₂² + λ‖w‖₂², what happens as λ → ∞?',
    options: [
      'Weights shrink toward 0, increasing bias and decreasing variance',
      'Weights become sparse with exact zeros, lowering bias',
      'Model variance increases monotonically toward overfitting',
      'Learning rate η automatically doubles per epoch',
    ],
    correctIndex: 0,
    explanation: 'Large L₂ penalty λ forces weight magnitudes toward zero (without exact sparsity), flattening the hypothesis and raising bias while suppressing variance.',
    marks: 2,
  },
  {
    id: 'mq-2',
    subjectId: 'ds-ai',
    subjectTitle: 'Data Science & AI',
    prompt: 'Which classification metric is the harmonic mean of Precision (P) and Recall (R)?',
    options: ['ROC-AUC', 'F₁ Score', 'Matthews Correlation', 'Log-Loss'],
    correctIndex: 1,
    explanation: 'F₁ = 2·P·R / (P + R) penalizes extreme gaps between precision and recall.',
    marks: 2,
  },
  {
    id: 'mq-3',
    subjectId: 'calc-la',
    subjectTitle: 'Calculus & Linear Algebra',
    prompt: 'For a 2×2 matrix A with trace 9 and determinant 14, what are its eigenvalues?',
    options: ['λ = 1, 14', 'λ = 2, 7', 'λ = 3, 6', 'λ = −2, −7'],
    correctIndex: 1,
    explanation: 'λ₁ + λ₂ = 9 and λ₁·λ₂ = 14 uniquely gives 2 and 7.',
    marks: 2,
  },
  {
    id: 'mq-4',
    subjectId: 'calc-la',
    subjectTitle: 'Calculus & Linear Algebra',
    prompt: 'At a point of inflection on y = f(x) where y″ = 0, the radius of curvature ρ:',
    options: ['Equals 0', 'Equals 1', 'Approaches ∞ (locally straight)', 'Becomes imaginary'],
    correctIndex: 2,
    explanation: 'Since ρ = [1 + (y′)²]^(3/2) / |y″|, y″ → 0 sends ρ → ∞ (zero curvature).',
    marks: 2,
  },
  {
    id: 'mq-5',
    subjectId: 'em-quantum',
    subjectTitle: 'Electromagnetics & Quantum',
    prompt: 'In a vacuum, what is the speed of propagation of electromagnetic waves predicted by Maxwell’s equations?',
    options: ['√(μ₀ε₀)', '1 / (μ₀ε₀)', '1 / √(μ₀ε₀)', 'μ₀ / ε₀'],
    correctIndex: 2,
    explanation: 'From ∇²E = μ₀ε₀ ∂²E/∂t², wave velocity v = 1/√(μ₀ε₀) ≈ 2.998 × 10⁸ m/s.',
    marks: 2,
  },
  {
    id: 'mq-6',
    subjectId: 'em-quantum',
    subjectTitle: 'Electromagnetics & Quantum',
    prompt: 'For a particle in a 1D infinite potential well of width L, how does ground-state energy E₁ scale with L?',
    options: ['Proportional to L', 'Proportional to 1/L', 'Proportional to 1/L²', 'Independent of L'],
    correctIndex: 2,
    explanation: 'E_n = n²h² / (8mL²), so confining a particle to half the width quadruples E₁.',
    marks: 2,
  },
  {
    id: 'mq-7',
    subjectId: 'eee',
    subjectTitle: 'Electronics & Electrical Engg.',
    prompt: 'A step-down transformer has N₁ = 1000 turns, N₂ = 100 turns, and V₁ = 230 V. Ignoring losses, what is V₂?',
    options: ['2300 V', '23.0 V', '115 V', '2.30 V'],
    correctIndex: 1,
    explanation: 'V₂ = V₁ · (N₂/N₁) = 230 × (100/1000) = 23.0 V.',
    marks: 2,
  },
  {
    id: 'mq-8',
    subjectId: 'eee',
    subjectTitle: 'Electronics & Electrical Engg.',
    prompt: 'In an RC charging circuit, after elapsed time t = 1τ (where τ = RC), the capacitor voltage reaches:',
    options: ['36.8% of V_s', '50.0% of V_s', '63.2% of V_s', '99.3% of V_s'],
    correctIndex: 2,
    explanation: 'v_C(τ) = V_s(1 − e⁻¹) ≈ 0.6321 V_s.',
    marks: 2,
  },
  {
    id: 'mq-9',
    subjectId: 'eee',
    subjectTitle: 'Electronics & Electrical Engg.',
    prompt: 'A quad (group of 4 adjacent 1s) in a 4-variable Karnaugh Map eliminates how many literals?',
    options: ['1 literal', '2 literals', '3 literals', '4 literals'],
    correctIndex: 1,
    explanation: 'Grouping 2ᵏ = 4 cells eliminates k = 2 variables, leaving 4 − 2 = 2 literals in the product term.',
    marks: 2,
  },
  {
    id: 'mq-10',
    subjectId: 'english',
    subjectTitle: 'Professional English',
    prompt: 'Among the Six Pramāṇas, which corresponds to valid knowledge inferred from non-existence (e.g., confirming zero defect presence)?',
    options: ['Pratyakṣa', 'Upamāna', 'Arthāpatti', 'Anupalabdhi'],
    correctIndex: 3,
    explanation: 'Anupalabdhi literally means non-apprehension—establishing the absence of an object under conditions where it would be perceived if present.',
    marks: 2,
  },
];

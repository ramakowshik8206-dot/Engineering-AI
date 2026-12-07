import { FormulaSpec } from '../types';

export const FORMULAS: FormulaSpec[] = [
  {
    id: 'bayes-posterior',
    indexLabel: '01',
    name: 'Bayes Posterior Probability',
    subjectId: 'ds-ai',
    subjectShort: 'Data Science & AI',
    equation: 'P(H|E) = [P(E|H) · P(H)] / [P(E|H)·P(H) + P(E|¬H)·(1 − P(H))]',
    resultLabel: 'Posterior P(H|E)',
    resultUnit: 'prob. (0–1)',
    lhsDimension: '[1] Dimensionless',
    rhsDimension: '([1] · [1]) / [1] = [1]',
    dimensionVerified: true,
    dimensionProof: 'All probabilities are ratios of event counts to sample space size, so numerator and denominator are dimensionless [M⁰ L⁰ T⁰].',
    examTip: 'Always check whether the false positive rate P(E|¬H) is given rather than specificity 1 − P(E|¬H).',
    variables: [
      { key: 'prior', symbol: 'P(H)', label: 'Prior probability', unit: 'ratio', min: 0.01, max: 0.99, step: 0.01, defaultValue: 0.08 },
      { key: 'likelihood', symbol: 'P(E|H)', label: 'True positive rate', unit: 'ratio', min: 0.05, max: 0.99, step: 0.01, defaultValue: 0.92 },
      { key: 'falsePos', symbol: 'P(E|¬H)', label: 'False positive rate', unit: 'ratio', min: 0.01, max: 0.95, step: 0.01, defaultValue: 0.05 },
    ],
    compute: (v) => {
      const num = v.likelihood * v.prior;
      const den = num + v.falsePos * (1 - v.prior);
      const val = den > 0 ? num / den : 0;
      return {
        numericValue: val,
        formatted: `${(val * 100).toFixed(2)}% (${val.toFixed(4)})`,
        interpretation: val >= 0.5 ? 'Evidence shifts belief above the 50% decision threshold.' : 'Low base rate keeps posterior below 50% despite positive evidence.',
      };
    },
  },
  {
    id: 'shannon-entropy',
    indexLabel: '02',
    name: 'Binary Shannon Entropy',
    subjectId: 'ds-ai',
    subjectShort: 'Data Science & AI',
    equation: 'H(p) = −[p·log₂(p) + (1 − p)·log₂(1 − p)]',
    resultLabel: 'Entropy H(p)',
    resultUnit: 'bits',
    lhsDimension: '[1] (bits)',
    rhsDimension: '[1] · log₂([1]) = [1]',
    dimensionVerified: true,
    dimensionProof: 'Information entropy measures bit uncertainty on probability ratios; log₂(p) takes a dimensionless argument.',
    examTip: 'Maximum entropy H = 1.000 bit occurs at p = 0.50 (maximum node impurity in ID3/CART decision trees).',
    variables: [
      { key: 'p', symbol: 'p', label: 'Positive class fraction', unit: 'ratio', min: 0.01, max: 0.99, step: 0.01, defaultValue: 0.35 },
    ],
    compute: (v) => {
      const p = Math.min(0.9999, Math.max(0.0001, v.p));
      const h = -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
      return {
        numericValue: h,
        formatted: `${h.toFixed(4)} bits`,
        interpretation: h > 0.9 ? 'High impurity split — strong candidate for further branching.' : 'Low impurity — node is relatively homogeneous.',
      };
    },
  },
  {
    id: 'gradient-descent',
    indexLabel: '03',
    name: 'Gradient Descent Step',
    subjectId: 'ds-ai',
    subjectShort: 'Data Science & AI',
    equation: 'θₜ₊₁ = θₜ − η · ∇J(θₜ)',
    resultLabel: 'Updated Parameter θₜ₊₁',
    resultUnit: 'units of θ',
    lhsDimension: '[Θ]',
    rhsDimension: '[Θ] − ([Θ² / J] · [J / Θ]) = [Θ]',
    dimensionVerified: true,
    dimensionProof: 'For dimensional consistency, learning rate η carries units [Θ² / Loss] when ∇J has units [Loss / Θ], keeping Δθ in [Θ].',
    examTip: 'If η > 2 / L (where L is Lipschitz smoothness), gradient steps overshoot and diverge.',
    variables: [
      { key: 'theta', symbol: 'θₜ', label: 'Current weight', unit: 'unit', min: -10, max: 10, step: 0.1, defaultValue: 2.4 },
      { key: 'eta', symbol: 'η', label: 'Learning rate', unit: 'step', min: 0.001, max: 0.5, step: 0.005, defaultValue: 0.05 },
      { key: 'grad', symbol: '∇J', label: 'Loss gradient', unit: 'dJ/dθ', min: -20, max: 20, step: 0.2, defaultValue: 6.0 },
    ],
    compute: (v) => {
      const next = v.theta - v.eta * v.grad;
      const delta = -v.eta * v.grad;
      return {
        numericValue: next,
        formatted: `${next.toFixed(4)} (Δ = ${delta >= 0 ? '+' : ''}${delta.toFixed(4)})`,
        interpretation: Math.abs(delta) > 1 ? 'Large update magnitude; consider decaying η.' : 'Controlled descent step toward local minimum.',
      };
    },
  },
  {
    id: 'f1-score',
    indexLabel: '04',
    name: 'Harmonic F₁ Classification Score',
    subjectId: 'ds-ai',
    subjectShort: 'Data Science & AI',
    equation: 'F₁ = 2 · (P · R) / (P + R)',
    resultLabel: 'F₁ Score',
    resultUnit: 'ratio (0–1)',
    lhsDimension: '[1] Dimensionless',
    rhsDimension: '([1] · [1]) / ([1] + [1]) = [1]',
    dimensionVerified: true,
    dimensionProof: 'Precision P and Recall R are both dimensionless ratios; their harmonic mean preserves unitless scaling in [0, 1].',
    examTip: 'Use F₁ instead of accuracy on imbalanced datasets (e.g., fraud or anomaly detection).',
    variables: [
      { key: 'precision', symbol: 'P', label: 'Precision', unit: 'ratio', min: 0.05, max: 1, step: 0.01, defaultValue: 0.86 },
      { key: 'recall', symbol: 'R', label: 'Recall', unit: 'ratio', min: 0.05, max: 1, step: 0.01, defaultValue: 0.74 },
    ],
    compute: (v) => {
      const f1 = (2 * v.precision * v.recall) / (v.precision + v.recall);
      return {
        numericValue: f1,
        formatted: `${f1.toFixed(4)} (${(f1 * 100).toFixed(1)}%)`,
        interpretation: Math.abs(v.precision - v.recall) > 0.2 ? 'Large gap between P and R pulls F₁ toward the lower metric.' : 'Balanced precision-recall trade-off.',
      };
    },
  },
  {
    id: 'eigen-trace-det',
    indexLabel: '05',
    name: '2×2 Matrix Eigenvalue Solver',
    subjectId: 'calc-la',
    subjectShort: 'Calculus & Linear Algebra',
    equation: 'λ = [tr(A) ± √(tr(A)² − 4·det(A))] / 2',
    resultLabel: 'Dominant Eigenvalue λ₁',
    resultUnit: 'scalar',
    lhsDimension: '[A]',
    rhsDimension: '[A] ± √([A]² − [A]²) = [A]',
    dimensionVerified: true,
    dimensionProof: 'Trace tr(A) has the linear scale of matrix entries [A] and det(A) has scale [A]², so √(tr² − 4·det) matches [A].',
    examTip: 'Verify your eigenvalues quickly on exams: λ₁ + λ₂ = tr(A) and λ₁·λ₂ = det(A).',
    variables: [
      { key: 'trace', symbol: 'tr(A)', label: 'Matrix trace (a + d)', unit: 'scalar', min: -20, max: 20, step: 0.5, defaultValue: 7 },
      { key: 'det', symbol: 'det(A)', label: 'Determinant (ad − bc)', unit: 'scalar²', min: -30, max: 40, step: 0.5, defaultValue: 10 },
    ],
    compute: (v) => {
      const disc = v.trace * v.trace - 4 * v.det;
      if (disc < 0) {
        const real = v.trace / 2;
        const imag = Math.sqrt(-disc) / 2;
        return {
          numericValue: real,
          formatted: `${real.toFixed(2)} ± ${imag.toFixed(2)}i`,
          interpretation: 'Negative discriminant yields complex conjugate eigenvalues (rotational/oscillatory system).',
        };
      }
      const l1 = (v.trace + Math.sqrt(disc)) / 2;
      const l2 = (v.trace - Math.sqrt(disc)) / 2;
      return {
        numericValue: l1,
        formatted: `λ₁ = ${l1.toFixed(3)}, λ₂ = ${l2.toFixed(3)}`,
        interpretation: l1 > 0 && l2 > 0 ? 'Positive definite real spectrum.' : 'Mixed or non-positive real eigenvalues.',
      };
    },
  },
  {
    id: 'curvature-radius',
    indexLabel: '06',
    name: 'Radius of Curvature',
    subjectId: 'calc-la',
    subjectShort: 'Calculus & Linear Algebra',
    equation: 'ρ = [1 + (y′)²]^(3/2) / |y″|',
    resultLabel: 'Radius ρ',
    resultUnit: 'm',
    lhsDimension: '[L]',
    rhsDimension: '([1] + [1]²)^(3/2) / [L⁻¹] = [L]',
    dimensionVerified: true,
    dimensionProof: 'First derivative y′ = dy/dx is [L/L] = [1], while second derivative y″ = d²y/dx² has dimension [L⁻¹], so 1/|y″| yields [L].',
    examTip: 'At a point of inflection, y″ = 0 and the radius of curvature approaches infinity (locally straight line).',
    variables: [
      { key: 'yp', symbol: 'y′', label: 'First derivative dy/dx', unit: 'slope', min: -5, max: 5, step: 0.1, defaultValue: 0.5 },
      { key: 'ypp', symbol: 'y″', label: 'Second derivative d²y/dx²', unit: 'm⁻¹', min: 0.05, max: 5, step: 0.05, defaultValue: 0.4 },
    ],
    compute: (v) => {
      const rho = Math.pow(1 + v.yp * v.yp, 1.5) / Math.abs(v.ypp);
      return {
        numericValue: rho,
        formatted: `${rho.toFixed(3)} m`,
        interpretation: `Curvature κ = 1/ρ = ${(1 / rho).toFixed(3)} m⁻¹.`,
      };
    },
  },
  {
    id: 'ode-damped',
    indexLabel: '07',
    name: 'Second-Order Damping Ratio',
    subjectId: 'calc-la',
    subjectShort: 'Calculus & Linear Algebra',
    equation: 'ζ = c / (2·√(m·k))',
    resultLabel: 'Damping Ratio ζ',
    resultUnit: 'dimensionless',
    lhsDimension: '[1] Dimensionless',
    rhsDimension: '[M T⁻¹] / √([M] · [M T⁻²]) = [M T⁻¹] / [M T⁻¹] = [1]',
    dimensionVerified: true,
    dimensionProof: 'Damping coefficient c [N·s/m = M T⁻¹] divided by 2√(m·k) [M^(1/2)·(M T⁻²)^(1/2) = M T⁻¹] cancels completely.',
    examTip: 'ζ < 1 underdamped (oscillatory), ζ = 1 critically damped (fastest non-oscillating return), ζ > 1 overdamped.',
    variables: [
      { key: 'c', symbol: 'c', label: 'Damping coefficient', unit: 'N·s/m', min: 1, max: 100, step: 1, defaultValue: 18 },
      { key: 'm', symbol: 'm', label: 'Mass', unit: 'kg', min: 0.5, max: 20, step: 0.5, defaultValue: 2 },
      { key: 'k', symbol: 'k', label: 'Spring stiffness', unit: 'N/m', min: 5, max: 200, step: 5, defaultValue: 50 },
    ],
    compute: (v) => {
      const zeta = v.c / (2 * Math.sqrt(v.m * v.k));
      const regime = Math.abs(zeta - 1) < 0.03 ? 'Critically damped' : zeta < 1 ? 'Underdamped' : 'Overdamped';
      return {
        numericValue: zeta,
        formatted: `${zeta.toFixed(3)} (${regime})`,
        interpretation: `Natural frequency ωₙ = ${Math.sqrt(v.k / v.m).toFixed(2)} rad/s.`,
      };
    },
  },
  {
    id: 'gauss-flux',
    indexLabel: '08',
    name: "Gauss's Law Electric Flux",
    subjectId: 'em-quantum',
    subjectShort: 'Electromagnetics & Quantum',
    equation: 'Φ_E = Q_enc / ε₀',
    resultLabel: 'Total Flux Φ_E',
    resultUnit: 'N·m²/C',
    lhsDimension: '[M¹ L³ T⁻³ I⁻¹]',
    rhsDimension: '[I¹ T¹] / [M⁻¹ L⁻³ T⁴ I²] = [M¹ L³ T⁻³ I⁻¹]',
    dimensionVerified: true,
    dimensionProof: 'Charge Q [I·T] divided by permittivity ε₀ [M⁻¹ L⁻³ T⁴ I²] gives [M L³ T⁻³ I⁻¹], matching E·A = (F/Q)·A.',
    examTip: 'Flux depends ONLY on enclosed charge Q_enc, independent of the shape or radius of the Gaussian surface.',
    variables: [
      { key: 'qNano', symbol: 'Q_enc', label: 'Enclosed charge', unit: 'nC', min: -50, max: 50, step: 0.5, defaultValue: 8.85 },
    ],
    compute: (v) => {
      const eps0 = 8.854e-12;
      const flux = (v.qNano * 1e-9) / eps0;
      return {
        numericValue: flux,
        formatted: `${flux.toFixed(1)} N·m²/C`,
        interpretation: flux >= 0 ? 'Net outward electric flux lines.' : 'Net inward electric flux toward enclosed negative charge.',
      };
    },
  },
  {
    id: 'maxwell-displacement',
    indexLabel: '09',
    name: 'Maxwell Displacement Current',
    subjectId: 'em-quantum',
    subjectShort: 'Electromagnetics & Quantum',
    equation: 'I_d = ε₀ · A · (dE/dt)',
    resultLabel: 'Displacement Current I_d',
    resultUnit: 'A',
    lhsDimension: '[I]',
    rhsDimension: '[M⁻¹ L⁻³ T⁴ I²] · [L²] · [M L T⁻⁴ I⁻¹] = [I]',
    dimensionVerified: true,
    dimensionProof: 'Since E has dimensions [M L T⁻³ I⁻¹], dE/dt is [M L T⁻⁴ I⁻¹]. Multiplying by ε₀·A yields pure current [I].',
    examTip: 'Inside a charging parallel-plate capacitor, displacement current I_d equals the conduction current I_c in the leads.',
    variables: [
      { key: 'areaCm2', symbol: 'A', label: 'Plate area', unit: 'cm²', min: 1, max: 500, step: 1, defaultValue: 120 },
      { key: 'dEdt', symbol: 'dE/dt', label: 'Field rate of change', unit: 'MV/(m·s)', min: 0.1, max: 100, step: 0.5, defaultValue: 15 },
    ],
    compute: (v) => {
      const eps0 = 8.854e-12;
      const areaM2 = v.areaCm2 * 1e-4;
      const rate = v.dEdt * 1e6;
      const id = eps0 * areaM2 * rate;
      return {
        numericValue: id,
        formatted: `${(id * 1e6).toFixed(3)} µA`,
        interpretation: 'Sustains magnetic field continuity across the dielectric gap.',
      };
    },
  },
  {
    id: 'de-broglie',
    indexLabel: '10',
    name: 'de Broglie Matter Wavelength',
    subjectId: 'em-quantum',
    subjectShort: 'Electromagnetics & Quantum',
    equation: 'λ = h / √(2 · m_e · e · V)',
    resultLabel: 'Wavelength λ',
    resultUnit: 'nm',
    lhsDimension: '[L]',
    rhsDimension: '[M L² T⁻¹] / √([M] · [M L² T⁻²]) = [L]',
    dimensionVerified: true,
    dimensionProof: 'Planck constant h [J·s = M L² T⁻¹] divided by momentum p = √(2 m_e eV) [M L T⁻¹] yields pure length [L].',
    examTip: 'For quick non-relativistic electron problems, λ ≈ 1.227 / √V nm.',
    variables: [
      { key: 'voltage', symbol: 'V', label: 'Accelerating potential', unit: 'V', min: 10, max: 5000, step: 10, defaultValue: 150 },
    ],
    compute: (v) => {
      const h = 6.626e-34;
      const me = 9.109e-31;
      const e = 1.602e-19;
      const lambdaM = h / Math.sqrt(2 * me * e * v.voltage);
      const lambdaNm = lambdaM * 1e9;
      return {
        numericValue: lambdaNm,
        formatted: `${lambdaNm.toFixed(4)} nm`,
        interpretation: lambdaNm < 0.2 ? 'Comparable to atomic lattice spacing — strong electron diffraction.' : 'Sub-nanometer matter wave.',
      };
    },
  },
  {
    id: 'kvl-rc-tau',
    indexLabel: '11',
    name: 'RC Transient Time Constant',
    subjectId: 'eee',
    subjectShort: 'Electronics & Electrical Engg.',
    equation: 'τ = R · C  |  v_C(t) = V_s · (1 − e^(−t/τ))',
    resultLabel: 'Time Constant τ',
    resultUnit: 'ms',
    lhsDimension: '[T]',
    rhsDimension: '[M L² T⁻³ I⁻²] · [M⁻¹ L⁻² T⁴ I²] = [T]',
    dimensionVerified: true,
    dimensionProof: 'Resistance R [V/I] multiplied by Capacitance C [Q/V = I·T/V] cancels V and I, leaving exact time [T].',
    examTip: 'Capacitor reaches 63.2% of V_s at t = 1τ and 99.3% (steady state) at t = 5τ.',
    variables: [
      { key: 'rKohm', symbol: 'R', label: 'Series resistance', unit: 'kΩ', min: 0.5, max: 100, step: 0.5, defaultValue: 10 },
      { key: 'cUf', symbol: 'C', label: 'Capacitance', unit: 'µF', min: 0.1, max: 100, step: 0.5, defaultValue: 4.7 },
      { key: 'vs', symbol: 'V_s', label: 'Source voltage', unit: 'V', min: 1, max: 24, step: 0.5, defaultValue: 5 },
    ],
    compute: (v) => {
      const tauMs = v.rKohm * 1e3 * (v.cUf * 1e-6) * 1e3;
      const vAtOneTau = v.vs * (1 - Math.exp(-1));
      return {
        numericValue: tauMs,
        formatted: `τ = ${tauMs.toFixed(2)} ms`,
        interpretation: `At t = τ, capacitor charges to ${vAtOneTau.toFixed(2)} V (63.2% of ${v.vs} V).`,
      };
    },
  },
  {
    id: 'transformer-emf',
    indexLabel: '12',
    name: 'Ideal Transformer Voltage & Turns',
    subjectId: 'eee',
    subjectShort: 'Electronics & Electrical Engg.',
    equation: 'V₂ = V₁ · (N₂ / N₁)  |  E₁ = 4.44 · f · N₁ · Φ_m',
    resultLabel: 'Secondary Voltage V₂',
    resultUnit: 'V (RMS)',
    lhsDimension: '[M¹ L² T⁻³ I⁻¹]',
    rhsDimension: '[M¹ L² T⁻³ I⁻¹] · ([1] / [1]) = [M¹ L² T⁻³ I⁻¹]',
    dimensionVerified: true,
    dimensionProof: 'Turns ratio N₂/N₁ is dimensionless; also in E = 4.44·f·N·Φ_m, frequency [T⁻¹] × Weber [M L² T⁻² I⁻¹] gives Volts.',
    examTip: 'An ideal transformer conserves apparent power: V₁·I₁ = V₂·I₂.',
    variables: [
      { key: 'v1', symbol: 'V₁', label: 'Primary voltage', unit: 'V', min: 12, max: 440, step: 1, defaultValue: 230 },
      { key: 'n1', symbol: 'N₁', label: 'Primary turns', unit: 'turns', min: 50, max: 2000, step: 10, defaultValue: 1000 },
      { key: 'n2', symbol: 'N₂', label: 'Secondary turns', unit: 'turns', min: 10, max: 2000, step: 10, defaultValue: 100 },
    ],
    compute: (v) => {
      const v2 = v.v1 * (v.n2 / v.n1);
      const mode = v.n2 > v.n1 ? 'Step-up' : v.n2 < v.n1 ? 'Step-down' : 'Isolation 1:1';
      return {
        numericValue: v2,
        formatted: `${v2.toFixed(2)} V (${mode})`,
        interpretation: `Transformation ratio k = N₂/N₁ = ${(v.n2 / v.n1).toFixed(3)}.`,
      };
    },
  },
  {
    id: 'pv-fill-factor',
    indexLabel: '13',
    name: 'Solar PV Fill Factor & Power',
    subjectId: 'eee',
    subjectShort: 'Electronics & Electrical Engg.',
    equation: 'FF = P_max / (V_oc · I_sc)',
    resultLabel: 'Fill Factor FF',
    resultUnit: 'ratio (0–1)',
    lhsDimension: '[1] Dimensionless',
    rhsDimension: '[M L² T⁻³] / ([M L² T⁻³ I⁻¹] · [I]) = [1]',
    dimensionVerified: true,
    dimensionProof: 'Maximum power P_max [W] divided by V_oc·I_sc [V·A = W] is an exact dimensionless quality ratio.',
    examTip: 'Commercial silicon PV cells typically exhibit FF between 0.72 and 0.82.',
    variables: [
      { key: 'pmax', symbol: 'P_max', label: 'Max output power', unit: 'W', min: 1, max: 450, step: 1, defaultValue: 265 },
      { key: 'voc', symbol: 'V_oc', label: 'Open-circuit voltage', unit: 'V', min: 5, max: 60, step: 0.5, defaultValue: 42 },
      { key: 'isc', symbol: 'I_sc', label: 'Short-circuit current', unit: 'A', min: 0.5, max: 15, step: 0.1, defaultValue: 8.2 },
    ],
    compute: (v) => {
      const ff = v.pmax / (v.voc * v.isc);
      return {
        numericValue: ff,
        formatted: `${ff.toFixed(3)} (${(ff * 100).toFixed(1)}%)`,
        interpretation: ff > 0.85 ? 'Check inputs: P_max cannot exceed V_oc · I_sc in real PV cells.' : ff >= 0.7 ? 'Healthy low-series-resistance PV cell characteristic.' : 'Degraded fill factor (high series or low shunt resistance).',
      };
    },
  },
  {
    id: 'kmap-minterms',
    indexLabel: '14',
    name: 'Boolean K-Map & Channel Capacity',
    subjectId: 'eee',
    subjectShort: 'Electronics & Electrical Engg.',
    equation: 'C = B · log₂(1 + S/N)',
    resultLabel: 'Capacity C',
    resultUnit: 'kbps',
    lhsDimension: '[T⁻¹] (bits/s)',
    rhsDimension: '[T⁻¹] · log₂([1] + [W]/[W]) = [T⁻¹]',
    dimensionVerified: true,
    dimensionProof: 'Signal-to-noise ratio S/N is [W]/[W] = [1], so log₂(1 + S/N) is dimensionless and C inherits bandwidth [Hz = T⁻¹].',
    examTip: 'Convert SNR from dB to linear ratio first: S/N = 10^(SNR_dB / 10).',
    variables: [
      { key: 'bwKhz', symbol: 'B', label: 'Bandwidth', unit: 'kHz', min: 1, max: 1000, step: 5, defaultValue: 20 },
      { key: 'snrDb', symbol: 'SNR', label: 'Signal-to-noise ratio', unit: 'dB', min: 0, max: 40, step: 1, defaultValue: 20 },
    ],
    compute: (v) => {
      const snrLinear = Math.pow(10, v.snrDb / 10);
      const capKbps = v.bwKhz * Math.log2(1 + snrLinear);
      return {
        numericValue: capKbps,
        formatted: `${capKbps.toFixed(2)} kbps`,
        interpretation: `Linear SNR = ${snrLinear.toFixed(1)}x across ${v.bwKhz} kHz channel.`,
      };
    },
  },
];

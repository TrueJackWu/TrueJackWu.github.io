/**
 * ============================================================
 *  All editable content lives in this file.
 *  Change text here; the components only render what they find.
 * ============================================================
 */

export type CardStatus = 'running' | 'archived' | 'live';

export interface CardItem {
  /** Display id, e.g. "R.01" or "P.02". */
  no: string;
  /** Optional mono glyph shown at the top-right of the card. */
  glyph?: string;
  /** Only used by project cards. */
  status?: CardStatus;
  title: string;
  body: string;
  tags: string[];
}

export const site = {
  name: 'Jack Wu',
  alias: 'Fysky',
  role: 'M.S. Student · Sichuan University · Chengdu',
  headline: 'Function in, function out.',

  // <title> and meta description
  title: 'Jack Wu — Neural Operators & Scientific ML',
  description:
    'Jack Wu (TrueJackWu). M.S. student in Software Engineering at Sichuan University, ' +
    'working on neural operators, physics-informed learning and aerodynamic flow surrogates.',

  url: 'https://truejackwu.github.io',

  links: {
    github: 'https://github.com/TrueJackWu',
    email: 'you@example.com', // TODO: replace with your real address
    scholar: '', // TODO: add a Google Scholar URL when available
  },

  interests: ['Neural Operators', 'AI4Science', 'PDE Surrogates', 'SciML'],

  heroArt: {
    webp: '/hero.webp',
    jpg: '/hero.jpg',
    alt: 'Illustration of a student at a desk, surrounded by floating equations and flow-field vortices.',
  },

  // The terminal-style strip under the hero.
  status: {
    key: 'operator_learning',
    value: 'training',
    updated: '2026.12',
  },

  footerNote: 'Built with Astro · ships as plain HTML',
};

/**
 * Hero paragraph. Inline HTML is allowed — <strong> is styled by the layout.
 */
export const heroIntro =
  'I work on <strong>neural operators</strong> — models that learn mappings between ' +
  'function spaces, so that a costly PDE solver call can become a single forward pass. ' +
  'Currently on joint training at an aerodynamics research institute, somewhere between ' +
  'computational fluid dynamics and deep learning.';

export const about = {
  paragraphs: [
    `I'm a first-year M.S. student in Software Engineering at Sichuan University, based in
     Chengdu. My current work sits in joint training with an aerodynamics research institute,
     where the questions are practical: can a learned operator hold up where a solver is too
     slow to be used inside an optimization loop?`,

    `I came in through reinforcement learning — control, exploration, reward design — and kept
     the habit of asking what a model actually optimizes. Operator learning appealed to me for
     the opposite reason RL frustrated me: the target is a function, not a scalar, and the
     physics either holds or it doesn't.`,
  ],
  note: `I like experiments that can be re-run, results that get plotted twice, and code that
         explains why it failed.`,
};

export const currently = [
  { label: 'Doing', value: 'Operator surrogates for flow fields' },
  { label: 'Reading', value: 'Neural Operator 2.0, again' },
  { label: 'Stack', value: 'PyTorch · DeepXDE · CUDA' },
  { label: 'Based in', value: 'Chengdu, China' },
  { label: 'Open to', value: 'Collaboration & discussion' },
];

export const research: CardItem[] = [
  {
    no: 'R.01',
    glyph: '∮',
    title: 'Neural operator surrogates',
    body: `Learning mesh-free mappings from boundary and initial conditions to full fields, with
           DeepONet and Fourier neural operators as the backbone. The deliverable is not a prettier
           plot — it's a solver call that disappears from the inner loop.`,
    tags: ['DeepONet', 'FNO', 'Mesh-free'],
  },
  {
    no: 'R.02',
    glyph: '∂',
    title: 'Physics-informed training',
    body: `Putting PDE residuals, conservation laws and boundary constraints into the loss so the
           network respects the equation instead of merely fitting samples. Lately interested in
           sampling strategies that cut training cost without buying accuracy back later.`,
    tags: ['PINN', 'Importance sampling', 'Loss design'],
  },
  {
    no: 'R.03',
    glyph: '≈',
    title: 'Aerodynamic flow prediction',
    body: `Surrogate modelling for configurations where one CFD run costs hours. Building the data
           pipeline, the operator and the error analysis side by side, because a surrogate is only
           as trustworthy as the way you measure its failure.`,
    tags: ['CFD', 'Surrogate', 'Error analysis'],
  },
];

export const projects: CardItem[] = [
  {
    no: 'P.01',
    status: 'running',
    title: 'Operator Zoo',
    body: `A reproducible benchmark of DeepONet, FNO and PINN variants on standard PDEs. Every run
           writes its config, seed and metrics to disk, so a figure can be regenerated without
           retraining anything.`,
    tags: ['PyTorch', 'DeepXDE', 'Python'],
  },
  {
    no: 'P.02',
    status: 'running',
    title: 'Flow Field Surrogate',
    body: `End-to-end pipeline from mesh data to trained operator to field-level error metrics.
           Includes the boring but decisive parts: normalization, boundary handling, and a baseline
           that isn't allowed to lose quietly.`,
    tags: ['CFD', 'Operator learning'],
  },
  {
    no: 'P.03',
    status: 'archived',
    title: 'Sampling Study',
    body: `A side investigation into how uniform, residual-based and importance sampling change
           convergence on stiff PDEs. Small scope, useful conclusion: cheap sampling buys speed but
           moves the error somewhere less visible.`,
    tags: ['PINN', 'Experiments'],
  },
  {
    no: 'P.04',
    status: 'live',
    title: 'This Site',
    body: `Astro components over a single content file. Builds to plain HTML and CSS, no client-side
           framework in the output, no dependency that can rot.`,
    tags: ['Astro', 'TypeScript', 'GitHub Pages'],
  },
];

export const publications = {
  title: 'Nothing here yet.',
  before: `A first submission is in progress. I'd rather leave this section blank than pad it.
           Until then, the code is on`,
  after: '.',
};

export interface SectionMeta {
  id: string;
  idx: string;
  title: string;
  sub?: string;
}

export const sections: SectionMeta[] = [
  { id: 'about', idx: '01', title: 'About' },
  {
    id: 'research',
    idx: '02',
    title: 'Research',
    sub: 'Three threads, one question — can a network stand in for a solver?',
  },
  {
    id: 'projects',
    idx: '03',
    title: 'Projects',
    sub: 'Things that compile, run, and leave a log behind.',
  },
  { id: 'publications', idx: '04', title: 'Publications' },
];

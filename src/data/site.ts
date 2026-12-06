/**
 * ============================================================
 *  All editable content lives in this file.
 *  Change text here; the components only render what they find.
 * ============================================================
 */

export type CardStatus = 'running' | 'archived' | 'live' | 'internal';

export interface CardItem {
  /** Display id, e.g. "R.01" or "P.02". */
  no: string;
  /** Optional mono glyph shown at the top-right of the card. */
  glyph?: string;
  /** Only used by project cards. */
  status?: CardStatus;
  title: string;
  /** Small Japanese line — flavour, not information. */
  jp?: string;
  body: string;
  tags: string[];
  /** Project cards may link out. */
  href?: string;
}

export const site = {
  name: 'Jack Wu',
  alias: 'Fysky',
  role: 'M.S. Student · Sichuan University · Chengdu',
  headline: 'Function in, function out.',

  title: 'Jack Wu — Neural Operators & Scientific ML',
  description:
    'Jack Wu (TrueJackWu). M.S. student in Software Engineering at Sichuan University, ' +
    'teaching neural networks to do calculus — operator learning for PDEs and flow fields.',

  url: 'https://truejackwu.github.io',

  /** Printed in plain text on the page, not hidden behind a button. */
  email: 'truejackwu@qq.com',

  links: {
    github: 'https://github.com/TrueJackWu',
    gitee: 'https://gitee.com/truewzy',
    scholar: '',
  },

  interests: ['Neural Operators', 'AI4Science', 'PDE Surrogates', 'SciML'],

  heroArt: {
    webp: '/hero.webp',
    jpg: '/hero.jpg',
    alt: 'Illustration of a student at a desk, surrounded by floating equations and flow-field vortices.',
  },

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
  'I teach neural networks to do calculus. The formal name is <strong>operator learning</strong> — ' +
  'learning maps between function spaces, so that a solver call becomes a single forward pass. ' +
  'Currently on joint training at an aerodynamics research institute, which is a fancy way of ' +
  'saying I argue with flow fields for a living.';

export const about = {
  paragraphs: [
    `First-year M.S. student in Software Engineering at Sichuan University. On paper I'm doing
     joint training at an aerodynamics research institute; in practice I spend most of the day
     convincing a network that a PDE is not a suggestion.`,

    `I came in through reinforcement learning and switched when I realized I'd rather have a model
     that's wrong in ways I can measure than one that's right by accident. Operator learning gives
     me that: the output is a function, the physics either holds or it doesn't, and there is no
     reward to hack your way around a divergence.`,
  ],
  note: `House rules: every run writes its config and seed to disk, every figure gets regenerated
         from those files, and "basically the same" is not a result.`,
};

/** Renders as the RPG-style status panel next to the bio. */
export const statusPanel = {
  level: 'LV. 01',
  klass: 'Operator Learner',
  progress: {
    label: 'M.S. progress',
    value: 33,
    note: 'year 1 / 3',
  },
  rows: [
    { label: 'Doing', value: 'Operator surrogates for flow fields' },
    { label: 'Reading', value: 'Neural Operator 2.0, again' },
    { label: 'Stack', value: 'PyTorch · DeepXDE · CUDA' },
    { label: 'Based in', value: 'Chengdu, China' },
    { label: 'Weakness', value: 'Ablation studies at 2 a.m.' },
  ],
};

export const research: CardItem[] = [
  {
    no: 'R.01',
    glyph: '∮',
    jp: '演算子学習',
    title: 'Neural operator surrogates',
    body: `Learning mesh-free mappings from boundary and initial conditions to full fields, with
           DeepONet and Fourier neural operators as the backbone. The deliverable is not a prettier
           plot — it's a solver call that disappears from the inner loop.`,
    tags: ['DeepONet', 'FNO', 'Mesh-free'],
  },
  {
    no: 'R.02',
    glyph: '∂',
    jp: '物理情報',
    title: 'Physics-informed training',
    body: `Putting PDE residuals, conservation laws and boundary constraints into the loss so the
           network respects the equation instead of merely fitting samples. Lately interested in
           sampling strategies that cut training cost without buying accuracy back later.`,
    tags: ['PINN', 'Sampling', 'Loss design'],
  },
  {
    no: 'R.03',
    glyph: '≈',
    jp: '流体予測',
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
    status: 'live',
    jp: '積分演算子',
    title: 'Neural Operator',
    body: `A from-scratch DeepONet that learns the integral operator F(x) = ∫₀ˣ f(t) dt. A
           Fourier-feature trunk encodes the query point, ten random function families feed the
           branch, and a separate script tests five families it has seen against three it has not.`,
    tags: ['PyTorch', 'DeepONet', 'Fourier features'],
    href: 'https://gitee.com/truewzy/neural-operator',
  },
  {
    no: 'P.02',
    status: 'internal',
    jp: '流れ場',
    title: 'Flow Field Surrogate',
    body: `Operator surrogates for configurations where a single CFD run costs hours. Pipeline,
           training loop and error analysis are being built side by side; the code stays internal
           for now.`,
    tags: ['CFD', 'Surrogate', 'Internal'],
  },
  {
    no: 'P.03',
    status: 'live',
    jp: 'このサイト',
    title: 'This Site',
    body: `Astro components over one content file, built to plain HTML and CSS with no client
           runtime. Deploys itself on every push, and the robot in the corner switches the theme.`,
    tags: ['Astro', 'TypeScript', 'GitHub Pages'],
  },
];

export interface SectionMeta {
  id: string;
  idx: string;
  title: string;
  /** Japanese subtitle, set in small type next to the heading. */
  jp: string;
  sub?: string;
}

export const sections: SectionMeta[] = [
  { id: 'about', idx: '01', title: 'About', jp: '自己紹介' },
  {
    id: 'research',
    idx: '02',
    title: 'Research',
    jp: '研究',
    sub: 'Three threads, one question — can a network stand in for a solver?',
  },
  {
    id: 'projects',
    idx: '03',
    title: 'Projects',
    jp: '制作物',
    sub: 'Things that compile, run, and leave a log behind.',
  },
];

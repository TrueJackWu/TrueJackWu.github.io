/**
 * ============================================================
 *  All editable content lives in this file.
 *  Every user-visible string is bilingual: { en, zh }.
 *  Components pick one by locale; nothing else needs editing.
 * ============================================================
 */

export type Locale = 'en' | 'zh';

export interface Localized {
  en: string;
  zh: string;
}

export interface LocalizedList {
  en: string[];
  zh: string[];
}

export type CardStatus = 'running' | 'archived' | 'live' | 'shipped' | 'internal';

export interface CardItem {
  /** Display id, e.g. "R.01" or "P.02". */
  no: string;
  /** Optional mono glyph shown at the top-right of the card. */
  glyph?: string;
  /** Only used by project cards. */
  status?: CardStatus;
  title: Localized;
  /** Small Japanese line — flavour, not information. */
  jp?: string;
  body: Localized;
  tags: LocalizedList;
  /** Project cards may link out. */
  href?: string;
  /** Placeholder card: dashed outline, no status, nothing to click. */
  soon?: boolean;
  /**
   * One line of hard facts rendered under the body, above the tags.
   * Only things that are actually true and can be pointed at: measured error,
   * parameter count, console count, bundle size. Never a vanity metric.
   * Numbers alone read as bragging — pair them with a reference in `body`.
   */
  spec?: Localized;
}

/** One row of the RPG sheet: a mono label on the left, a value on the right. */
export interface StatItem {
  label: Localized;
  value: Localized;
}

/** One card in the interest gallery. `key` picks the inline line drawing. */
export interface InterestItem {
  key: 'ride' | 'anime' | 'tea' | 'walk';
  title: Localized;
  tag: string;
  body: Localized;
}

export const site = {
  name: 'Jack Wu',
  alias: 'Fysky',

  role: {
    en: 'M.S. Student · Sichuan University · Chengdu',
    zh: '硕士研究生 · 四川大学 · 成都',
  },

  headline: {
    en: 'Function in, function out.',
    zh: '函数进，函数出。',
  },

  title: {
    en: 'Jack Wu — Fysky',
    zh: 'Jack Wu — Fysky',
  },

  description: {
    en:
      'Jack Wu (TrueJackWu). M.S. student in Software Engineering at Sichuan University, ' +
      'working on neural operators (LNO) for PDEs, writing code, watching anime.',
    zh:
      'Jack Wu（TrueJackWu）。四川大学软件工程硕士研究生，主业写代码，方向是神经算子（LNO），兴趣二次元。',
  },

  url: 'https://truejackwu.github.io',

  /** Printed in plain text on the page, not hidden behind a button. */
  email: 'truejackwu@qq.com',

  links: {
    github: 'https://github.com/TrueJackWu',
    gitee: 'https://gitee.com/truewzy',
    scholar: '',
  },

  /** Label on the copy-to-clipboard chip next to the email. */
  emailAction: {
    en: 'copy',
    zh: '复制',
  },

  interests: {
    en: ['ENTJ', 'Ex-OIer', 'Sichuan', 'Night Owl'],
    zh: ['ENTJ', '前 OIer', '四川人', '夜猫子'],
  },

  heroArt: {
    webp: '/hero.webp',
    jpg: '/hero.jpg',
    alt: {
      en: 'Illustration of a student at a desk, surrounded by floating equations and flow-field vortices.',
      zh: '插画：一位学生坐在书桌前，周围浮着方程与流场涡旋。',
    },
  },

  status: {
    key: 'operator_learning',
    value: 'training',
    updated: '2026.12',
  },

  footerNote: {
    en: 'Built with Astro · ships as plain HTML',
    zh: 'Astro 构建 · 纯静态输出',
  },

  /** Label of the language toggle in the nav. */
  langSwitch: {
    en: '中文',
    zh: 'EN',
  },

  /** aria-label for the language toggle. */
  langSwitchLabel: {
    en: 'Switch to Chinese',
    zh: 'Switch to English',
  },

  /** Projects grid: three cards by default, the rest behind a button. */
  projectsToggle: {
    more: { en: 'More projects', zh: '更多项目' },
    less: { en: 'Show less', zh: '收起' },
  },
};

/**
 * Hero paragraph. Inline HTML is allowed — <strong> is styled by the layout.
 */
export const heroIntro: Localized = {
  en:
    'I teach neural networks to solve PDEs. Translation: instead of grinding through the steps, ' +
    'the model reads the question and hands in the answer. Before this I wrote backend code and ' +
    'competed as an OIer; now I\u2019m at Sichuan University, mostly trying to convince a network ' +
    'that physics isn\u2019t a suggestion — it\u2019s a notice.',
  zh:
    '我教神经网络解 PDE。翻译一下：以前让它一步步硬算，现在让它看完题目直接交卷。' +
    '写过后端，当过 OIer，现在在川大读研，主业是劝一个网络相信——物理不是建议，是通知。',
};

/* ============================================================
   01 · Character sheet
   ============================================================ */

export const characterPanel = {
  level: 'LV. 01',
  kicker: {
    en: 'Hidden class',
    zh: '隐藏职业',
  },
  title: {
    en: 'Myriad · Dimension Compiler',
    zh: '万象·次元编译者',
  },
  alias: 'FYSKY · SERVER: CHENGDU',
  /** Rendered as the mono 4-line stat grid on the right. */
  stats: [
    {
      label: { en: 'Main class', zh: '主线职业' },
      value: { en: 'Code developer', zh: '代码开发者' },
    },
    {
      label: { en: 'Innate skill', zh: '固有技能' },
      value: { en: 'Function in, function out.', zh: 'Function in, function out.' },
    },
    {
      label: { en: 'Current quest', zh: '当前主线' },
      value: { en: 'Neural operators', zh: '神经算子' },
    },
    {
      label: { en: 'Hidden passive', zh: '隐藏被动' },
      value: { en: 'Ex-OIer', zh: '前 OIer' },
    },
  ] as StatItem[],
  statusTitle: {
    en: 'Right now',
    zh: '当前状态',
  },
  status: [
    {
      label: { en: 'Doing', zh: '在做' },
      value: { en: 'Talking a network out of NaN', zh: '劝一个网络别输出 NaN' },
    },
    {
      label: { en: 'Reading', zh: '在读' },
      value: { en: 'Neural Operator 2.0, again', zh: 'Neural Operator 2.0，又一遍' },
    },
    {
      label: { en: 'Weakness', zh: '弱点' },
      value: { en: 'Ablation studies at 2 a.m.', zh: '凌晨两点做消融' },
    },
  ] as StatItem[],
  progress: {
    label: { en: 'M.S. progress', zh: '硕士进度' },
    value: 33,
    note: { en: 'year 1 / 3', zh: '第 1 年 / 共 3 年' },
  },
};

/* ============================================================
   02 · About
   ============================================================ */

export const about = {
  paragraphs: {
    en: [
      `From Suining, Sichuan. My degree is in software engineering, and I learned to code the crude
       way: write it, ship it, get a call at 2 a.m., learn. Three of those systems actually ran — a
       health tracker, a hospital platform, a caregiver app. That's how "it works on my machine"
       stopped being a joke.`,

      `In my final year I decided that making buttons prettier was not the interesting part; knowing
       why a model is wrong was. So I went from reinforcement learning into operator learning — from
       the person who tunes hyperparameters to the person who argues with PDEs. Now I'm a first-year
       M.S. at Sichuan University, and most of my day goes into convincing a network that physics
       does not converge just because you want it to.`,

      `Outside code, I'm a former OIer: one year running my department's algorithm bootcamp, teaching
       people to solve problems and getting humbled by theirs. Those skills have since decayed into
       nodding very convincingly in group meetings.`,
    ],
    zh: [
      `遂宁人，本科专业软件工程。我学编程的方式比较原始：写，上线，然后被半夜的电话教育。
       健康管理、互联网医院、护工到家，三个系统都真跑起来过——「在我电脑上是好的」这句话，
       就是这么被打脸打明白的。`,

      `大四那年我想明白一件事：让按钮变好看没什么意思，让模型错了还能说清为什么错，才有意思。
       于是从强化学习一路摸到算子学习——从「调参的」升级成「跟 PDE 讲道理的」。
       现在在川大读研，每天的工作是劝一个网络：物理不会因为你想让它收敛，就真的收敛。`,

      `代码之外，我是个前 OIer——当过一年算法训练营部长，教别人刷题，顺便被别人的题教做人。
       这项技能现在已退化成：在组会上点头，点得又快又有说服力。`,
    ],
  },
  note: {
    en: `One rule: config and seed go to disk, every figure gets regenerated from those files, and
         "basically the same" is not a result. The habit came from fixing production bugs, not from
         a textbook.`,
    zh: `规矩就一条：配置和种子必须落盘，每张图都得能从文件重新画出来——「差不多一样」不算结果。
         这毛病，是本科改线上 bug 改出来的。`,
  },
};

/** The little terminal window next to the bio. */
export const codeWindow = {
  file: 'player.config.ts',
  title: { en: 'Myriad · Dimension Compiler', zh: '万象·次元编译者' },
  comment: {
    en: '// TODO: sleep before 2 a.m.',
    zh: '// TODO: 凌晨两点前睡',
  },
};

/* ============================================================
   03 · Interest gallery
   ============================================================ */

export const interestsGallery: InterestItem[] = [
  {
    key: 'ride',
    title: { en: 'Cycling', zh: '骑行' },
    tag: 'RIDE',
    body: {
      en: 'Headwind, climbs, and a decent excuse to let the bugs in my head air out.',
      zh: '吹风、爬坡，顺便把脑子里的 Bug 晾一晾。',
    },
  },
  {
    key: 'anime',
    title: { en: 'Anime', zh: '追番' },
    tag: 'ANIME',
    body: {
      en: 'Seasons end. The backlog does not.',
      zh: '新番会完结，补番列表不会。',
    },
  },
  {
    key: 'tea',
    title: { en: 'Tea', zh: '喝茶' },
    tag: 'TEA',
    body: {
      en: 'Hot water goes in, and the day slows down a notch.',
      zh: '热水冲下去，人也慢一点。',
    },
  },
  {
    key: 'walk',
    title: { en: 'City Walk', zh: 'City Walk' },
    tag: 'WALK',
    body: {
      en: 'No checklist. Just walk until something looks interesting.',
      zh: '不赶景点，随便走到有意思的地方。',
    },
  },
];

/* ============================================================
   04 · Main quest — 三件我花时间最多的事
   Same card shape the site always used for “what I do”: number,
   glyph, title, Japanese subtitle, body, tags. No status badge and
   no link — the primer itself already lives in Projects.
   ============================================================ */

export const quests: CardItem[] = [
  {
    no: 'Q.01',
    glyph: '∂',
    jp: 'ニューラル演算子',
    title: { en: 'Neural operators', zh: '神经算子' },
    body: {
      en: `Where most of the hours go. DeepONet and FNO on F(x) = ∫₀ˣ f(t) dt, LNO marching a 2-D field
           forward — plus the thing I am actually stuck on: how to prove it is not just memorising the
           initial condition on heat.`,
      zh: `时间花得最多的一块。DeepONet、FNO 学那个积分算子 F(x) = ∫₀ˣ f(t) dt，LNO 把二维场往前推。真正卡住的是另一件事：怎么确认它在热方程上不是靠记住初值蒙对的。`,
    },
    tags: {
      en: ['PyTorch', 'DeepONet', 'FNO', 'LNO'],
      zh: ['PyTorch', 'DeepONet', 'FNO', 'LNO'],
    },
  },
  {
    no: 'Q.02',
    glyph: '{ }',
    jp: 'ソフトウェア工学',
    title: { en: 'Software engineering', zh: '软件工程' },
    body: {
      en: `Four years of building systems other people have to run: order flows, permissions,
           deployment, and the 2 a.m. phone call. The question I care about now is less which
           framework wins and more what makes a research codebase survive contact with a second
           person.`,
      zh: `四年在写别人要跑的代码：订单流、权限、部署，以及凌晨两点的电话。现在关心的不是哪个框架更时髦，而是一个研究代码库怎么才能活过第二个人的接手。`,
    },
    tags: {
      en: ['Vue', 'Spring Boot', 'Reproducibility'],
      zh: ['Vue', 'Spring Boot', '可复现'],
    },
  },
  {
    no: 'Q.03',
    glyph: '✧',
    jp: 'アニメ',
    title: { en: 'Anime & ACG', zh: '二次元' },
    body: {
      en: `Watching anime is not slacking off: storyboards, sakuga, direction — twenty-four minutes
           carrying a whole narrative grammar. I like watching people tell a story with a limited
           number of frames. Furthest thing from my day job, and somehow the most similar.`,
      zh: `看番在我这儿不算摸鱼：分镜、作画、演出，24 分钟里塞着一整套叙事语法。喜欢看别人怎么用有限的帧数把故事讲圆——这大概是离我专业最远、又最像的一件事。`,
    },
    tags: {
      en: ['Anime', 'Storyboard', 'Sakuga'],
      zh: ['动画', '分镜', '作画'],
    },
  },
];

/* ============================================================
   05 · Projects
   ============================================================ */

export const projects: CardItem[] = [
  {
    no: 'P.01',
    status: 'live',
    jp: '演算子の教科書',
    title: {
      en: 'Neural Operators: A Primer',
      zh: '神经算子简明教程',
    },
    body: {
      en: `Three operators by hand: DeepONet and FNO on F(x) = ∫₀ˣ f(t) dt, LNO marching a 2-D
           field. The baseline is deliberately dumb — do nothing. On heat, a naive explicit step
           scores worse than doing nothing, because it steps past the 2-D stability limit; the
           operator carries no such limit, and lands below even the stabilised classical scheme.`,
      // Kept on one line: the body is collapsed into single spaces at render
      // time, so a wrapped CJK string would grow a stray space mid-word.
      zh: `三个算子全手搓：DeepONet、FNO 学积分算子 F(x) = ∫₀ˣ f(t) dt，LNO 把二维场往前推。对照组故意选最笨的——什么都不做。结果热方程上，一步朴素显式差分比什么都不做还差，因为它踩过了二维稳定界；算子不用背这个包袱，误差还比补到稳定的传统格式更低。`,
    },
    tags: {
      en: ['PyTorch', 'DeepONet', 'FNO', 'LNO'],
      zh: ['PyTorch', 'DeepONet', 'FNO', 'LNO'],
    },
    spec: {
      en: 'rel L2 1e-3~1e-2 · 74k params · 5 min',
      zh: 'rel L2 1e-3~1e-2 · 7.4万参数 · 5分钟',
    },
    href: 'https://github.com/TrueJackWu/gentle-neural-operator-guide',
  },
  {
    no: 'P.02',
    status: 'live',
    jp: '健康管理',
    title: {
      en: 'Health Tracker',
      zh: '健康宝',
    },
    body: {
      en: `A personal health dashboard — weight, sleep, exercise, all in one SPA. Vue with a shared
           component library, Axios and ECharts on the front, Spring Boot and MyBatis behind it,
           permissions handled by AOP. It shipped, and for a while people who weren't me used it.`,
      zh: `个人健康数据的一个看板：体重、睡眠、运动，收在一处。前端 Vue 加自建组件库，
           Axios 配 ECharts 出图，后端 Spring Boot 与 MyBatis，权限交给 AOP。
           上线之后，确实有除我以外的人在用。`,
    },
    tags: {
      en: ['Vue', 'Spring Boot', 'ECharts'],
      zh: ['Vue', 'Spring Boot', 'ECharts'],
    },
    spec: {
      en: 'One SPA · 3 metrics · real users besides me',
      zh: '单页应用 · 3 个维度 · 有真人在用',
    },
  },
  {
    no: 'P.03',
    status: 'shipped',
    jp: '遠隔診療',
    title: {
      en: 'Hospital Platform',
      zh: '互联网医院',
    },
    body: {
      en: `Doctor and pharmacist consoles for an online hospital: appointments, patient records,
           e-prescriptions, and a WebSocket channel so a consultation doesn't feel like email.
           Vue Router on the front, Spring Cloud microservices behind. Commercially live.`,
      zh: `给一个互联网医院做的医生端与药师端：预约、病人档案、电子处方，再加一条 WebSocket，
           让问诊不至于像发邮件。前端 Vue Router，后端 Spring Cloud 微服务。已商用上线。`,
    },
    tags: {
      en: ['Vue', 'Spring Cloud', 'WebSocket'],
      zh: ['Vue', 'Spring Cloud', 'WebSocket'],
    },
    spec: {
      en: '2 consoles · 1 WebSocket · commercial',
      zh: '医生端 + 药师端 · 1 条 WebSocket · 已商用',
    },
  },
  {
    no: 'P.04',
    status: 'shipped',
    jp: '訪問介護',
    title: {
      en: 'Caregiver App',
      zh: '护工到家',
    },
    body: {
      en: `A booking platform connecting families with home caregivers. I built the front end and the
           unglamorous middle: order flow, scheduling, and the states nobody draws in Figma —
           cancelled, rescheduled, arrived late.`,
      zh: `把家庭和上门护工连起来的预约平台。我负责前端，以及中间那段最不好看的：订单流、排班，
           和那些没人会在设计稿里画出来的状态——取消、改约、迟到。`,
    },
    tags: {
      en: ['Full-stack', 'Order flow', 'Commercial'],
      zh: ['全栈', '订单流', '商用'],
    },
    spec: {
      en: 'Order flow · 3 edge states · commercial',
      zh: '订单流 · 3 类异常状态 · 已商用',
    },
  },
  {
    no: 'P.05',
    status: 'live',
    jp: 'このサイト',
    title: {
      en: 'This Site',
      zh: '这个站点',
    },
    body: {
      en: `Astro components over one content file, built to plain HTML and CSS with no client
           runtime. Deploys itself on every push, and exists in English and Chinese.`,
      zh: `一个内容文件加 Astro 组件，构建成纯 HTML 和 CSS，没有客户端运行时。
           每次 push 自动部署，中英文各有一份静态页。`,
    },
    tags: {
      en: ['Astro', 'TypeScript', 'GitHub Pages'],
      zh: ['Astro', 'TypeScript', 'GitHub Pages'],
    },
    spec: {
      en: '17 KB HTML · 18 KB CSS · 0 KB external JS',
      zh: '17 KB HTML · 18 KB CSS · 0 KB 外部 JS',
    },
  },
  {
    no: 'P.06',
    glyph: '…',
    jp: 'つづく',
    soon: true,
    title: {
      en: 'To be continued',
      zh: '未完待续',
    },
    body: {
      en: `Something with a loss curve that actually goes down, ideally. This card is a placeholder —
           the grid needed a sixth slot, and I needed somewhere to write "soon".`,
      zh: `最好是一条真的会往下走的 loss 曲线。这张先占位——网格需要第六格，
           我也需要一个地方写「敬请期待」。`,
    },
    tags: {
      en: ['TBD'],
      zh: ['TBD'],
    },
    spec: {
      en: '0 lines · 1 placeholder · still cooking',
      zh: '0 行代码 · 1 个占位 · 还在煮',
    },
  },
];

export interface SectionMeta {
  id: string;
  idx: string;
  title: Localized;
  /** Japanese subtitle, set in small type next to the heading. */
  jp: string;
  sub?: Localized;
}

/**
 * Order matters twice: the nav is built from this list, and Page.astro
 * renders the sections in this order.
 */
export const sections: SectionMeta[] = [
  {
    id: 'character',
    idx: '01',
    title: { en: 'Character', zh: '角色面板' },
    jp: 'キャラクター',
    sub: {
      en: 'A chuuni title. An honest level.',
      zh: '称号中二，等级诚实。',
    },
  },
  {
    id: 'about',
    idx: '02',
    title: { en: 'About', zh: '关于我' },
    jp: '自己紹介',
  },
  {
    id: 'interests',
    idx: '03',
    title: { en: 'Interests', zh: '兴趣图鉴' },
    jp: '趣味図鑑',
    sub: {
      en: 'A few doors out of the editor.',
      zh: '写代码之外，也得给生活留几个入口。',
    },
  },
  {
    id: 'quest',
    idx: '04',
    title: { en: 'Main quest', zh: '主线任务' },
    jp: 'メインクエスト',
    sub: {
      en: 'Three things I spend most of my time on.',
      zh: '三件我花时间最多的事。',
    },
  },
  {
    id: 'projects',
    idx: '05',
    title: { en: 'Projects', zh: '项目' },
    jp: '制作物',
    sub: {
      en: 'Things that compile, run, and leave a log behind.',
      zh: '能编译、能跑、还会留下日志的东西。',
    },
  },
];

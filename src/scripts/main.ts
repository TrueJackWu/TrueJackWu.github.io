/**
 * ============================================================
 *  Site behaviour — theme, nav state, scroll reveal,
 *  email copy, language switch.
 *  Bundled by Astro. No runtime dependencies.
 * ============================================================
 */

type Theme = 'light' | 'dark';
type Locale = 'en' | 'zh';

const STORAGE_KEY = 'jw-theme';
const root = document.documentElement;

const locale: Locale = root.dataset.locale === 'zh' ? 'zh' : 'en';
const ui = {
  themeToDark: locale === 'zh' ? '切换到深色主题' : 'Switch to dark theme',
  themeToLight: locale === 'zh' ? '切换到浅色主题' : 'Switch to light theme',
  copied: locale === 'zh' ? '已复制' : 'copied',
};

/* ---------- theme ---------- */

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark';
}

function applyTheme(theme: Theme): void {
  root.setAttribute('data-theme', theme);

  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.content = theme === 'dark' ? '#060c14' : '#0ea5e9';
  }

  const btn = document.getElementById('themeBtn');
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? ui.themeToLight : ui.themeToDark);
  }
}

/**
 * The inline script in <head> already picked a theme before paint.
 * Read it back, and mirror it into meta/aria attributes.
 */
function initTheme(): void {
  const current: Theme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(current);
}

function toggleTheme(): Theme {
  const next: Theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage may be blocked; the choice just won't persist */
  }
  return next;
}

/* ---------- nav ---------- */

function initNav(): void {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const onScroll = (): void => {
    nav.classList.toggle('scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- scroll reveal ---------- */

function initReveal(): void {
  const revealables = document.querySelectorAll<HTMLElement>('.reveal');

  // Stagger the hero block so it enters in reading order.
  const heroItems = document.querySelectorAll<HTMLElement>('.hero .reveal');
  heroItems.forEach((el, index) => {
    el.style.transitionDelay = `${index * 80}ms`;
  });

  if (!('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  revealables.forEach((el) => observer.observe(el));

  // Safety net: content should never stay invisible if the observer misfires.
  window.setTimeout(() => {
    document
      .querySelectorAll<HTMLElement>('.reveal:not(.in)')
      .forEach((el) => el.classList.add('in'));
  }, 1400);
}

/* ---------- email copy ---------- */

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    /* fall through to the legacy path */
  }

  const holder = document.createElement('textarea');
  holder.value = text;
  holder.setAttribute('readonly', '');
  holder.style.position = 'fixed';
  holder.style.opacity = '0';
  document.body.appendChild(holder);
  holder.select();
  document.execCommand('copy');
  holder.remove();
}

function initEmailCopy(): void {
  const btn = document.getElementById('copyEmail');
  if (!btn) return;

  const email = btn.dataset.email ?? '';
  const action = btn.querySelector<HTMLElement>('.email-action');
  const original = action?.textContent ?? '';
  let timer = 0;

  btn.addEventListener('click', async () => {
    await copyText(email);

    btn.classList.add('copied');
    if (action) action.textContent = ui.copied;

    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.classList.remove('copied');
      if (action) action.textContent = original;
    }, 1800);
  });
}

/* ---------- projects toggle ---------- */

/**
 * Only the first three project cards show by default; the rest sit behind
 * a button. Toggling a class keeps the markup static and works without JS
 * repositioning anything.
 */
function initMoreProjects(): void {
  const grid = document.getElementById('projGrid');
  const btn = document.getElementById('moreProjects');
  if (!grid || !btn) return;

  const label = btn.querySelector<HTMLElement>('.more-text');
  const moreLabel = btn.dataset.more ?? '';
  const lessLabel = btn.dataset.less ?? '';

  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const next = !expanded;

    grid.classList.toggle('is-collapsed', !next);
    btn.setAttribute('aria-expanded', String(next));
    if (label) label.textContent = next ? lessLabel : moreLabel;

    // Cards shown for the first time may not have been observed yet.
    if (next) {
      grid
        .querySelectorAll<HTMLElement>('.reveal:not(.in)')
        .forEach((el) => el.classList.add('in'));
    }
  });
}

/* ---------- language switch ---------- */

/**
 * Both locales are separate static pages, so switching is a navigation.
 * Carry the anchor over, and remember the choice so it can drive
 * future visits from the bare domain.
 */
function initLangSwitch(): void {
  try {
    localStorage.setItem('jw-locale', locale);
  } catch {
    /* storage may be blocked */
  }

  const link = document.getElementById('langBtn');
  if (!link) return;

  link.addEventListener('click', () => {
    const hash = window.location.hash;
    if (hash) {
      const base = link.getAttribute('href') ?? '/';
      link.setAttribute('href', base.split('#')[0] + hash);
    }
  });
}

/* ---------- boot ---------- */

initTheme();
initNav();
initReveal();
initEmailCopy();
initMoreProjects();
initLangSwitch();

document.getElementById('themeBtn')?.addEventListener('click', () => {
  toggleTheme();
});

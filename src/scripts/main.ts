/**
 * ============================================================
 *  Site behaviour — theme, nav state, scroll reveal.
 *  Bundled by Astro. No runtime dependencies.
 * ============================================================
 */

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'jw-theme';
const root = document.documentElement;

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
    btn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
    );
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

function toggleTheme(): void {
  const next: Theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage may be blocked; the choice just won't persist */
  }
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

/* ---------- boot ---------- */

initTheme();
initNav();
initReveal();

document.getElementById('themeBtn')?.addEventListener('click', toggleTheme);

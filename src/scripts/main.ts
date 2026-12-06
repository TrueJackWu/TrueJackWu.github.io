/**
 * ============================================================
 *  Site behaviour — theme, nav state, scroll reveal,
 *  email copy, mascot easter egg.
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
  const original = action?.textContent ?? 'copy';
  let timer = 0;

  btn.addEventListener('click', async () => {
    await copyText(email);

    btn.classList.add('copied');
    if (action) action.textContent = 'copied';

    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.classList.remove('copied');
      if (action) action.textContent = original;
    }, 1800);
  });
}

/* ---------- mascot ---------- */

function initMascot(): void {
  const mascot = document.getElementById('mascot');
  if (!mascot) return;

  const bubble = mascot.querySelector<HTMLElement>('.mascot-bubble');
  const idle = bubble?.textContent ?? '';

  mascot.addEventListener('click', () => {
    const theme = toggleTheme();

    if (bubble) {
      bubble.textContent = theme === 'dark' ? 'ぴこん ✦' : 'ぴこん ✧';
      window.setTimeout(() => {
        bubble.textContent = idle;
      }, 1300);
    }
  });
}

/* ---------- boot ---------- */

initTheme();
initNav();
initReveal();
initEmailCopy();
initMascot();

document.getElementById('themeBtn')?.addEventListener('click', () => {
  toggleTheme();
});

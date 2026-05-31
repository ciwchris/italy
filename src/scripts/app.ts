// Client behavior for the Italy itinerary PWA.
// - Star / "Add to plan" toggles, persisted to localStorage, with a live tally.
// - Auto-scroll to today's card on open.
// - Progressive live-weather enhancement (replaces static placeholders when
//   the day falls inside the forecast window).
// - Service-worker registration (production only).

import { ICON_PATHS } from '../data/icons';

const STORAGE_KEY = 'italy-chosen';

// ---- Chosen optionals + persistence + tally ------------------------------
function loadChosen(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveChosen(set: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    /* storage unavailable — keep in-memory only */
  }
}

function initPicker(): void {
  const chosen = loadChosen();
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.optcard[data-opt-id]'));
  const tally = document.getElementById('tally');
  const tallyCount = document.getElementById('tally-count');
  const tallySum = document.getElementById('tally-sum');

  const applyCard = (card: HTMLElement, on: boolean) => {
    card.classList.toggle('is-on', on);
    const star = card.querySelector<HTMLButtonElement>('[data-star]');
    if (star) {
      star.classList.toggle('is-on', on);
      star.setAttribute('aria-pressed', String(on));
    }
    const add = card.querySelector<HTMLButtonElement>('[data-add]');
    if (add) {
      add.classList.toggle('btn-on', on);
      add.classList.toggle('btn-primary', !on);
      const label = add.querySelector<HTMLElement>('.btn-label');
      if (label) label.textContent = on ? label.dataset.on ?? 'Going' : label.dataset.off ?? 'Add to plan';
    }
  };

  const refreshTally = () => {
    let count = 0;
    let total = 0;
    for (const card of cards) {
      const id = card.dataset.optId!;
      if (chosen.has(id)) {
        count += 1;
        total += Number(card.dataset.price ?? 0);
      }
    }
    if (tally && tallyCount && tallySum) {
      if (count > 0) {
        tallyCount.textContent = `${count} experience${count > 1 ? 's' : ''} chosen`;
        tallySum.textContent = `€${total.toFixed(2)}`;
        tally.classList.add('is-visible');
        document.body.classList.add('has-tally');
      } else {
        tally.classList.remove('is-visible');
        document.body.classList.remove('has-tally');
      }
    }
  };

  const toggle = (card: HTMLElement) => {
    const id = card.dataset.optId!;
    if (chosen.has(id)) chosen.delete(id);
    else chosen.add(id);
    saveChosen(chosen);
    applyCard(card, chosen.has(id));
    refreshTally();
  };

  for (const card of cards) {
    applyCard(card, chosen.has(card.dataset.optId!));

    const star = card.querySelector<HTMLButtonElement>('[data-star]');
    star?.addEventListener('click', (e) => {
      // Star lives inside <summary>; stop it from expanding the card.
      e.preventDefault();
      e.stopPropagation();
      toggle(card);
    });

    const add = card.querySelector<HTMLButtonElement>('[data-add]');
    add?.addEventListener('click', (e) => {
      e.preventDefault();
      toggle(card);
    });
  }

  refreshTally();
}

// ---- Determine "today" at runtime ----------------------------------------
// The site is built once (before the trip), so the focus day must be resolved
// against the visitor's current date, not the build date.
function localISO(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function setTodayFocus(): void {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.daycard[data-day]'));
  if (!cards.length) return;
  const iso = localISO(new Date());

  const first = cards[0];
  const last = cards[cards.length - 1];
  let target: HTMLElement | null = cards.find((c) => c.dataset.date === iso) ?? null;
  const exact = target !== null;
  if (!target) {
    if (iso < (first.dataset.date ?? '')) target = first; // trip upcoming → Day 1
    else if (iso > (last.dataset.date ?? '')) target = last; // trip over → last day
  }

  // Reset any build-time guess.
  for (const c of cards) {
    c.classList.remove('is-today');
    if (c.id === 'focus-day') c.removeAttribute('id');
    const lbl = c.querySelector<HTMLElement>('.eyebrow__label');
    if (lbl) lbl.textContent = `Day ${c.dataset.day}`;
  }

  if (target) {
    target.classList.add('is-today');
    target.id = 'focus-day';
    if (exact) {
      const lbl = target.querySelector<HTMLElement>('.eyebrow__label');
      if (lbl) lbl.textContent = 'Today';
    }
  }
}

// ---- Open to today -------------------------------------------------------
function scrollToToday(): void {
  const focus = document.getElementById('focus-day');
  if (!focus) return;
  const appbar = document.querySelector<HTMLElement>('.appbar');
  const offset = (appbar?.offsetHeight ?? 0) + 8;
  const y = focus.getBoundingClientRect().top + window.scrollY - offset;
  if (y > 4) window.scrollTo({ top: y, behavior: 'auto' });
}

// ---- Live weather (progressive enhancement) ------------------------------
function weatherIcon(code: number): string {
  if (code === 0) return 'sun';
  if (code === 1 || code === 2) return 'cloud-sun';
  if (code === 3 || code === 45 || code === 48) return 'cloud';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'cloud-rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snowflake';
  if (code >= 95) return 'cloud-lightning';
  return 'cloud-sun';
}

async function loadLiveWeather(): Promise<void> {
  if (!navigator.onLine) return;
  const pills = Array.from(document.querySelectorAll<HTMLElement>('[data-weather]'));
  if (!pills.length) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const windowEnd = new Date(today);
  windowEnd.setDate(windowEnd.getDate() + 15); // Open-Meteo forecast horizon

  // Group in-window pills by location.
  const groups = new Map<string, { lat: string; lon: string; pills: HTMLElement[] }>();
  for (const pill of pills) {
    const { lat, lon, date } = pill.dataset;
    if (!lat || !lon || !date) continue;
    const d = new Date(date + 'T00:00:00');
    if (d < today || d > windowEnd) continue; // out of forecast range → keep placeholder
    const key = `${lat},${lon}`;
    if (!groups.has(key)) groups.set(key, { lat, lon, pills: [] });
    groups.get(key)!.pills.push(pill);
  }
  if (!groups.size) return;

  await Promise.all(
    [...groups.values()].map(async (g) => {
      try {
        const url =
          `https://api.open-meteo.com/v1/forecast?latitude=${g.lat}&longitude=${g.lon}` +
          `&daily=weather_code,temperature_2m_max&timezone=auto&forecast_days=16`;
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();
        const times: string[] = data?.daily?.time ?? [];
        const codes: number[] = data?.daily?.weather_code ?? [];
        const temps: number[] = data?.daily?.temperature_2m_max ?? [];
        for (const pill of g.pills) {
          const idx = times.indexOf(pill.dataset.date!);
          if (idx < 0) continue;
          const t = pill.querySelector<HTMLElement>('.wpill__t');
          if (t && temps[idx] != null) t.textContent = `${Math.round(temps[idx])}°`;
          const icon = pill.querySelector<SVGElement>('.wpill__icon');
          if (icon && codes[idx] != null) icon.innerHTML = ICON_PATHS[weatherIcon(codes[idx])] ?? icon.innerHTML;
        }
      } catch {
        /* leave static placeholder in place */
      }
    }),
  );
}

// ---- Service worker ------------------------------------------------------
function registerSW(): void {
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }
}

// ---- Boot ----------------------------------------------------------------
function boot(): void {
  initPicker();
  setTodayFocus();
  scrollToToday();
  registerSW();
  void loadLiveWeather();
  // Re-correct the scroll position once images have settled the layout.
  window.addEventListener('load', () => requestAnimationFrame(scrollToToday), { once: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

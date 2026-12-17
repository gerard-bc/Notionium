import { useState } from 'react';

type Theme = 'glaciar' | 'glaciar-hondo';

// The script in index.html already set data-theme on <html> before first paint: read it from there.
function readCurrentTheme(): Theme {
  return document.documentElement.dataset.theme === 'glaciar-hondo' ? 'glaciar-hondo' : 'glaciar';
}

const ICON =
  'size-(--toggle-icon) fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:var(--icon-stroke)]';

function Sun() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' className={ICON}>
      <circle cx='12' cy='12' r='4' />
      <path d='M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' />
    </svg>
  );
}

function Moon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' className={ICON}>
      <path d='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' />
    </svg>
  );
}

// A sun/moon switch with no outline and no colour names. Dark = Glacier deep.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readCurrentTheme);
  const dark = theme === 'glaciar-hondo';

  function handleClick() {
    const next: Theme = dark ? 'glaciar' : 'glaciar-hondo';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('tema', next);
    } catch {
      // storage blocked: the switch still works, it just is not remembered
    }
    setTheme(next);
  }

  return (
    // The button keeps the full tap size; the visible track inside it is smaller.
    <button
      type='button'
      role='switch'
      aria-checked={dark}
      aria-label='Dark theme'
      onClick={handleClick}
      className='inline-flex min-h-(--tap) cursor-pointer items-center bg-transparent p-0 text-(color:--muted)'
    >
      <span className='relative flex h-(--toggle-h) w-(--toggle-w) items-center justify-between rounded-(--radius-pill) bg-(--line) px-(--toggle-pad) [transition:var(--theme-transition)]'>
        {/* Both icons rest on the track; the knob covers the active one. */}
        <span className='grid size-(--toggle-knob) place-items-center'>
          <Sun />
        </span>
        <span className='grid size-(--toggle-knob) place-items-center'>
          <Moon />
        </span>
        <span
          className={`absolute top-(--toggle-pad) left-(--toggle-pad) grid size-(--toggle-knob) place-items-center rounded-(--radius-round) bg-(--fg) text-(color:--bg) [transition:translate_var(--duration-toggle)_var(--ease-out),background-color_var(--duration-theme)_ease] ${
            dark ? 'translate-x-(--toggle-shift)' : ''
          }`}
        >
          {dark ? <Moon /> : <Sun />}
        </span>
      </span>
    </button>
  );
}

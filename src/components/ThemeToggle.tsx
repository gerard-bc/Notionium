import { useState } from 'react';

type Theme = 'crema' | 'granate';

const THEME_LABELS: Record<Theme, string> = { crema: 'Cream', granate: 'Garnet' };

// El script de index.html ya puso data-theme en <html> antes de pintar: lo leemos de ahí.
function readCurrentTheme(): Theme {
  return document.documentElement.dataset.theme === 'granate' ? 'granate' : 'crema';
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readCurrentTheme);
  const other: Theme = theme === 'crema' ? 'granate' : 'crema';

  function handleClick() {
    document.documentElement.dataset.theme = other;
    try {
      localStorage.setItem('tema', other);
    } catch {
      // almacenamiento bloqueado: el cambio sigue funcionando, solo no se recuerda
    }
    setTheme(other);
  }

  return (
    <button
      type='button'
      onClick={handleClick}
      aria-label='Change color palette'
      className='inline-flex min-h-(--tap) cursor-pointer items-center gap-(--space-sm) border border-(color:--fg) border-solid bg-transparent px-(--space-md) py-(--space-sm) text-(color:--fg) text-(length:--text-meta) [border-width:var(--border-width)] [transition:var(--theme-transition)]'
    >
      {/* Círculo con el color de fondo del OTRO tema: data-theme hace que --bg valga lo del otro tema aquí dentro. */}
      <span
        aria-hidden='true'
        className='inline-block size-(--swatch-size) overflow-hidden rounded-(--radius-round) border border-(color:--fg) border-solid [border-width:var(--border-width)] [transition:var(--theme-transition)]'
      >
        <span data-theme={other} className='block size-full bg-(--bg)' />
      </span>
      <span>{THEME_LABELS[other]}</span>
    </button>
  );
}

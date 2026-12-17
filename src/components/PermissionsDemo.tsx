import { useEffect, useId, useRef, useState } from 'react';
import type { PermissionsDemoItem } from '../content/articles';
import { useMotion } from './useMotion';
import { useSound } from './useSound';

type PermissionsDemoProps = { item: PermissionsDemoItem };
type View = 'before' | 'after';

const VIEWS: { id: View; label: string }[] = [
  { id: 'before', label: 'Before' },
  { id: 'after', label: 'After' },
];

// Una tarjeta de permisos que cambia en silencio: sin animación ni aviso, a propósito.
// Ese cambio inadvertido es justo lo que el artículo quiere que el lector pruebe.
export default function PermissionsDemo({ item }: PermissionsDemoProps) {
  const [view, setView] = useState<View>('before');
  const permissions = view === 'before' ? item.before : item.after;

  // Tell the motion context when this demo is on screen, so the fog holds still.
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const { register, unregister, lock } = useMotion();
  const { play } = useSound();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) register(id);
      else unregister(id);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      unregister(id);
    };
  }, [id, register, unregister]);

  function handleSelect(next: View) {
    lock(); // used once: the background stays still from now on
    if (next !== view) play('change');
    setView(next);
  }

  return (
    <div
      ref={ref}
      className='flex flex-col items-start gap-(--space-lg) bg-(--panel) p-(--space-lg) font-(family-name:--font-ui) text-(length:--text-ui) leading-(--leading-note) [-webkit-backdrop-filter:blur(var(--blur-panel))] [backdrop-filter:blur(var(--blur-panel))] [box-shadow:inset_0_1px_0_var(--panel-edge)] [transition:var(--theme-transition)]'
    >
      <div className='flex w-full min-w-[min(var(--card-min),100%)] flex-col gap-(--space-md) border-(color:--fg) border-solid p-(--space-lg) [border-width:var(--border-width)] [transition:var(--theme-transition)] sm:w-auto'>
        <div className='flex flex-col gap-(--space-2xs) border-(color:--line) border-solid pb-(--space-md) [border-bottom-width:var(--border-width)] [transition:var(--theme-transition)]'>
          <span className='font-(weight:--weight-medium)'>{item.person}</span>
          <span className='text-(color:--muted) text-(length:--text-meta)'>{item.role}</span>
        </div>
        <ul className='flex flex-col gap-(--space-xs)'>
          {permissions.map((permission) => (
            <li key={permission}>{permission}</li>
          ))}
        </ul>
      </div>
      <div
        role='group'
        aria-label='Permissions state'
        className='inline-flex border-(color:--fg) border-solid [border-width:var(--border-width)] [transition:var(--theme-transition)]'
      >
        {VIEWS.map(({ id, label }) => (
          <button
            key={id}
            type='button'
            aria-pressed={view === id}
            onClick={() => handleSelect(id)}
            className={`min-h-(--tap) cursor-pointer px-(--space-lg) text-(length:--text-meta) [transition:var(--theme-transition)] ${
              view === id ? 'bg-(--fg) text-(--bg)' : 'bg-transparent text-(color:--fg)'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

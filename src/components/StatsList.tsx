import type { Stat } from '../content/articles';

type StatsListProps = { stats: Stat[] };

// Cifras destacadas en columna de definición: la etiqueta se lee primero, el valor se ve arriba.
export default function StatsList({ stats }: StatsListProps) {
  return (
    <dl className='flex flex-wrap gap-x-(--space-3xl) gap-y-(--space-lg) font-(family-name:--font-ui)'>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className='flex min-w-[min(var(--media-min),100%)] flex-1 flex-col-reverse gap-(--space-xs) border-(--fg) border-solid pt-(--space-md) [border-top-width:var(--border-width)] [transition:var(--theme-transition)]'
        >
          <dt className='text-(length:--text-meta) leading-(--leading-note)'>
            {stat.label}
          </dt>
          <dd className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-h2) leading-(--leading-title)'>
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

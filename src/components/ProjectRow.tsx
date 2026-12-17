import { Link } from 'react-router';

type ProjectRowProps = {
  number: string;
  title: string;
  year?: string;
  /** Without `to`, the row is greyed out and not clickable. */
  to?: string;
};

// Four columns: number, title, year, arrow. Both kinds of row share them so they line up.
const ROW =
  'grid grid-cols-[var(--index-number-width)_minmax(0,1fr)_auto_var(--index-arrow-width)] items-baseline gap-(--space-lg) border-(color:--fg) border-solid py-(--space-lg) [border-top-width:var(--border-width)]';
const TITLE = 'font-(family-name:--font-read) text-(length:--text-index) leading-(--leading-index)';

export default function ProjectRow({ number, title, year, to }: ProjectRowProps) {
  if (!to) {
    return (
      <div className={`${ROW} text-(--muted)`}>
        <span>{number}</span>
        <span className={TITLE}>{title}</span>
        <span>—</span>
      </div>
    );
  }

  return (
    // `group` lets the children react when the pointer is over the whole row.
    <Link to={to} className={`group ${ROW}`}>
      <span>{number}</span>
      <span className={`${TITLE} underline-offset-(--underline-offset) group-hover:underline`}>
        {title}
      </span>
      <span>{year}</span>
      <span
        aria-hidden='true'
        className='text-(length:--text-arrow) transition-[translate] duration-(--duration-arrow) group-hover:translate-x-(--shift-arrow)'
      >
        →
      </span>
    </Link>
  );
}

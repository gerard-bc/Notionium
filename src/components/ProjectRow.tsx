import { Link } from 'react-router';
import { useSound } from './useSound';

type ProjectRowProps = {
  title: string;
  year: string;
  to: string;
};

// Three columns: title, year, arrow.
const ROW =
  'grid grid-cols-[minmax(0,1fr)_auto_var(--index-arrow-width)] items-baseline gap-(--space-lg) border-(color:--fg) border-solid py-(--row-pad) [border-top-width:var(--border-width)]';
const TITLE = 'font-(family-name:--font-read) text-(length:--text-index) leading-(--leading-index)';

export default function ProjectRow({ title, year, to }: ProjectRowProps) {
  const { play } = useSound();

  return (
    // `group` lets the children react when the pointer is over the whole row.
    <Link
      to={to}
      className={`group ${ROW}`}
      onClick={() => play('navigate')}
    >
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

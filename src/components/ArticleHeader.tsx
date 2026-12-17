import { Link } from 'react-router';
import ThemeToggle from './ThemeToggle';

type ArticleHeaderProps = { siteName: string };

export default function ArticleHeader({ siteName }: ArticleHeaderProps) {
  return (
    <header className='flex flex-wrap items-center justify-between gap-(--space-md) px-(--page-pad) text-(length:--text-meta)'>
      <Link
        to='/'
        className='inline-flex min-h-(--tap) items-center underline-offset-(--underline-offset) hover:underline'
      >
        ← Index
      </Link>
      <div className='flex flex-wrap items-center gap-(--space-lg)'>
        <span>{siteName}</span>
        <ThemeToggle />
      </div>
    </header>
  );
}

import { Link } from 'react-router';
import type { Article } from '../content/articles';
import ThemeToggle from './ThemeToggle';
import { useSound } from './useSound';

type ArticleRailProps = { article: Article; siteName: string };

// Metadata rail: back-link, site name, number / year / topic and the theme switch.
// From the `rail` breakpoint up it sits left of the article and is sticky, so the back-link and
// the switch stay reachable while reading. Below it, the rail drops under the article.
export default function ArticleRail({ article, siteName }: ArticleRailProps) {
  const { play } = useSound();

  return (
    // Last in the column below the breakpoint, first in the row above it.
    // `self-stretch` gives the sticky child a tall parent to slide inside.
    <aside className='enter-fade order-last flex flex-col font-(family-name:--font-ui) text-(length:--text-meta) rail:order-first rail:flex-[1_1_var(--rail-basis)] rail:self-stretch'>
      <div className='flex flex-col items-start gap-(--space-2xl) rail:sticky rail:top-(--page-pad)'>
        <span>{siteName}</span>
        <dl className='grid grid-cols-[auto_auto] gap-x-(--space-lg) gap-y-(--space-xs)'>
          <dt className='text-(--muted)'>Year</dt>
          <dd>{article.year}</dd>
          <dt className='text-(--muted)'>Topic</dt>
          <dd>{article.topic}</dd>
        </dl>
        <ThemeToggle />
        <Link
          to='/'
          onClick={() => play('navigate')}
          className='inline-flex min-h-(--tap) items-center gap-(--space-xs) underline-offset-(--underline-offset) hover:underline'
        >
          {/* Return arrow, then a lowercase label. */}
          <svg
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='size-(--icon-size) fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:var(--icon-stroke)]'
          >
            <path d='M20 4v7a4 4 0 0 1-4 4H4m0 0 5-5m-5 5 5 5' />
          </svg>
          back
        </Link>
      </div>
    </aside>
  );
}

import { Link } from 'react-router';
import SiteLinks from './SiteLinks';

export default function ArticleFooter() {
  return (
    <footer className='mx-(--page-pad) flex flex-wrap items-end justify-between gap-(--space-lg) border-(color:--fg) border-solid pt-(--space-3xl) text-(length:--text-footer) leading-(--leading-note) [border-top-width:var(--border-width)] [transition:var(--theme-transition)]'>
      <Link
        to='/'
        className='inline-flex min-h-(--tap) items-center underline-offset-(--underline-offset) hover:underline'
      >
        ← Back to index
      </Link>
      <SiteLinks />
    </footer>
  );
}

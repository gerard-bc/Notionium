import SiteLinks from './SiteLinks';

export default function ArticleFooter() {
  return (
    <footer className='flex flex-wrap items-end justify-end gap-(--space-lg) border-(color:--fg) border-solid pt-(--space-3xl) text-(length:--text-footer) leading-(--leading-note) [border-top-width:var(--border-width)] [transition:var(--theme-transition)]'>
      <SiteLinks />
    </footer>
  );
}

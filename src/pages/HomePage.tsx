import ProjectRow from '../components/ProjectRow';
import SiteLinks from '../components/SiteLinks';
import ThemeToggle from '../components/ThemeToggle';
import { listArticles } from '../content/articles';
import site from '../content/site.json';

export default function HomePage() {
  const articles = listArticles();

  return (
    // Everything fits one window: spacing shrinks with the window height (see --home-gap in tokens.css).
    <div className='flex min-h-dvh flex-col justify-between gap-(--home-gap) px-(--page-pad) py-(--home-pad-y) text-(length:--text-meta)'>
      <header className='flex flex-wrap items-center justify-between gap-(--space-md)'>
        <span>{site.section}</span>
        <ThemeToggle />
      </header>

      <main className='flex w-full max-w-(--title-max) flex-col gap-(--home-block-gap)'>
        <div className='flex flex-col gap-(--space-lg)'>
          <h1 className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-intro) leading-(--leading-home) tracking-(--tracking-title)'>
            {site.intro}
          </h1>
          <p className='font-(family-name:--font-read) text-(color:--muted) text-(length:--text-body)'>
            {site.introNote}
          </p>
        </div>

        <nav
          aria-label='Articles'
          className='flex flex-col border-(color:--fg) border-solid [border-bottom-width:var(--border-width)]'
        >
          {articles.map(({ slug, article }) => (
            <ProjectRow
              key={slug}
              title={article.title}
              year={article.year}
              to={`/proyectos/${slug}`}
            />
          ))}
        </nav>
      </main>

      <footer className='flex flex-wrap items-end justify-end gap-(--space-lg) text-(length:--text-footer) leading-(--leading-note)'>
        <SiteLinks />
      </footer>
    </div>
  );
}

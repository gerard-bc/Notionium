import ProjectRow from '../components/ProjectRow';
import SiteLinks from '../components/SiteLinks';
import ThemeToggle from '../components/ThemeToggle';
import { listArticles } from '../content/articles';
import site from '../content/site.json';

/** Greyed rows shown after the published articles. */
const UPCOMING = 2;

const toNumber = (n: number) => String(n).padStart(2, '0');

export default function HomePage() {
  const articles = listArticles();

  return (
    // Header, content and footer spread over the full height of the window.
    <div className='flex min-h-screen flex-col justify-between gap-(--space-4xl) p-(--page-pad) text-(length:--text-meta)'>
      <header className='flex flex-wrap items-center justify-between gap-(--space-md)'>
        <span>{site.section}</span>
        <ThemeToggle />
      </header>

      <main className='ml-auto flex w-full max-w-(--title-max) flex-col gap-(--space-3xl)'>
        <div className='flex flex-col gap-(--space-md) text-right font-(family-name:--font-display) font-(weight:--weight-bold)'>
          <h1 className='text-(length:--text-h1-home) leading-(--leading-home) tracking-(--tracking-title)'>
            {site.name}
          </h1>
          <p className='text-(length:--text-subtitle)'>{site.tagline}</p>
        </div>

        <nav
          aria-label='Articles'
          className='flex flex-col border-(color:--fg) border-solid [border-bottom-width:var(--border-width)]'
        >
          {articles.map(({ slug, article }) => (
            <ProjectRow
              key={slug}
              number={article.number}
              title={article.title}
              year={article.year}
              to={`/proyectos/${slug}`}
            />
          ))}
          {Array.from({ length: UPCOMING }, (_, i) => (
            <ProjectRow key={i} number={toNumber(articles.length + i + 1)} title='Coming soon' />
          ))}
        </nav>
      </main>

      <footer className='flex flex-wrap items-end justify-between gap-(--space-lg) text-(length:--text-footer) leading-(--leading-note)'>
        <div className='flex flex-col'>
          <span>{site.footerTitle}</span>
          <span>{site.year}</span>
        </div>
        <SiteLinks />
      </footer>
    </div>
  );
}

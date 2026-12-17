import type { Article } from '../content/articles';
import MediaSlot from './MediaSlot';

type ArticleHeroProps = { article: Article };

export default function ArticleHero({ article }: ArticleHeroProps) {
  return (
    <section className='flex flex-col gap-(--space-2xl)'>
      <div className='flex flex-wrap items-end justify-between gap-(--space-2xl) px-(--page-pad)'>
        <dl className='grid grid-cols-[auto_auto] gap-x-(--space-lg) gap-y-(--space-xs) text-(length:--text-meta)'>
          <dt>No.</dt>
          <dd>{article.number}</dd>
          <dt>Year</dt>
          <dd>{article.year}</dd>
          <dt>Topic</dt>
          <dd>{article.topic}</dd>
        </dl>
        <div className='ml-auto flex max-w-(--title-max) flex-col gap-(--space-md) text-right'>
          <h1 className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-h1-project) leading-(--leading-title) tracking-(--tracking-title)'>
            {article.title}
          </h1>
          <p className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-subtitle)'>
            {article.subtitle}
          </p>
        </div>
      </div>
      {/* Sin padding derecho: la imagen llega al borde de la ventana. Solo si el artículo tiene imagen. */}
      {(article.heroLabel || article.heroSrc) && (
        <MediaSlot
          label={article.heroLabel ?? ''}
          src={article.heroSrc}
          alt={article.heroAlt}
          className='ml-auto aspect-(--hero-ratio) w-(--hero-width) min-w-[min(var(--media-min),100%)]'
        />
      )}
    </section>
  );
}

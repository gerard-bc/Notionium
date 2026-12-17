import type { Article } from '../content/articles';
import MediaSlot from './MediaSlot';

type ArticleHeroProps = { article: Article };

export default function ArticleHero({ article }: ArticleHeroProps) {
  return (
    <section className='flex flex-col gap-(--space-2xl)'>
      <div className='flex max-w-(--title-max) flex-col gap-(--space-md)'>
        <h1 className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-h1-project) leading-(--leading-title) tracking-(--tracking-title) break-words'>
          {article.title}
        </h1>
        <p className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-subtitle)'>
          {article.subtitle}
        </p>
      </div>
      {/* Only if the article has an image. */}
      {(article.heroLabel || article.heroSrc) && (
        <MediaSlot
          label={article.heroLabel ?? ''}
          src={article.heroSrc}
          alt={article.heroAlt}
          className='aspect-(--hero-ratio) w-full'
        />
      )}
    </section>
  );
}

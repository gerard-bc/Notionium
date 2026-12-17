import { useParams } from 'react-router';
import ArticleBlocks from '../components/ArticleBlocks';
import ArticleFooter from '../components/ArticleFooter';
import ArticleHero from '../components/ArticleHero';
import ArticleRail from '../components/ArticleRail';
import { ENTER_MAX, enter } from '../components/enter';
import site from '../content/site.json';
import { getArticle } from '../content/articles';

export default function ArticlePage() {
  const { slug = '' } = useParams();
  const article = getArticle(slug);

  if (!article) {
    return (
      <main className='min-h-screen p-(--page-pad)'>
        <p>Article not found</p>
      </main>
    );
  }

  return (
    // One column below the `rail` breakpoint (the rail sits at the bottom, see ArticleRail).
    // From the breakpoint up: a row, with a wide gap between the rail and the content.
    <div className='flex min-h-screen flex-col gap-(--space-3xl) px-(--page-pad) pt-(--page-pad) pb-(--page-pad-bottom) rail:flex-row rail:items-start rail:gap-x-(--rail-gap)'>
      <ArticleRail article={article} siteName={site.name} />
      <main className='flex min-w-0 flex-col gap-(--section-gap) rail:flex-[999_1_var(--content-basis)]'>
        <div className='enter' style={enter(1)}>
          <ArticleHero article={article} />
        </div>
        <ArticleBlocks blocks={article.blocks} />
        <div className='enter' style={enter(ENTER_MAX + 1)}>
          <ArticleFooter />
        </div>
      </main>
    </div>
  );
}

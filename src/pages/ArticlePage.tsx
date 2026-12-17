import { useParams } from 'react-router';
import ArticleBlocks from '../components/ArticleBlocks';
import ArticleFooter from '../components/ArticleFooter';
import ArticleHeader from '../components/ArticleHeader';
import ArticleHero from '../components/ArticleHero';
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
    // Las secciones van en columna separadas por --section-gap; sin padding lateral
    // aquí porque la imagen principal debe llegar al borde derecho.
    <div className='flex min-h-screen flex-col gap-(--section-gap) pt-(--page-pad) pb-(--page-pad-bottom)'>
      <ArticleHeader siteName={site.name} />
      <main className='flex flex-col gap-(--section-gap)'>
        <ArticleHero article={article} />
        <ArticleBlocks blocks={article.blocks} />
      </main>
      <ArticleFooter />
    </div>
  );
}

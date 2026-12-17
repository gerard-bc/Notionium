import type { Block } from '../content/articles';
import ArticleFigure from './ArticleFigure';
import TextSection from './TextSection';

type ArticleBlocksProps = { blocks: Block[] };

// Dibuja cada bloque con su componente, en el orden en que aparece en el JSON.
export default function ArticleBlocks({ blocks }: ArticleBlocksProps) {
  return (
    <>
      {blocks.map((block, i) => {
        // `block.type` decide el componente; TypeScript avisa si añades un tipo y olvidas dibujarlo.
        switch (block.type) {
          case 'text':
            return <TextSection key={i} block={block} />;
          case 'figure':
            return <ArticleFigure key={i} block={block} />;
        }
      })}
    </>
  );
}

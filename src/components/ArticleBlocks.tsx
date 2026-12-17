import type { Block } from '../content/articles';
import ArticleFigure from './ArticleFigure';
import { ENTER_MAX, enter } from './enter';
import TextSection from './TextSection';

type ArticleBlocksProps = { blocks: Block[] };

// Dibuja cada bloque con su componente, en el orden en que aparece en el JSON.
export default function ArticleBlocks({ blocks }: ArticleBlocksProps) {
  return (
    <>
      {blocks.map((block, i) => {
        // `block.type` decide el componente; TypeScript avisa si añades un tipo y olvidas dibujarlo.
        let content;
        switch (block.type) {
          case 'text':
            content = <TextSection block={block} />;
            break;
          case 'figure':
            content = <ArticleFigure block={block} />;
            break;
        }
        // Each block fades in on its own wrapper; the stagger stops at ENTER_MAX.
        return (
          <div key={i} className='enter' style={enter(Math.min(2 + i, ENTER_MAX))}>
            {content}
          </div>
        );
      })}
    </>
  );
}

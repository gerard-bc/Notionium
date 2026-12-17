import type { FigureBlock } from '../content/articles';
import MediaSlot from './MediaSlot';

type ArticleFigureProps = { block: FigureBlock };

export default function ArticleFigure({ block }: ArticleFigureProps) {
  return (
    <figure className='flex flex-col gap-(--space-md) pl-(--page-pad)'>
      <MediaSlot
        label={block.label}
        src={block.src}
        alt={block.alt}
        className='aspect-(--figure-ratio) w-(--figure-width) min-w-[min(var(--media-min),100%)]'
      />
      {block.caption && (
        <figcaption className='text-(length:--text-meta)'>{block.caption}</figcaption>
      )}
      {block.link && (
        <a
          href={block.link.href}
          {...(block.link.href.startsWith('http')
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          className='inline-flex min-h-(--tap) items-center self-start text-(length:--text-meta) underline underline-offset-(--underline-offset)'
        >
          {block.link.text}
        </a>
      )}
    </figure>
  );
}

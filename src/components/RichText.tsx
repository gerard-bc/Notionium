import type { Paragraph } from '../content/articles';

type RichTextProps = { segments: Paragraph };

// Dibuja los trozos de un párrafo aplicando cursiva, negrita y enlace donde toquen.
export default function RichText({ segments }: RichTextProps) {
  return (
    <>
      {segments.map((segment, i) => {
        let node: React.ReactNode = segment.text;

        if (segment.em) node = <em>{node}</em>;
        if (segment.strong) {
          // Serif solo tiene pesos 400 y 500: los subtítulos usan la fuente de títulos en negrita.
          node = (
            <strong className='font-(family-name:--font-display) font-(weight:--weight-bold) text-(length:--text-ui)'>
              {node}
            </strong>
          );
        }
        if (segment.href) {
          const external = segment.href.startsWith('http');
          node = (
            <a
              href={segment.href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className='underline underline-offset-(--underline-offset)'
            >
              {node}
            </a>
          );
        }
        return <span key={i}>{node}</span>;
      })}
    </>
  );
}

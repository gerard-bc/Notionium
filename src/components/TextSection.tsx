import type { TextBlock } from '../content/articles';
import PermissionsDemo from './PermissionsDemo';
import ReferenceList from './ReferenceList';
import RichText from './RichText';
import StatsList from './StatsList';

type TextSectionProps = { block: TextBlock };

export default function TextSection({ block }: TextSectionProps) {
  return (
    // En pantallas estrechas la etiqueta y el texto no caben en una fila y se apilan solos (flex-wrap).
    <section className='flex flex-wrap gap-x-(--space-4xl) gap-y-(--space-lg) px-(--page-pad)'>
      <h2 className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-h2) leading-(--leading-lead) flex-[1_1_var(--label-basis)] pt-(--space-2xs)'>
        {block.lead}
      </h2>
      <div className='flex max-w-(--measure) flex-[999_1_var(--body-basis)] flex-col gap-(--space-lg) pt-(--space-md) font-(family-name:--font-read) text-(length:--text-body) leading-(--leading-body)'>
        {block.content.map((item, i) => {
          // Un párrafo es una lista de trozos; lo demás es un objeto con su propia clave.
          if (Array.isArray(item)) {
            // Un párrafo solo de negrita es un subtítulo: lo acercamos al texto que le sigue.
            const isSubheading = item.every((segment) => segment.strong);
            return (
              <p key={i} className={isSubheading ? '-mb-(--space-sm)' : ''}>
                <RichText segments={item} />
              </p>
            );
          }
          if ('stats' in item) return <StatsList key={i} stats={item.stats} />;
          if ('demo' in item) return <PermissionsDemo key={i} item={item} />;
          return <ReferenceList key={i} references={item.references} />;
        })}
      </div>
    </section>
  );
}

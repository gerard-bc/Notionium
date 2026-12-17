import type { TextBlock } from '../content/articles';
import PermissionsDemo from './PermissionsDemo';
import ReferenceList from './ReferenceList';
import RichText from './RichText';
import SectionLabel from './SectionLabel';
import StatsList from './StatsList';

type TextSectionProps = { block: TextBlock };

export default function TextSection({ block }: TextSectionProps) {
  return (
    // One column inside the article: label, lead sentence, then the text.
    <section className='flex flex-col gap-(--space-lg)'>
      {block.heading && <SectionLabel>{block.heading}</SectionLabel>}
      {block.lead && (
        <h2 className='font-(family-name:--font-display) font-(--weight-bold) text-(length:--text-h2) leading-(--leading-lead) break-words'>
          {block.lead}
        </h2>
      )}
      <div className='flex max-w-(--measure) flex-col gap-(--space-lg) font-(family-name:--font-read) text-(length:--text-body) leading-(--leading-body)'>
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

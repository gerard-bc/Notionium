type ReferenceListProps = { references: string[] };

export default function ReferenceList({ references }: ReferenceListProps) {
  return (
    <ul className='flex flex-col gap-(--space-md) font-(family-name:--font-ui) text-(length:--text-meta) leading-(--leading-note)'>
      {references.map((reference) => (
        <li key={reference}>{reference}</li>
      ))}
    </ul>
  );
}

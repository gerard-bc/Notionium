// Small section label ("Introduction", "Conclusions"). Uses --font-label so it can
// diverge from the headings later.
export default function SectionLabel({ children }: { children: string }) {
  return (
    <span className='font-(family-name:--font-label) text-(color:--muted) text-(length:--text-meta) tracking-(--tracking-label)'>
      {children}
    </span>
  );
}

import site from '../content/site.json';

/** Personal links, shown in the footer of every page. */
export default function SiteLinks() {
  return (
    <div className='flex flex-wrap items-center justify-end gap-x-(--space-lg)'>
      {site.links.map((link) => {
        const isLinkedIn = link.icon === 'linkedin';
        return (
          <a
            key={link.href}
            href={link.href}
            target='_blank'
            rel='noopener noreferrer'
            // An icon-only link needs a name for screen readers.
            aria-label={isLinkedIn ? link.text : undefined}
            className={`inline-flex min-h-(--tap) items-center gap-(--space-xs) underline-offset-(--underline-offset) ${
              isLinkedIn
                ? 'min-w-(--tap) justify-center hover:opacity-70'
                : 'font-(weight:--weight-medium) text-(length:--text-ui) underline decoration-(length:--border-width)'
            }`}
          >
            {isLinkedIn ? (
              // LinkedIn mark, drawn with strokes so it follows the text colour.
              <svg
                viewBox='0 0 24 24'
                aria-hidden='true'
                className='size-(--icon-size-lg) fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:var(--icon-stroke)]'
              >
                <path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z' />
                <rect x='2' y='9' width='4' height='12' />
                <circle cx='4' cy='4' r='2' />
              </svg>
            ) : (
              <>
                {link.text}
                <span aria-hidden='true'>↗</span>
              </>
            )}
          </a>
        );
      })}
    </div>
  );
}

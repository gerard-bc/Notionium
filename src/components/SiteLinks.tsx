import site from '../content/site.json';

/** Personal links, shown in the footer of every page. */
export default function SiteLinks() {
  return (
    <div className='flex flex-col items-end'>
      {site.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex min-h-(--tap) items-center underline-offset-(--underline-offset) hover:underline'
        >
          {link.text}
        </a>
      ))}
    </div>
  );
}

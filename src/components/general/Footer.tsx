import { links, profile } from '@/resources/profile';

/** The end of every page. The bottom space keeps it clear of the phone navigation. */
export default function Footer() {
  return (
    <footer className="shell on-dark flex flex-col gap-2 bg-ink pb-28 pt-10 text-base md:flex-row md:items-center md:justify-between md:pb-10">
      <p>{`${profile.name}, ${profile.city}, ${profile.region}`}</p>
      <ul className="flex flex-wrap gap-x-6">
        {[...links, { label: 'Email', href: `mailto:${profile.email}` }].map(({ label, href }) => (
          <li key={href}>
            <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="link inline-flex min-h-11 items-center">{label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

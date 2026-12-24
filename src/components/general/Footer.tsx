import { links, profile } from '@/resources/profile';

const linkClass = 'flex h-10 items-center rounded-sm transition-colors hover:text-foreground';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>{`© ${new Date().getFullYear()} ${profile.name}, ${profile.city}`}</p>
        <ul className="flex flex-wrap gap-x-6">
          {links.map(link => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href={`mailto:${profile.email}`} className={linkClass}>Email</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

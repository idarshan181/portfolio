'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { profile } from '@/resources/profile';
import { ThemeToggle } from './ThemeToggle';

const navItems = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Now', href: '/now' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="shell flex h-14 items-center justify-between">
        <Link href="/" className="rounded-sm text-[15px] font-medium">{profile.name}</Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="mr-2 hidden sm:block">
            <ul className="flex items-center gap-1">
              {navItems.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    className={cn(
                      'flex h-9 items-center rounded-md px-3 text-sm transition-colors hover:text-foreground',
                      isCurrent(item.href) ? 'text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />
          <Button asChild variant="inverse">
            <Link href="/contact" aria-current={isCurrent('/contact') ? 'page' : undefined}>Contact</Link>
          </Button>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Menu" className="-mr-2 sm:hidden">
                <Menu aria-hidden strokeWidth={1.5} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={12} className="w-48 sm:hidden">
              {navItems.map(item => (
                <DropdownMenuItem key={item.href} asChild className="h-11 px-3 text-[15px]">
                  <Link href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { profile } from '@/resources/profile';

type Props = {
  /** The h1. */
  title: string;
  lead?: string;
  className?: string;
  children?: React.ReactNode;
};

/** The top of every page except the home page: my name, and one large heading that says the point. */
export default function Page({ title, lead, className, children }: Props) {
  return (
    <div className={cn('shell relative bg-steel pb-20 pt-28 md:pb-28 md:pt-40', className)}>
      <Link href="/" prefetch={false} className="absolute left-[var(--gutter)] top-4 flex min-h-12 items-center font-display text-xl font-black tracking-[-.02em]">{profile.name}</Link>
      <h1 className="max-w-[13em] text-section">{title}</h1>
      {lead && <p className="mt-6 max-w-[34em] text-lead">{lead}</p>}
      {children}
    </div>
  );
}

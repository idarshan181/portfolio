import type { CareerRole } from '@/resources/about';
import { cn } from '@/lib/utils';
import { career } from '@/resources/about';
import { profile } from '@/resources/profile';

const rowClass = 'grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8';

export default function CareerTimeline() {
  const today = new Date();
  // Whole months since January of the first year. The axis ends with the current month.
  const firstYear = Math.min(...career.flatMap(({ roles }) => roles.map(role => role.from[0])));
  const months = (year: number, month: number) => (year - firstYear) * 12 + month;
  const total = months(today.getFullYear(), today.getMonth() + 1);
  const percent = (n: number) => `${(n / total) * 100}%`;
  const years = Array.from({ length: today.getFullYear() - firstYear + 1 }, (_, i) => firstYear + i);

  const bar = ({ from, to }: CareerRole) => {
    const start = months(...from) - 1;
    const end = to ? months(...to) : total;
    return { left: percent(start), width: percent(end - start) };
  };

  return (
    <div>
      <div className={rowClass} aria-hidden>
        <div className="relative h-8 md:col-start-2">
          {years.map(year => (
            <span key={year} className="absolute font-mono text-xs text-faint" style={{ left: percent(months(year, 1) - 1) }}>{year}</span>
          ))}
        </div>
      </div>
      <ol>
        {career.map(({ org, roles }) => (
          <li key={org} className="border-t py-6 md:py-0">
            <div className={rowClass}>
              <h3 className="font-medium md:pb-1 md:pt-6">{org}</h3>
              <Track years={years} left={year => percent(months(year, 1) - 1)} className="hidden md:block" />
            </div>
            <ol>
              {roles.map((role, i) => (
                <li key={role.title} className={rowClass}>
                  <div className={cn('flex items-baseline justify-between gap-4 pt-3 text-[15px] md:py-2', i === roles.length - 1 && 'md:pb-6')}>
                    <p className={role.to ? 'text-muted-foreground' : 'text-foreground'}>{role.title}</p>
                    <p className="shrink-0 text-sm tabular-nums text-faint">{role.period}</p>
                  </div>
                  <Track years={years} left={year => percent(months(year, 1) - 1)} className="mt-2 h-4 md:mt-0 md:h-auto">
                    <span
                      className={cn('absolute top-0.5 h-3 rounded-sm md:top-3', role.title === profile.role ? 'bg-primary' : 'bg-muted-foreground')}
                      style={bar(role)}
                    />
                  </Track>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  );
}

type TrackProps = {
  years: number[];
  left: (year: number) => string;
  className?: string;
  children?: React.ReactNode;
};

function Track({ years, left, className, children }: TrackProps) {
  return (
    <div className={cn('relative', className)} aria-hidden>
      {years.map(year => <span key={year} className="absolute inset-y-0 border-l" style={{ left: left(year) }} />)}
      {children}
    </div>
  );
}

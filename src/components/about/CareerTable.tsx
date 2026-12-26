/* eslint-disable jsx-a11y/no-redundant-roles, jsx-a11y/no-interactive-element-to-noninteractive-role -- Safari drops the table roles when display is grid or block */
import type { Paint } from '@/resources/profile';
import { cn } from '@/lib/utils';
import { career } from '@/resources/profile';

const paints: Record<Paint, string> = { white: 'bg-white', ink: 'on-dark bg-graphite', yellow: 'bg-yellow' };

/** The rack from the home page as a table, newest first. The roles are written out because a grid takes away the table meaning. */
export default function CareerTable({ labelledBy }: { labelledBy: string }) {
  return (
    <table role="table" aria-labelledby={labelledBy} className="block w-full rounded-lg bg-ink p-2 text-left sm:p-3">
      <thead role="rowgroup" className="sr-only">
        <tr role="row">{['What', 'Where', 'Kind', 'When'].map(head => <th key={head} role="columnheader" scope="col">{head}</th>)}</tr>
      </thead>
      <tbody role="rowgroup" className="grid gap-1.5">
        {career.map(({ title, org, period, kind, paint }) => (
          <tr key={title + org} role="row" className={cn('grid grid-cols-[auto_1fr] items-baseline gap-x-[.35em] rounded-md px-4 py-4 sm:px-7 sm:py-5 md:grid-cols-[auto_1fr_auto]', paints[paint])}>
            <th role="rowheader" scope="row" className="col-span-2 text-balance font-display text-title font-black tracking-[-.02em] md:col-span-3">{title}</th>
            <td role="cell" className="font-bold after:content-[',']">{org}</td>
            <td role="cell">{kind.toLowerCase()}</td>
            <td role="cell" className="col-span-2 md:col-span-1">{period}</td>
          </tr>
        )).toReversed()}
      </tbody>
    </table>
  );
}

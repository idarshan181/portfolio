import { career } from '@/resources/profile';

/** On phones each text stops under the rack until the next one pushes it away. */
const card = 'sticky top-[calc(50svh+20px)] pb-12 md:static md:w-[min(29vw,440px)] md:pb-0 flat:!static flat:!pb-0';
const step = 'shell h-svh md:flex md:items-center flat:!h-auto';

/** One screen of scrolling for each step. The scene slides out the unit that belongs to it: see scenes/rack.ts. */
export default function Career() {
  return (
    <section id="career" data-nav="career" aria-labelledby="career-title" className="relative flat:bg-white flat:py-20">
      <div className="shell h-[95svh] pt-[calc(50svh+20px)] md:flex md:h-[80svh] md:items-center md:pt-0 flat:!h-auto flat:!pb-12 flat:!pt-0">
        <h2 id="career-title" className={`${card} md:text-[clamp(2.5rem,3.7vw,4.25rem)]`}>Ten years from student to technical leader</h2>
      </div>
      <ol data-steps className="flat:grid flat:gap-12 flat:md:grid-cols-2">
        {career.map(({ title, org, period, line }) => (
          <li key={title + org} className={step}>
            <div className={card}>
              <p className="font-bold">{period}</p>
              <h3 className="mt-2 text-[1.625rem] md:mt-3 md:text-[clamp(1.75rem,3vw,3.25rem)]">{title}</h3>
              <p className="mt-2 text-lead font-bold">{org}</p>
              <p className="mt-2 max-w-[30em] text-lead md:mt-4">{line}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

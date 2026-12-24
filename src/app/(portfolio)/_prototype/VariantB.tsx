// PROTOTYPE B: engineer / terminal. Sticky spec sidebar, dense log-style main column, data tables.
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import Link from 'next/link';

import { draft } from './data';

const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'] });
const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500'] });

export const name = 'Engineer / terminal';

const spec = [
  ['role', 'full-stack developer'],
  ['based', 'st. john\'s, nl · NST'],
  ['focus', 'apis · data pipelines · rag'],
  ['stack', 'ts · python · postgres · aws'],
  ['edu', 'MASc comp. eng., memorial'],
];

export default function VariantB() {
  return (
    <div className={`${sans.className} proto fixed inset-0 z-[60] text-base overflow-y-auto bg-[#121212] text-[#d8d4cc]`}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-32 pt-8 lg:grid-cols-[300px_1fr]">
        <aside className={`${mono.className} text-[13px] lg:sticky lg:top-8 lg:h-fit`}>
          <p className="text-[#f2a541]">~/darshan</p>
          <h1 className="mt-3 text-2xl font-semibold text-white">{draft.name}</h1>
          <dl className="mt-6 space-y-1.5">
            {spec.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[4.5rem_1fr]">
                <dt className="text-[#8a857c]">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex items-center gap-2 border border-[#2a2a2a] px-3 py-2">
            <span className="size-2 rounded-full bg-[#7bc96f]" />
            <span>now @ focus fs + western u</span>
          </div>
          <nav className="mt-8 grid gap-1 text-[#8a857c]">
            {[['/about', 'about'], ['/projects', 'projects'], ['/resume', 'resume.pdf'], ['/dashboard', 'listening'], ['/contact', 'contact']].map(([href, label]) => (
              <Link key={href} href={href!} className="hover:text-[#f2a541]">
                →
                {' '}
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex gap-4">
            {draft.links.map(l => (
              <a key={l.label} href={l.href} className="underline decoration-[#444] underline-offset-4 hover:text-white">{l.label.toLowerCase()}</a>
            ))}
          </div>
        </aside>

        <main>
          <p className="max-w-[60ch] text-xl leading-relaxed text-white">{draft.statement}</p>

          <div className={`${mono.className} mt-10 grid border border-[#2a2a2a] sm:grid-cols-3`}>
            {draft.proof.map(p => (
              <div key={p.figure} className="border-[#2a2a2a] p-5 sm:border-l sm:first:border-l-0">
                <p className="text-3xl font-semibold text-[#f2a541]">{p.figure}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#8a857c]">{p.label}</p>
              </div>
            ))}
          </div>

          <h2 className={`${mono.className} mt-16 text-sm text-[#8a857c]`}>$ git log --author=darshan --career</h2>
          <ol className="mt-4 border-l border-[#2a2a2a]">
            {draft.experience.map(e => (
              <li key={e.role + e.timeframe} className="relative pb-8 pl-6">
                <span className="absolute -left-[5px] top-1.5 size-[9px] bg-[#f2a541]" />
                <p className={`${mono.className} text-xs text-[#8a857c]`}>{e.timeframe}</p>
                <p className="mt-1 text-white">
                  {e.role}
                  <span className="text-[#8a857c]">
                    {' @ '}
                    {e.company}
                  </span>
                </p>
                <ul className="mt-2 space-y-1 text-sm leading-relaxed">
                  {e.achievements.slice(0, 2).map(a => (
                    <li key={a} className="before:mr-2 before:text-[#555] before:content-['-']">{a}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h2 className={`${mono.className} mt-10 text-sm text-[#8a857c]`}>$ ls ./projects</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className={`${mono.className} text-xs text-[#8a857c]`}>
                <tr className="border-b border-[#2a2a2a]">
                  <th className="py-2 pr-4 font-normal">name</th>
                  <th className="py-2 pr-4 font-normal">what</th>
                  <th className="py-2 pr-4 font-normal">stack</th>
                  <th className="py-2 font-normal">links</th>
                </tr>
              </thead>
              <tbody>
                {draft.projects.map(p => (
                  <tr key={p.id} className="border-b border-[#2a2a2a] align-top">
                    <td className={`${mono.className} py-3 pr-4 text-white`}>{p.id}</td>
                    <td className="max-w-[38ch] py-3 pr-4">{p.description.split('. ')[0]}</td>
                    <td className={`${mono.className} py-3 pr-4 text-xs text-[#8a857c]`}>{p.tags.slice(0, 3).join(', ')}</td>
                    <td className={`${mono.className} space-x-3 whitespace-nowrap py-3 text-xs`}>
                      {p.github && <a href={p.github} className="text-[#f2a541] hover:underline">src</a>}
                      {p.demo && <a href={p.demo} className="text-[#f2a541] hover:underline">live</a>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

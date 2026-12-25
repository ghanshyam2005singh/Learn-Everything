import { IntentLink as Link } from '@/components/navigation/IntentLink';
import { tracks } from '@/content/tracks';
import type { Track } from '@/types';

const ROADMAP_IDS = [
  'javascript',
  'nodejs',
  'system-design',
  'databases',
  'dsa',
  'typescript',
  'react',
  'nextjs',
  'webdev',
  'devops',
  'placement',
  'behavioral',
  'ai-engineering',
  'engineering-practice',
  'aws',
];

const features = [
  {
    number: '01',
    title: 'Understand the fundamentals',
    description: 'Learn concepts, the problems they solve, and the trade-offs behind common engineering choices.',
  },
  {
    number: '02',
    title: 'Practise by building',
    description: 'Work from small command-line tools to APIs, real-time systems, and production-style projects.',
  },
  {
    number: '03',
    title: 'Measure and improve',
    description: 'Use tests, profiling, latency measurements, and debugging to make changes based on evidence.',
  },
];

const COMPUTER_FUNDAMENTALS_IDS = ['operating-systems', 'dbms', 'oops', 'computer-networks'];

function TrackCard({ track }: { track: Track }) {
  const content = (
    <div className="h-full rounded-xl border border-slate-800 bg-slate-900/80 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-slate-900">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-xs font-semibold tracking-widest text-cyan-300">{track.icon}</span>
        <span className="text-xs text-slate-400">{track.lessonCount ? `${track.lessonCount}+ lessons` : 'Explore'}</span>
      </div>
      <h3 className="mb-2 font-semibold text-slate-100">{track.name}</h3>
      <p className="text-sm leading-6 text-slate-300">{track.description}</p>
      <span className="mt-5 inline-flex text-sm font-medium text-slate-200">
        Open track <span className="ml-2" aria-hidden="true">→</span>
      </span>
    </div>
  );

  return track.available ? (
    <Link href={`/${track.id}`} prefetch={false} className="block h-full rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">
      {content}
    </Link>
  ) : (
    <div className="h-full opacity-60">{content}</div>
  );
}

export default function HomePage() {
  const roadmapTracks = ROADMAP_IDS
    .map((id) => tracks.find((track) => track.id === id))
    .filter((track): track is Track => Boolean(track));
  const computerFundamentalsTracks = COMPUTER_FUNDAMENTALS_IDS
    .map((id) => tracks.find((track) => track.id === id))
    .filter((track): track is Track => Boolean(track));
  const supplementaryTracks = tracks.filter(
    (track) => !ROADMAP_IDS.includes(track.id) && !COMPUTER_FUNDAMENTALS_IDS.includes(track.id)
  );

  const stats = [
    { label: 'Lessons', value: '400+' },
    { label: 'Challenges', value: '50+' },
    { label: 'Projects', value: '50+' },
    { label: 'Interview questions', value: '200+' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080b12] text-slate-100 selection:bg-cyan-300/30">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_50%_-20%,rgba(34,211,238,0.16),transparent_65%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-12rem] top-[35rem] h-96 w-96 rounded-full bg-amber-400/[0.06] blur-3xl" />
      <header className="relative border-b border-slate-800/80 bg-[#080b12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight text-slate-100">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-cyan-300 font-mono text-xs font-bold text-slate-950">L/</span>
            Learning
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm text-slate-300">
            <a href="#roadmap" className="transition-colors hover:text-cyan-200">Roadmap</a>
            <a href="#computer-fundamentals" className="hidden transition-colors hover:text-cyan-200 sm:inline">Computer fundamentals</a>
            <a href="#approach" className="transition-colors hover:text-cyan-200">Approach</a>
            <a href="#supplementary" className="hidden transition-colors hover:text-cyan-200 sm:inline">More tracks</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="relative grid gap-10 border-b border-slate-800/80 py-16 sm:py-24 md:grid-cols-[1.4fr_0.6fr] md:items-end">
          <div>
            <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              A practical engineering curriculum
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
              Learn the craft.
              <br />
              Build the instincts.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              A structured path from JavaScript and backend fundamentals through databases, algorithms, system design, and hands-on engineering practice.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/javascript"
                prefetch={false}
                className="inline-flex items-center rounded-md bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                Begin with JavaScript <span className="ml-3" aria-hidden="true">→</span>
              </Link>
              <Link
                href="/engineering-practice"
                prefetch={false}
                className="inline-flex items-center rounded-md border border-slate-700 px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-amber-300/60 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                Browse projects
              </Link>
            </div>
          </div>
          <aside className="rounded-r-xl border-l-2 border-amber-300/80 bg-slate-900/45 py-4 pl-5 pr-4 md:mb-1">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-200">Suggested starting sequence</p>
            <ol className="mt-4 space-y-2 text-sm text-slate-200">
              {['JavaScript', 'Node.js', 'System Design (HLD, LLD)', 'Databases', 'DSA', 'TypeScript'].map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <section aria-label="Platform overview" className="grid grid-cols-2 border-b border-slate-800/80 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`py-6 ${index > 0 ? 'border-l border-slate-800 pl-5 sm:pl-7' : ''}`}>
              <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </section>

        <section id="roadmap" className="scroll-mt-8 py-16 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">01 / Learning path</p>
              <h2 className="text-3xl font-semibold tracking-tight text-white">The roadmap</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-300">
              Start with programming and backend foundations, then move into design, data, algorithms, and broader specializations.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roadmapTracks.map((track, index) => (
              <Link
                key={track.id}
                href={`/${track.id}`}
                prefetch={false}
                className="group flex min-h-40 gap-4 rounded-xl border border-slate-800 bg-slate-900/65 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                <span className="pt-1 font-mono text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-slate-100">{track.name}</span>
                    <span className="font-mono text-xs text-cyan-200">{track.icon}</span>
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-slate-300">{track.description}</span>
                  <span className="mt-4 block text-xs font-medium text-slate-400 group-hover:text-cyan-200">
                    {track.lessonCount ? `${track.lessonCount}+ lessons` : 'Open track'} <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="computer-fundamentals" className="scroll-mt-8 border-t border-slate-800/80 py-16 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">02 / Core computer science</p>
              <h2 className="text-3xl font-semibold tracking-tight text-white">Computer Fundamentals</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-300">
              Build a deeper understanding of the systems behind applications: operating systems, databases, object-oriented design, and networks.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {computerFundamentalsTracks.map((track) => <TrackCard key={track.id} track={track} />)}
          </div>
        </section>

        <section id="approach" className="scroll-mt-8 border-t border-slate-800/80 py-16 sm:py-20">
          <div className="mb-8">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">02 / How to learn</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white">Knowledge that transfers to real work</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.number} className="rounded-xl border border-slate-800 bg-slate-900/65 p-6">
                <p className="font-mono text-xs text-amber-200">{feature.number}</p>
                <h3 className="mt-5 font-semibold text-slate-100">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {supplementaryTracks.length > 0 && (
          <section id="supplementary" className="scroll-mt-8 border-t border-slate-800/80 py-16 sm:py-20">
            <div className="mb-8">
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">03 / Additional study</p>
              <h2 className="text-3xl font-semibold tracking-tight text-white">More tracks</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {supplementaryTracks.map((track) => <TrackCard key={track.id} track={track} />)}
            </div>
          </section>
        )}
      </main>

      <footer className="relative border-t border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Learning Platform</p>
          <a href="https://ghanshyam-singh.me" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cyan-200">
            Built by Ghanshyam Singh
          </a>
        </div>
      </footer>
    </div>
  );
}

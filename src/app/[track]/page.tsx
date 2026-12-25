import { IntentLink as Link } from '@/components/navigation/IntentLink';
import { getLessons, getChallenges, getProjects, getInterviewQuestions } from '@/lib/content';
import { notFound } from 'next/navigation';

const TRACK_META: Record<string, { name: string; icon: string; color: string }> = {
  javascript:       { name: 'JavaScript',                  icon: 'JS',  color: 'from-yellow-500 to-amber-500'   },
  nodejs:           { name: 'Node.js',                     icon: 'ND',  color: 'from-green-600 to-emerald-600'  },
  'system-design':  { name: 'System Design (HLD, LLD)',     icon: 'SD',  color: 'from-teal-500 to-cyan-600'      },
  'operating-systems': { name: 'Operating Systems',       icon: 'OS',  color: 'from-emerald-500 to-teal-600'   },
  dbms:             { name: 'DBMS Fundamentals',           icon: 'DB',  color: 'from-blue-500 to-indigo-600'    },
  oops:             { name: 'Object-Oriented Programming', icon: 'OO',  color: 'from-fuchsia-500 to-purple-600' },
  'computer-networks': { name: 'Computer Networks',        icon: 'CN',  color: 'from-cyan-500 to-blue-600'      },
  databases:        { name: 'Databases',                   icon: 'DB',  color: 'from-sky-500 to-blue-600'       },
  dsa:              { name: 'DSA',                         icon: 'DS',  color: 'from-violet-500 to-purple-600'  },
  typescript:       { name: 'TypeScript',                  icon: 'TS',  color: 'from-blue-500 to-blue-600'      },
  react:            { name: 'React',                       icon: 'RE',  color: 'from-cyan-500 to-sky-500'       },
  nextjs:           { name: 'Next.js',                     icon: 'NX',  color: 'from-gray-700 to-gray-900'      },
  webdev:           { name: 'Web Development',             icon: 'WD',  color: 'from-pink-500 to-rose-600'      },
  devops:           { name: 'DevOps',                      icon: 'DO',  color: 'from-orange-500 to-amber-600'   },
  aws:              { name: 'AWS Notes',                   icon: 'AW',  color: 'from-orange-400 to-amber-500'   },
  placement:        { name: 'Placement & Interview Prep',  icon: 'PL',  color: 'from-indigo-500 to-violet-600'  },
  behavioral:       { name: 'Behavioral Interviews',       icon: 'BEH', color: 'from-cyan-500 to-blue-500'      },
  'ai-engineering': { name: 'AI Engineering Fundamentals', icon: 'AI',  color: 'from-purple-500 to-pink-500'    },
  'engineering-practice': { name: 'Engineering Practice', icon: 'EP', color: 'from-slate-600 to-slate-800' },
};

export default async function TrackOverviewPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const meta = TRACK_META[track];
  if (!meta) notFound();

  const lessons = getLessons(track);
  const challenges = getChallenges(track);
  const projects = getProjects(track);
  const interviewQuestions = getInterviewQuestions(track);
  const firstLesson = lessons[0];

  const sections = [
    ...(lessons.length > 0 ? [{ href: `/${track}/lessons`, icon: '📚', label: 'Lessons', count: lessons.length, desc: 'From basics to advanced' }] : []),
    ...(challenges.length > 0 ? [{ href: `/${track}/practice`, icon: '⚡', label: 'Challenges', count: challenges.length, desc: 'Coding challenges' }] : []),
    ...(projects.length > 0 ? [{ href: `/${track}/projects`, icon: '🛠', label: 'Projects', count: projects.length, desc: 'Build real things' }] : []),
    ...(interviewQuestions.length > 0 ? [{ href: `/${track}/interview`, icon: '🎯', label: 'Interview', count: interviewQuestions.length, desc: 'Q&A with answers' }] : []),
    ...(lessons.length > 0 ? [
      { href: `/${track}/revision`, icon: '📋', label: 'Revision', count: '5', desc: 'Quick cheat sheets' },
      { href: `/${track}/playground`, icon: '▶', label: 'Playground', count: '∞', desc: 'Free code editor' },
    ] : []),
  ];

  return (
    <div>
      {/* Hero */}
      <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.12),transparent_55%),linear-gradient(135deg,#111827,#0b1019)] p-6 sm:p-8">
        <div className="absolute right-8 top-8 hidden font-mono text-8xl font-bold tracking-tighter text-white/[0.025] sm:block" aria-hidden="true">
          {meta.icon}
        </div>
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 font-mono text-lg font-semibold text-cyan-100">
          {meta.icon}
        </div>
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Learning path</p>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{meta.name} Track</h1>
        <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
          Learn {meta.name} through guided lessons, practical examples, common mistakes, and interview-focused revision.
        </p>

        {firstLesson && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/${track}/lessons/${firstLesson.slug}`}
              className="rounded-lg bg-cyan-300 px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              Start Learning →
            </Link>
            <Link
              href={`/${track}/lessons`}
              className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition-colors hover:border-amber-200/60 hover:bg-slate-800/70 hover:text-white"
            >
              View All Lessons
            </Link>
          </div>
        )}
      </div>

      {/* Sections grid */}
      <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            prefetch={false}
            className="group rounded-xl border border-slate-800 bg-slate-900/65 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-slate-900"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-2xl">{s.icon}</span>
              <span className="font-mono text-2xl font-semibold text-cyan-100">{s.count}</span>
            </div>
            <h3 className="font-semibold text-slate-100 group-hover:text-cyan-100">{s.label}</h3>
            <p className="mt-1 text-sm text-slate-400">{s.desc}</p>
          </Link>
        ))}
      </div>

      {/* Lesson categories preview */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-white">What You Will Learn</h2>
        {Array.from(new Set(lessons.map((l) => l.category))).map((cat) => {
          const catLessons = lessons.filter((l) => l.category === cat);
          return (
            <div key={cat} className="mb-4 rounded-xl border border-slate-800 bg-slate-900/55 p-4">
              <h3 className="mb-2 font-semibold text-slate-100">{cat}</h3>
              <div className="flex flex-wrap gap-2">
                {catLessons.map((l) => (
                  <Link
                    key={l.id}
                    href={`/${track}/lessons/${l.slug}`}
                    prefetch={false}
                    className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-300/40 hover:bg-slate-800 hover:text-cyan-100"
                  >
                    {l.title}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

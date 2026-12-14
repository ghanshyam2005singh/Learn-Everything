import Link from 'next/link';
import { getDSASections, getDSAStats } from '@/lib/dsa';

export default function DSAOverviewPage() {
  const sections = getDSASections();
  const stats = getDSAStats();

  return (
    <div className="mx-auto max-w-6xl p-6">
      {/* Header */}
      <div className="mb-8 rounded-2xl border border-slate-800 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.12),transparent_55%),linear-gradient(135deg,#111827,#0b1019)] p-6 sm:p-8">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Structured practice path</p>
        <div className="mb-2 flex items-center gap-3">
          <span className="text-3xl">🧠</span>
          <h1 className="text-3xl font-semibold tracking-tight text-white">DSA Mastery</h1>
        </div>
        <p className="max-w-2xl leading-7 text-slate-300">
          A structured path from C++ and complexity fundamentals to core DSA patterns,
          graph and dynamic-programming problems, and advanced interview techniques.
          Learn the idea, trace examples, then practise with explained C++ solutions.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Sections', value: stats.sections, icon: '📚' },
          { label: 'Total Topics', value: stats.totalTopics, icon: '🎯' },
          { label: 'Lessons', value: stats.lessons, icon: '📖' },
          { label: 'Problems', value: stats.problems, icon: '⚡' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-900/65 p-4 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-semibold text-white">{s.value}</div>
            <div className="text-sm text-slate-300">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section, idx) => {
          const topics = section.topics ?? section.subsections?.flatMap((s) => s.topics) ?? [];
          const easy = topics.filter((t) => t.difficulty === 'easy').length;
          const medium = topics.filter((t) => t.difficulty === 'medium').length;
          const hard = topics.filter((t) => t.difficulty === 'hard').length;
          const firstTopic = topics[0];

          return (
            <Link
              key={section.id}
              href={firstTopic ? `/dsa/topic/${firstTopic.slug}` : '/dsa'}
              prefetch={false}
              className="group rounded-xl border border-slate-800 bg-slate-900/65 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-slate-900"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-2xl text-white">
                  {section.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-slate-400">#{String(idx + 1).padStart(2, '0')}</span>
                    <h3 className="truncate text-sm font-semibold text-slate-100 transition-colors group-hover:text-cyan-100">
                      {section.title}
                    </h3>
                  </div>
                  <p className="mb-3 line-clamp-2 text-xs leading-5 text-slate-300">{section.description}</p>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-slate-300">{topics.length} topics</span>
                    {easy > 0 && <span className="text-green-300">{easy}E</span>}
                    {medium > 0 && <span className="text-amber-200">{medium}M</span>}
                    {hard > 0 && <span className="text-red-300">{hard}H</span>}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

import { IntentLink as Link } from '@/components/navigation/IntentLink';
import { getLessons } from '@/lib/content';
import { Badge } from '@/components/ui/Badge';
import { formatTime } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function LessonsPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const lessons = getLessons(track);
  if (!lessons.length) notFound();

  const grouped = lessons.reduce((acc, l) => {
    if (!acc[l.category]) acc[l.category] = [];
    acc[l.category].push(l);
    return acc;
  }, {} as Record<string, typeof lessons>);

  return (
    <div>
      <div className="mb-8 border-b border-slate-800 pb-6">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Study guide</p>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-white">Lessons</h1>
        <p className="text-slate-300">{lessons.length} lessons from beginner to advanced.</p>
      </div>

      {Object.entries(grouped).map(([category, catLessons]) => (
        <div key={category} className="mb-8">
          <h2 className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-slate-300">
            {category}
          </h2>
          <div className="space-y-2">
            {catLessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/${track}/lessons/${lesson.slug}`}
                prefetch={false}
                className="group flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/55 p-4 transition-all hover:border-cyan-300/40 hover:bg-slate-900"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-sm font-mono text-slate-300">
                    {lesson.order}
                  </span>
                  <div>
                    <span className="font-medium text-slate-100 transition-colors group-hover:text-cyan-100">
                      {lesson.title}
                    </span>
                    <p className="mt-0.5 hidden text-xs leading-5 text-slate-400 sm:block">{lesson.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                  <Badge variant={lesson.difficulty}>{lesson.difficulty}</Badge>
                  <span className="hidden text-xs text-slate-400 sm:block">{formatTime(lesson.estimatedTime)}</span>
                  <span className="text-slate-400 transition-colors group-hover:text-cyan-200">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

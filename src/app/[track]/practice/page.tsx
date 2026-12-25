import { IntentLink as Link } from '@/components/navigation/IntentLink';
import { getChallenges } from '@/lib/content';
import { Badge } from '@/components/ui/Badge';
import { notFound } from 'next/navigation';

export default async function PracticePage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const challenges = getChallenges(track);
  if (!challenges.length) notFound();

  const topics = Array.from(new Set(challenges.map((c) => c.topic)));

  const grouped = challenges.reduce((acc, c) => {
    if (!acc[c.topic]) acc[c.topic] = [];
    acc[c.topic].push(c);
    return acc;
  }, {} as Record<string, typeof challenges>);

  return (
    <div>
      <div className="mb-8 border-b border-slate-800 pb-6">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Deliberate practice</p>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-white">Practice Challenges</h1>
        <p className="text-slate-300">{challenges.length} challenges across {topics.length} topics. Write code, see output, reveal solution.</p>
      </div>

      {Object.entries(grouped).map(([topic, topicChallenges]) => (
        <div key={topic} className="mb-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">{topic}</h2>
          <div className="space-y-2">
            {topicChallenges.map((c) => (
              <Link
                key={c.id}
                href={`/${track}/practice/${c.slug}`}
                prefetch={false}
                className="group flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/55 p-4 transition-colors hover:border-cyan-300/40 hover:bg-slate-900"
              >
                <div>
                  <span className="font-medium text-slate-100 group-hover:text-cyan-100">{c.title}</span>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{c.description}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                  <Badge variant={c.difficulty}>{c.difficulty}</Badge>
                  <span className="text-slate-400 group-hover:text-cyan-200">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

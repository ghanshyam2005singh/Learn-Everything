import { IntentLink as Link } from '@/components/navigation/IntentLink';
import { getProjects } from '@/lib/content';
import { Badge } from '@/components/ui/Badge';
import { notFound } from 'next/navigation';

export default async function ProjectsPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const projects = getProjects(track);
  if (!projects.length) notFound();

  const grouped = projects.reduce((acc, p) => {
    const key = p.phase ?? p.difficulty;
    if (!acc[key]) acc[key] = [];
    acc[key].push(p);
    return acc;
  }, {} as Record<string, typeof projects>);

  const order = Array.from(new Set(projects.map((project) => project.phase ?? project.difficulty)));

  return (
    <div>
      <div className="mb-8 border-b border-slate-800 pb-6">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Build and apply</p>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-white">Projects</h1>
        <p className="text-slate-300">Build real projects from scratch. Step-by-step guides with hints and solutions.</p>
      </div>

      {order.filter((section) => grouped[section]).map((section) => (
        <div key={section} className="mb-10">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-300">{section}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {grouped[section].map((project) => (
              <Link
                key={project.id}
                href={`/${track}/projects/${project.slug}`}
                prefetch={false}
                className="group rounded-xl border border-slate-800 bg-slate-900/55 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-slate-900"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-slate-100 group-hover:text-cyan-100">{project.title}</h3>
                  <Badge variant={project.difficulty}>{project.difficulty}</Badge>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="rounded border border-slate-700/80 bg-slate-800 px-2 py-0.5 text-xs text-slate-300">{tech}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>⏱ {project.estimatedTime}</span>
                  <span>{project.steps.length} steps →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

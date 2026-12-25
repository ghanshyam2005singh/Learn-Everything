import { getChallenges, getInterviewQuestions, getLessons, getProjects } from '@/lib/content';
import { TrackLayout } from '@/components/layout/TrackLayout';
import { notFound } from 'next/navigation';

const VALID_TRACKS = ['javascript', 'typescript', 'databases', 'operating-systems', 'dbms', 'oops', 'computer-networks', 'devops', 'system-design', 'nodejs', 'nextjs', 'react', 'webdev', 'placement', 'behavioral', 'ai-engineering', 'engineering-practice'];

export function generateStaticParams() {
  return VALID_TRACKS.map((track) => ({ track }));
}

export const dynamicParams = false;

export default async function TrackRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  if (!VALID_TRACKS.includes(track)) notFound();

  const lessons = getLessons(track);
  const lessonNavigation = lessons.map(({ id, slug, title, category, order }) => ({
    id,
    slug,
    title,
    category,
    order,
  }));
  const visibleSections = [
    ...(lessons.length > 0 ? ['Lessons', 'Revision', 'Playground'] : []),
    ...(getChallenges(track).length > 0 ? ['Practice'] : []),
    ...(getProjects(track).length > 0 ? ['Projects'] : []),
    ...(getInterviewQuestions(track).length > 0 ? ['Interview'] : []),
  ];

  return (
    <TrackLayout track={track} lessons={lessonNavigation} visibleSections={visibleSections}>
      {children}
    </TrackLayout>
  );
}

import type { Difficulty, Lesson } from '@/types';
import { getFundamentalsCodeExamples } from './codeExamples';

interface FundamentalsLesson {
  slug: string;
  title: string;
  category: string;
  description: string;
  difficulty: Difficulty;
  estimatedTime: number;
  content: string;
  commonMistakes: string[];
  keyTakeaways: string[];
  questions?: { question: string; answer: string; difficulty: Difficulty }[];
  exercise?: {
    title: string;
    description: string;
    starterCode: string;
    solution: string;
    hints: string[];
  };
}

export function createFundamentalsLessons(track: string, definitions: FundamentalsLesson[]): Lesson[] {
  return definitions.map((definition, index) => ({
    id: `${track}-${definition.slug}`,
    slug: definition.slug,
    title: definition.title,
    description: definition.description,
    category: definition.category,
    order: index + 1,
    difficulty: definition.difficulty,
    estimatedTime: definition.estimatedTime,
    content: definition.content,
    codeExamples: getFundamentalsCodeExamples(track, definition.slug),
    commonMistakes: definition.commonMistakes,
    interviewQuestions: [],
    exercises: [],
    keyTakeaways: definition.keyTakeaways,
    ...(index > 0 ? { prevLesson: definitions[index - 1].slug } : {}),
    ...(index < definitions.length - 1 ? { nextLesson: definitions[index + 1].slug } : {}),
  }));
}

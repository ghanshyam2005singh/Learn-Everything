'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { getInterviewQuestions } from '@/lib/content';
import { Badge } from '@/components/ui/Badge';
import type { Difficulty } from '@/types';

const DIFFICULTIES: Difficulty[] = ['beginner', 'intermediate', 'advanced'];

export default function InterviewPage() {
  const { track } = useParams<{ track: string }>();
  const questions = getInterviewQuestions(track);
  const [filter, setFilter] = useState<Difficulty | 'all'>('all');
  const [practiceMode, setPracticeMode] = useState(false);
  const [open, setOpen] = useState<Set<number>>(new Set());

  const filtered = filter === 'all' ? questions : questions.filter((q) => q.difficulty === filter);

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div>
      <div className="mb-8">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Explain what you know</p>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-white">Interview Prep</h1>
        <p className="text-slate-300">{questions.length} questions with detailed answers. Toggle Practice Mode to hide answers.</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${filter === 'all' ? 'bg-cyan-300 text-slate-950' : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'}`}
          >
            All ({questions.length})
          </button>
          {DIFFICULTIES.map((d) => {
            const count = questions.filter((q) => q.difficulty === d).length;
            return (
              <button
                key={d}
                onClick={() => setFilter(d)}
                className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${filter === d ? 'bg-cyan-300 text-slate-950' : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'}`}
              >
                {d} ({count})
              </button>
            );
          })}
        </div>
        <button
          onClick={() => { setPracticeMode((m) => !m); setOpen(new Set()); }}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${practiceMode ? 'border border-amber-300/40 bg-amber-300/10 text-amber-100' : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'}`}
        >
          {practiceMode ? '📖 Practice Mode ON' : '📝 Practice Mode'}
        </button>
      </div>

      {practiceMode && (
        <div className="mb-4 rounded-xl border border-amber-300/25 bg-amber-300/[0.07] p-3 text-xs text-amber-100">
          Practice mode: answers are hidden. Click a question to reveal its answer.
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((q, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/55">
            <button
              onClick={() => toggle(i)}
              className="flex w-full items-start justify-between px-4 py-4 text-left transition-colors hover:bg-slate-800/70"
            >
              <div className="flex items-start gap-3 flex-1">
                <Badge variant={q.difficulty}>{q.difficulty}</Badge>
                <span className="text-sm leading-relaxed text-slate-100">{q.question}</span>
              </div>
              <span className="text-slate-500 flex-shrink-0 ml-3 mt-0.5">{open.has(i) ? '▲' : '▼'}</span>
            </button>
            {open.has(i) && (
              <div className="space-y-3 border-t border-slate-800 bg-slate-950/35 px-4 py-4">
                <p className="text-slate-300 text-sm leading-relaxed">{q.answer}</p>
                {q.tip && (
                  <p className="text-amber-200 text-xs">💡 {q.tip}</p>
                )}
                {q.followUp && q.followUp.length > 0 && (
                  <div>
                    <p className="mb-1 text-xs text-slate-300">Follow-up:</p>
                    <ul className="space-y-0.5">
                      {q.followUp.map((fu, j) => (
                        <li key={j} className="text-xs text-slate-300">• {fu}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

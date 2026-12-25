'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { DSATopic, DSASection } from '@/types/dsa';
import { explainCppLines, formatCppCode } from '@/content/dsa/code-explanations';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface Props {
  topic: DSATopic;
  section: DSASection;
}

/* ─── helpers ───────────────────────────────────────────────────────── */

function CopyBtn({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000); }}
      className="text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 rounded"
    >
      {done ? '✓ Copied' : 'Copy'}
    </button>
  );
}

function ReadonlyCode({ code, language = 'cpp' }: { code: string; language?: string }) {
  const lines = code.split('\n').length;
  const height = Math.min(Math.max(lines * 20 + 16, 80), 500);
  return (
    <div className="rounded-xl overflow-hidden border border-gray-700/50">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1e1e2e]">
        <span className="text-[11px] text-gray-400 font-mono uppercase tracking-wide">{language}</span>
        <CopyBtn text={code} />
      </div>
      <MonacoEditor
        height={height}
        language={language}
        value={code}
        theme="vs-dark"
        options={{
          readOnly: true, minimap: { enabled: false }, scrollBeyondLastLine: false,
          fontSize: 13, lineNumbers: 'on', folding: false,
          scrollbar: { vertical: 'hidden', horizontal: 'hidden' },
          renderLineHighlight: 'none', overviewRulerBorder: false,
          wordWrap: 'on',
        }}
      />
    </div>
  );
}

/* renders **bold** and `code` inline */
function Prose({ text }: { text: string }) {
  const html = text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-gray-100 font-semibold">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-gray-700 text-violet-300 text-[0.82em] font-mono">$1</code>')
    .replace(/\n/g, '<br/>');
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#111827] border border-gray-800 rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ emoji, title }: { emoji: string; title: string }) {
  return (
    <h3 className="flex items-center gap-2 text-base font-bold text-gray-100 mb-4">
      <span>{emoji}</span> {title}
    </h3>
  );
}

/* ─── LESSON VIEW ──────────────────────────────────────────────────── */
function LessonView({ topic }: { topic: DSATopic }) {
  return (
    <div className="space-y-6">
      {topic.introduction && (
        <Card className="border-l-4 border-l-blue-500">
          <SectionTitle emoji="💡" title="What is this?" />
          <p className="text-gray-300 leading-relaxed text-sm"><Prose text={topic.introduction} /></p>
        </Card>
      )}

      {topic.theory && (
        <Card>
          <SectionTitle emoji="📖" title="Theory" />
          <div className="space-y-3 text-sm leading-relaxed text-gray-300 [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-gray-100 [&_h3]:mb-2 [&_h3]:font-semibold [&_h3]:text-gray-100 [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-gray-100 [&_code]:rounded [&_code]:bg-gray-800 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-violet-300 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-gray-900 [&_pre]:p-4 [&_table]:mb-3 [&_table]:w-full [&_table]:border-collapse [&_th]:border-b [&_th]:border-gray-700 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-gray-100 [&_td]:border-b [&_td]:border-gray-800 [&_td]:px-3 [&_td]:py-2">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{topic.theory}</ReactMarkdown>
          </div>
        </Card>
      )}

      {topic.complexity && (
        <Card>
          <SectionTitle emoji="⚡" title="Time & Space Complexity" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
            {[
              { label: 'Time Complexity', value: topic.complexity.time },
              { label: 'Space Complexity', value: topic.complexity.space },
              topic.complexity.best ? { label: 'Best Case', value: topic.complexity.best } : null,
              topic.complexity.average ? { label: 'Average Case', value: topic.complexity.average } : null,
              topic.complexity.worst ? { label: 'Worst Case', value: topic.complexity.worst } : null,
            ].filter(Boolean).map((c) => (
              <div key={c!.label} className="bg-gray-800 rounded-xl p-3 text-center">
                <div className="text-[11px] text-gray-500 mb-1">{c!.label}</div>
                <div className="font-mono text-sm font-bold text-violet-400">{c!.value}</div>
              </div>
            ))}
          </div>
          {topic.complexity.note && (
            <p className="text-xs text-gray-500 italic mt-2">{topic.complexity.note}</p>
          )}
        </Card>
      )}

      {topic.codeExamples && topic.codeExamples.length > 0 && (
        <Card>
          <SectionTitle emoji="💻" title="Code Examples" />
          <div className="space-y-6">
            {topic.codeExamples.map((ex, i) => (
              <div key={i}>
                {ex.title && <p className="text-sm font-semibold text-gray-300 mb-2">{ex.title}</p>}
                <ReadonlyCode code={ex.code} language={ex.language ?? 'cpp'} />
                {ex.explanation && (
                  <p className="mt-2 text-xs text-gray-400 leading-relaxed">{ex.explanation}</p>
                )}
                {ex.dryRun && (
                  <div className="mt-2 bg-gray-800 rounded-lg px-4 py-3">
                    <span className="text-[11px] text-gray-500 font-semibold uppercase tracking-wide">Dry Run: </span>
                    <span className="text-xs text-gray-300">{ex.dryRun}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {topic.revisionNotes && topic.revisionNotes.length > 0 && (
        <Card className="border-l-4 border-l-amber-500">
          <SectionTitle emoji="⚡" title="Quick Revision" />
          <ul className="space-y-2">
            {topic.revisionNotes.map((note, i) => (
              <li key={i} className="flex gap-2 text-sm text-amber-200">
                <span className="text-amber-500 mt-0.5 shrink-0">▶</span>
                <Prose text={note} />
              </li>
            ))}
          </ul>
        </Card>
      )}

      {topic.keyTakeaways && topic.keyTakeaways.length > 0 && (
        <Card className="border-l-4 border-l-green-500">
          <SectionTitle emoji="🎯" title="Key Takeaways" />
          <ul className="space-y-2">
            {topic.keyTakeaways.map((t, i) => (
              <li key={i} className="flex gap-2 text-sm text-green-200">
                <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                <Prose text={t} />
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

/* ─── PROBLEM VIEW ─────────────────────────────────────────────────── */
function ProblemView({ topic }: { topic: DSATopic }) {
  const approach = topic.approaches?.[0];
  const rawSolution = approach?.code ?? topic.solution ?? approach?.solutionWithComments ?? '';
  const solutionCode = rawSolution ? formatCppCode(rawSolution) : '';
  const lineExplanations = solutionCode ? explainCppLines(solutionCode) : [];
  const testCode = topic.testCode ? formatCppCode(topic.testCode) : '';

  return (
    <div className="space-y-6">
      {topic.leetcodeUrl && (
        <a
          href={topic.leetcodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 px-5 py-4 bg-[#1a1a2e] border border-orange-500/40 rounded-2xl hover:border-orange-500 hover:bg-[#1f1f3a] transition-all group"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔗</span>
            <div>
              <p className="text-sm font-bold text-orange-400 group-hover:text-orange-300">View problem on LeetCode</p>
              <p className="text-xs text-gray-500">Open the original statement and submit your solution</p>
            </div>
          </div>
          <span className="text-orange-500 group-hover:translate-x-1 transition-transform text-lg">→</span>
        </a>
      )}

      {topic.problemStatement && (
        <Card>
          <SectionTitle emoji="📋" title="Problem Statement" />
          <p className="text-gray-300 leading-relaxed text-sm mb-4"><Prose text={topic.problemStatement} /></p>
          {topic.constraints && topic.constraints.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Constraints</p>
              <ul className="space-y-1">
                {topic.constraints.map((constraint, index) => (
                  <li key={index} className="text-xs font-mono text-gray-400 flex gap-2"><span className="text-gray-600">•</span>{constraint}</li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}

      {topic.examples && topic.examples.length > 0 && (
        <Card>
          <SectionTitle emoji="🧪" title="Test Cases" />
          <div className="space-y-4">
            {topic.examples.map((example, index) => (
              <div key={index} className="bg-gray-900 rounded-xl border border-gray-700/50 overflow-hidden">
                <div className="px-4 py-2 bg-gray-800/50 border-b border-gray-700/50">
                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Test case {index + 1}</span>
                </div>
                <div className="p-4 font-mono text-sm space-y-2">
                  <div className="flex gap-3"><span className="text-gray-500 w-16 shrink-0">Input:</span><span className="text-cyan-300">{example.input}</span></div>
                  <div className="flex gap-3"><span className="text-gray-500 w-16 shrink-0">Expected:</span><span className="text-green-300 font-semibold">{example.output}</span></div>
                  {example.explanation && <p className="mt-2 pt-2 border-t border-gray-700/50 text-xs text-gray-300 font-sans">{example.explanation}</p>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {(approach || topic.solutionExplanation) && (
        <Card>
          <SectionTitle emoji="🧠" title="Algorithm and Reasoning" />
          {approach?.intuition && <p className="mb-4 text-sm text-blue-100 leading-relaxed"><Prose text={approach.intuition} /></p>}
          {approach?.steps && approach.steps.length > 0 && (
            <ol className="space-y-3 mb-5">
              {approach.steps.map((step, index) => (
                <li key={index} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                  <span className="w-6 h-6 rounded-full bg-violet-900/60 border border-violet-700/50 text-violet-300 text-xs font-bold flex items-center justify-center shrink-0">{index + 1}</span>
                  <span><Prose text={step} /></span>
                </li>
              ))}
            </ol>
          )}
          {topic.solutionExplanation && !/code implements|implementation below follows|ordered steps|method implements|listed steps/i.test(topic.solutionExplanation) && (
            <p className="mb-4 text-sm text-gray-300 leading-relaxed"><Prose text={topic.solutionExplanation} /></p>
          )}
          {approach && (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-800 rounded-xl p-4 text-center"><div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Time</div><div className="font-mono text-base font-bold text-green-400">{approach.complexity.time}</div></div>
              <div className="bg-gray-800 rounded-xl p-4 text-center"><div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Space</div><div className="font-mono text-base font-bold text-blue-400">{approach.complexity.space}</div></div>
            </div>
          )}
          {approach?.dryRun && <div className="mt-4 bg-gray-800/60 rounded-xl p-4"><p className="text-[11px] font-bold text-amber-500 uppercase tracking-widest mb-2">Worked example</p><p className="text-xs text-gray-300 leading-relaxed">{approach.dryRun}</p></div>}
        </Card>
      )}

      {solutionCode && (
        <Card>
          <SectionTitle emoji="💻" title="C++ Solution" />
          <ReadonlyCode code={solutionCode} language="cpp" />
          {lineExplanations.length > 0 && (
            <div className="mt-5">
              <h4 className="mb-3 text-sm font-semibold text-gray-200">Line-by-line explanation</h4>
              <ol className="space-y-2">
                {lineExplanations.map((line) => (
                  <li key={line.lineNumber} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-2 rounded-lg bg-gray-900/70 p-3 text-sm">
                    <span className="font-mono text-xs text-violet-400">{line.lineNumber}</span>
                    <div className="min-w-0">
                      <code className="block overflow-x-auto whitespace-pre font-mono text-xs text-cyan-200">{line.code}</code>
                      <p className="mt-1 text-xs leading-relaxed text-gray-400">{line.explanation}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {testCode && (
            <div className="mt-6 border-t border-gray-800 pt-5">
              <h4 className="mb-2 text-sm font-semibold text-gray-200">C++ test-case code</h4>
              <p className="mb-3 text-xs leading-relaxed text-gray-400">
                Add assertions after the solution function. Each assertion calls the function with one input and checks that its result equals the expected answer. If every assertion passes, the program prints the success message.
              </p>
              <ReadonlyCode code={testCode} language="cpp" />
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

/* ─── MAIN EXPORT ──────────────────────────────────────────────────── */
export default function TopicClient({ topic, section }: Props) {
  return (
    <div className="min-h-full bg-[#0d1117] text-gray-200">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 flex-wrap">
          <Link href="/dsa" className="hover:text-gray-300 transition-colors">DSA</Link>
          <span>›</span>
          <span className={`px-2 py-0.5 rounded text-[11px] bg-linear-to-r ${section.color} text-white font-medium`}>
            {section.icon} {section.title.split(' ')[0]}
          </span>
          <span>›</span>
          <span className="text-gray-400">{topic.title}</span>
        </nav>

        {/* Topic Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h1 className="text-2xl font-bold text-white leading-tight">{topic.title}</h1>
            {topic.leetcodeUrl && (
              <a
                href={topic.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open on LeetCode"
                className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-orange-400 rounded-lg text-xs font-medium transition-colors"
              >
                <span>🔗</span> LeetCode
              </a>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
              topic.type === 'lesson'
                ? 'bg-blue-900/40 text-blue-300 border border-blue-700/40'
                : 'bg-purple-900/40 text-purple-300 border border-purple-700/40'
            }`}>
              {topic.type === 'lesson' ? '📖 Lesson' : '⚡ Problem'}
            </span>
            {topic.pattern && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-800 text-gray-400 border border-gray-700">
                {topic.pattern}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        {topic.type === 'lesson' ? <LessonView topic={topic} /> : <ProblemView topic={topic} />}

        {/* Bottom nav */}
        <div className="mt-10 pt-6 border-t border-gray-800 flex items-center justify-between">
          <Link href="/dsa" className="text-xs text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-1.5">
            ← All Sections
          </Link>
          <p className="text-xs text-gray-600">Use the sidebar to navigate between topics</p>
        </div>
      </div>
    </div>
  );
}

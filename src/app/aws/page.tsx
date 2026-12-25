'use client';

import { useState } from 'react';
import { IntentLink as Link } from '@/components/navigation/IntentLink';

const notes = [
  { title: '1. What is Cloud Computing', file: '01 - What is cloud computing.pdf', icon: 'CL' },
  { title: '2. AWS Overview', file: '02 - What is AWS An Overview.pdf', icon: 'AW' },
  { title: '3. AWS IAM', file: '03 - What is AWS IAM.pdf', icon: 'IM' },
  { title: '4. AWS EC2', file: '04 - AWS EC2.pdf', icon: 'EC' },
  { title: '5. AWS EBS', file: '05 - AWS EBS.pdf', icon: 'EB' },
  { title: '6. AWS AMI', file: '06 - AWS AMI.pdf', icon: 'AM' },
  { title: '7. ELB & Auto Scaling', file: '07 - ELB & ASG.pdf', icon: 'LB' },
  { title: '8. AWS S3', file: '08 - AWS S3.pdf', icon: 'S3' },
  { title: '9. AWS RDS', file: '09 - AWS RDS.pdf', icon: 'RD' },
  { title: '10. AWS DynamoDB', file: '10 - AWS DynamoDB.pdf', icon: 'DY' },
  { title: '11. AWS Lambda', file: '11 - AWS Lamda.pdf', icon: 'FN' },
  { title: '12. AWS CloudFormation', file: '12 - AWS CloudFormation.pdf', icon: 'CF' },
  { title: '13. AWS Route 53', file: '13 - AWS 53 Route.pdf', icon: 'R5' },
  { title: '14. AWS CloudFront', file: '14 - AWS CloudFront.pdf', icon: 'CD' },
  { title: '15. Virtualization', file: 'What is Virtualization.pdf', icon: 'VM' },
  { title: '16. AWS ECS', file: 'AWS ECS.pdf', icon: 'CS' },
  { title: '17. AWS EKS', file: 'AWS EKS.pdf', icon: 'K8' },
  { title: '18. AWS Amplify', file: 'AWS Amplify.pdf', icon: 'AP' },
];

export default function AWSPage() {
  const [selected, setSelected] = useState<(typeof notes)[0] | null>(notes[0]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/" className="text-slate-400 hover:text-white text-sm transition-colors">
              Home
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-300 text-sm">AWS Notes</span>
          </div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-amber-200/20 bg-amber-300/10 font-mono text-xl font-semibold text-amber-100">
            AW
          </div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">Cloud fundamentals</p>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">AWS Notes</h1>
          <p className="text-slate-300 text-lg">
            Core AWS services explained — click any topic to read the notes.
          </p>
          <Link
            href="/aws/interview"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-200"
          >
            Interview Questions →
          </Link>
        </div>

        <div className={`flex gap-6 ${selected ? 'flex-col items-start md:flex-row' : ''}`}>
          {/* Notes grid */}
          <div className={`${selected ? 'w-full shrink-0 md:w-72' : 'w-full'}`}>
            <div className={`grid gap-3 ${selected ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'}`}>
              {notes.map((note) => (
                <button
                  key={note.file}
                  onClick={() => setSelected(selected?.file === note.file ? null : note)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    selected?.file === note.file
                      ? 'border-amber-200/60 bg-amber-300/[0.08]'
                      : 'border-slate-800 bg-slate-900/75 hover:border-amber-200/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-amber-200/20 bg-amber-300/10 font-mono text-xs font-semibold text-amber-100">
                    {note.icon}
                  </div>
                  <p className="text-sm font-medium leading-snug text-slate-100">{note.title}</p>
                </button>
              ))}
            </div>
          </div>

          {/* PDF viewer */}
          {selected && (
            <div className="flex-1 min-w-0">
              <div className="sticky top-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold text-white">{selected.title}</h2>
                  <button
                    onClick={() => setSelected(null)}
                    className="text-slate-400 hover:text-white text-xl leading-none"
                  >
                    ×
                  </button>
                </div>
                <iframe
                  src={`/aws-notes/${encodeURIComponent(selected.file)}`}
                  className="h-[70vh] w-full rounded-xl border border-slate-700 md:h-[75vh]"
                  title={selected.title}
                />
                <a
                  href={`/aws-notes/${encodeURIComponent(selected.file)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm text-amber-200 underline underline-offset-4 hover:text-amber-100"
                >
                  Open PDF in a new tab
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

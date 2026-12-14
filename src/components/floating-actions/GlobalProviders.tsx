'use client';

import { useState, lazy, Suspense } from 'react';
import { FloatingActionButton } from './FloatingActionButton';
import { ServiceWorkerRegistrar } from './ServiceWorkerRegistrar';

const Notes = lazy(() =>
  import('@/components/notes/Notes').then((m) => ({ default: m.Notes }))
);

export function GlobalProviders() {
  const [notesOpen, setNotesOpen] = useState(false);

  return (
    <>
      <ServiceWorkerRegistrar />
      <FloatingActionButton
        onOpenNotes={() => setNotesOpen(true)}
      />
      <Suspense fallback={null}>
        <Notes isOpen={notesOpen} onClose={() => setNotesOpen(false)} />
      </Suspense>
    </>
  );
}

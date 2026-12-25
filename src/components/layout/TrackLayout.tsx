'use client';

import { useState, useEffect, useRef } from 'react';
import { IntentLink as Link } from '@/components/navigation/IntentLink';
import { usePathname } from 'next/navigation';
import { Sidebar } from './Sidebar';
import type { LessonNavigationItem } from '@/types';

interface TrackLayoutProps {
  children: React.ReactNode;
  track: string;
  lessons: LessonNavigationItem[];
  visibleSections: string[];
}

export function TrackLayout({ children, track, lessons, visibleSections }: TrackLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const overlayRef = useRef<HTMLDivElement>(null);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setSidebarOpen(false);
  }

  // Close on outside click (touch + mouse)
  useEffect(() => {
    if (!sidebarOpen) return;
    function handlePointer(e: MouseEvent | TouchEvent) {
      const target = e.target as Node;
      if (overlayRef.current && overlayRef.current === target) {
        setSidebarOpen(false);
      }
    }
    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('touchstart', handlePointer);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('touchstart', handlePointer);
    };
  }, [sidebarOpen]);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  return (
    <div className="h-screen bg-[#050508] flex flex-col overflow-hidden">
      {/* Mobile header */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-[#07070b]/90 border-b border-slate-800/50 shrink-0 z-20 backdrop-blur-sm sticky top-0">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 -ml-2 text-slate-500 hover:text-slate-200 active:bg-slate-800 transition-colors rounded-lg touch-manipulation"
          aria-label="Open navigation"
          aria-expanded={sidebarOpen}
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <line x1="1" y1="5" x2="17" y2="5" />
            <line x1="1" y1="9" x2="17" y2="9" />
            <line x1="1" y1="13" x2="17" y2="13" />
          </svg>
        </button>
        <Link href="/" prefetch={false} className="flex items-center gap-2">
          <img src="/favicon.ico" alt="Logo" className="w-7 h-7 rounded-lg" />
          <span className="font-bold text-white text-sm">Learning</span>
        </Link>
        <div className="w-8" />
      </header>

      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* Desktop sidebar */}
        <div className="hidden lg:flex flex-col shrink-0">
          <Sidebar track={track} lessons={lessons} visibleSections={visibleSections} />
        </div>

        {/* Mobile sidebar overlay */}
        <div
          ref={overlayRef}
          className={`fixed inset-0 z-30 lg:hidden transition-opacity duration-200 ${
            sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          aria-hidden={!sidebarOpen}
        >
          <div
            className={`absolute left-0 top-0 bottom-0 z-10 transition-transform duration-200 ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <Sidebar track={track} lessons={lessons} visibleSections={visibleSections} onCloseMobile={() => setSidebarOpen(false)} />
          </div>
        </div>

        {/* Main content */}
        <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-[radial-gradient(ellipse_at_55%_-20%,rgba(34,211,238,0.055),transparent_55%)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

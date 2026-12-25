'use client';

import Link, { type LinkProps } from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, type FocusEvent, type FocusEventHandler, type MouseEvent, type ReactNode } from 'react';

type IntentLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
  onFocus?: FocusEventHandler<HTMLAnchorElement>;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function IntentLink({ href, onMouseEnter, onFocus, ...props }: IntentLinkProps) {
  const router = useRouter();
  const prefetched = useRef(false);

  function prefetchOnIntent() {
    if (prefetched.current || typeof href !== 'string' || href.startsWith('#')) return;
    prefetched.current = true;
    router.prefetch(href);
  }

  function handleMouseEnter(event: MouseEvent<HTMLAnchorElement>) {
    onMouseEnter?.(event);
    prefetchOnIntent();
  }

  function handleFocus(event: FocusEvent<HTMLAnchorElement>) {
    onFocus?.(event);
    prefetchOnIntent();
  }

  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onMouseEnter={handleMouseEnter}
      onFocus={handleFocus}
    />
  );
}

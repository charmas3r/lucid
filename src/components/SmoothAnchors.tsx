'use client';

import { useEffect } from 'react';

// Matches the fixed-navbar offset in globals.css ([id] { scroll-margin-top: 100px })
const NAVBAR_OFFSET = 100;
const DURATION_MS = 550;

/**
 * Site-wide smooth scrolling for same-page anchor links.
 *
 * CSS `scroll-behavior: smooth` cannot be relied on here: framer-motion's keyframe
 * measurement (motion-dom `measureAllKeyframes`) calls `window.scrollTo` to save/restore
 * scroll position whenever an animation needs DOM measurement, which cancels any
 * in-flight browser smooth scroll. Driving the scroll with rAF re-asserts the position
 * every frame, so those one-off scroll calls cannot kill the animation.
 */
export function SmoothAnchors() {
  useEffect(() => {
    let raf = 0;
    let watchdog: ReturnType<typeof setTimeout> | undefined;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as Element | null)?.closest?.('a[href*="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href') ?? '';
      const [path, hash] = href.split('#');
      if (!hash) return;
      if (path && path !== window.location.pathname) return;
      const target = document.getElementById(hash);
      if (!target) return;

      // Capture phase: claim the click before Next's <Link> handler runs its own
      // (broken-for-hash) router navigation.
      e.preventDefault();
      e.stopPropagation();
      cancelAnimationFrame(raf);
      clearTimeout(watchdog);

      const startY = window.scrollY;
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = Math.max(0, Math.min(target.getBoundingClientRect().top + startY - NAVBAR_OFFSET, maxY));
      const startTime = performance.now();
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

      let done = false;
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / DURATION_MS, 1);
        window.scrollTo({ top: startY + (targetY - startY) * easeOutCubic(progress), behavior: 'instant' });
        if (progress < 1) {
          raf = requestAnimationFrame(step);
        } else {
          done = true;
          clearTimeout(watchdog);
        }
      };
      raf = requestAnimationFrame(step);
      // If rAF stalls (tab hidden mid-scroll), land on the target instead of freezing partway.
      watchdog = setTimeout(() => {
        if (!done) {
          cancelAnimationFrame(raf);
          window.scrollTo({ top: targetY, behavior: 'instant' });
        }
      }, DURATION_MS + 200);
      history.pushState(null, '', `#${hash}`);
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      cancelAnimationFrame(raf);
      clearTimeout(watchdog);
    };
  }, []);

  return null;
}

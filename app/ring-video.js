'use client';
import { useEffect, useRef } from 'react';

/** Silent clip that starts from its first frame when the guest scrolls to it. */
export function RingVideo() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // the poster stays
    v.muted = true; // phones only autoplay silent video
    let seen = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { v.pause(); return; }
      if (document.querySelector('.cover')) return; // still behind the envelope
      if (!seen) { seen = true; v.currentTime = 0; }
      v.play().catch(() => {});
    }, { threshold: [0, 0.35, 0.6] });
    io.observe(v);
    // Tall screens can show the clip without scrolling: check again once the envelope has gone.
    const gone = new MutationObserver(() => {
      if (document.querySelector('.cover')) return;
      gone.disconnect(); io.unobserve(v); io.observe(v);
    });
    gone.observe(document.body, { childList: true });
    return () => { io.disconnect(); gone.disconnect(); };
  }, []);
  return <video ref={ref} src="/ring.mp4" poster="/art/ring-poster.webp" muted loop playsInline preload="auto" />;
}
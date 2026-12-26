'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Plays the clip's soundtrack from the moment the envelope is tapped. Browsers block sound until
 * a tap, so if the envelope opened by itself the music starts on the guest's first tap instead.
 */
export function Music() {
  const audio = useRef(null);
  const [on, setOn] = useState(false);

  const play = () => {
    const a = audio.current;
    a.volume = 0.7;
    return a.play().then(() => setOn(true)).catch(() => {});
  };
  const toggle = () => {
    if (on) { audio.current.pause(); setOn(false); } else play();
  };

  useEffect(() => {
    let first = true;
    const start = (e) => {
      if (!first || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
      first = false;
      if (!e.target.closest?.('.music')) play(); // the button handles its own tap
    };
    document.addEventListener('click', start, true);
    document.addEventListener('keydown', start, true);
    return () => { document.removeEventListener('click', start, true); document.removeEventListener('keydown', start, true); };
  }, []);

  useEffect(() => {
    // Go quiet when the guest switches app, locks the phone or opens the map.
    const a = audio.current;
    const change = () => { if (document.hidden) a.pause(); else if (on) a.play().catch(() => setOn(false)); };
    document.addEventListener('visibilitychange', change);
    return () => document.removeEventListener('visibilitychange', change);
  }, [on]);

  return (
    <>
      <audio ref={audio} src="/ring.mp4" loop preload="auto" />
      <button type="button" className={on ? 'music on' : 'music'} onClick={toggle} aria-pressed={on} aria-label="સંગીત">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor" />
          {on ? <path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11" /> : <path d="M16 9.500l5 5M21 9.500l-5 5" />}
        </svg>
      </button>
    </>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import { Hero } from './hero';

const OPENING_MS = 4700; // matches the timeline in envelope.css

/**
 * Wax-sealed envelope over the page. On tap (or by itself after a while) the card slides up
 * out of it, comes forward and lands exactly on top of the real page, which is always at its top.
 */
export function Envelope() {
  const [state, setState] = useState('closed');
  const [guest, setGuest] = useState('');
  const cover = useRef(null);

  const open = () => {
    if (state !== 'closed') return;
    window.scrollTo(0, 0);
    // Measure where the small card has to travel to cover the real one.
    const c = cover.current, card = document.querySelector('main.card');
    const a = c.querySelector('.env-letter').getBoundingClientRect(), b = card.getBoundingClientRect();
    const shift = c.querySelector('.env').offsetHeight * 0.3;
    const set = (k, v) => c.style.setProperty(k, v);
    set('--shift', `${shift}px`);
    set('--s', b.width / a.width);
    set('--x', `${b.left + b.width / 2 - (a.left + a.width / 2)}px`);
    set('--y', `${-(a.top + shift)}px`);
    set('--mantra', `${(parseFloat(getComputedStyle(card.querySelector('.mantra')).fontSize) / b.width) * 100}cqw`);
    setState('open');
  };

  useEffect(() => {
    // Always start from the front of the card, even after a refresh further down.
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setState('gone'); return; }
    setGuest((new URLSearchParams(window.location.search).get('to') || '').trim().slice(0, 60));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (state === 'gone') { root.classList.remove('sealed'); return; }
    root.classList.add('sealed'); // no scrolling behind the envelope
    const t = state === 'closed' ? setTimeout(open, 9000) : setTimeout(() => setState('gone'), OPENING_MS);
    return () => { clearTimeout(t); root.classList.remove('sealed'); };
  }, [state]);

  if (state === 'gone') return null;
  return (
    <div
      ref={cover} className={`cover ${state}`} role="button" tabIndex={0} aria-label="ખોલવા માટે અહીં સ્પર્શ કરો"
      onClick={open} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }}
    >
      <noscript><style>{'.cover{display:none!important}'}</style></noscript>
      <p className="cover-guest">{guest && `સ્નેહી શ્રી ${guest}`}</p>
      <div className="env">
        <div className="env-back" />
        <div className="env-letter" aria-hidden="true"><Hero /></div>
        <div className="env-pocket"><i /></div>
        <div className="env-flap"><i /></div>
        <img className="env-seal" src="/art/seal.webp" alt="" />
      </div>
      <div className="cover-hint">
        <p className="cover-title">॥ શુભ આમંત્રણ ॥</p>
        <p className="cover-tap">ખોલવા માટે અહીં સ્પર્શ કરો</p>
      </div>
    </div>
  );
}

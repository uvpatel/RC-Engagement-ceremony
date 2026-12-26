'use client';
import { useEffect, useState } from 'react';

/** Feeds scroll and pointer/phone tilt to CSS so foil glints and layers shift. */
export function Light() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let raf = 0, tilt = 0;
    const paint = () => {
      raf = 0;
      root.style.setProperty('--tilt', tilt.toFixed(3));
      root.style.setProperty('--scroll', (window.scrollY / window.innerHeight).toFixed(3));
    };
    const queue = () => { raf = raf || requestAnimationFrame(paint); };
    const onMove = (e) => { if (e.pointerType === 'mouse') { tilt = (e.clientX / window.innerWidth) * 2 - 1; queue(); } };
    const onTilt = (e) => { if (e.gamma != null) { tilt = Math.max(-1, Math.min(1, e.gamma / 30)); queue(); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('deviceorientation', onTilt);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('deviceorientation', onTilt);
    };
  }, []);
  return null;
}

const START = Date.parse('2027-01-17T09:30:00+05:30');
const guj = (n) => String(n).padStart(2, '0').replace(/\d/g, (d) => '૦૧૨૩૪૫૬૭૮૯'[d]);

/** Live countdown to the ceremony (India time, whatever the visitor's time zone). */
export function Countdown() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (now !== null && now >= START) {
    return <section className="count reveal in"><h2>શુભ પ્રસંગનો આરંભ થઈ ગયો છે</h2></section>;
  }
  const s = now === null ? null : Math.floor((START - now) / 1000);
  const parts = [
    ['દિવસ', s && Math.floor(s / 86400)],
    ['કલાક', s && Math.floor(s / 3600) % 24],
    ['મિનિટ', s && Math.floor(s / 60) % 60],
    ['સેકન્ડ', s && s % 60],
  ];
  return (
    <section className="count">
      <h2>શુભ ઘડીની પ્રતીક્ષા</h2>
      <div className="tiles" role="timer">
        {parts.map(([label, n]) => (
          <div key={label} className="tile">
            <span className="tile-face"><span key={n} className="tile-num">{s === null ? '––' : guj(n)}</span></span>
            <span className="tile-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

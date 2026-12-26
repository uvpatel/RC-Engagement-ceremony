'use client';
import { useEffect, useRef, useState } from 'react';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Guest name on the "સ્નેહી શ્રી" line, taken from ?to=Name in the link. */
export function GuestName() {
  const [name, setName] = useState('');
  useEffect(() => {
    setName((new URLSearchParams(window.location.search).get('to') || '').trim().slice(0, 60));
  }, []);
  return <span className="guest-line">{name || '\u00a0'}</span>;
}

/** Fades sections in as they scroll into view. Without JavaScript everything is simply visible. */
export function Reveal() {
  useEffect(() => {
    if (calm()) return;
    document.documentElement.classList.add('motion');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Rose petals and gold dust drifting over the page. */
export function Petals() {
  const ref = useRef(null);
  useEffect(() => {
    if (calm()) return;
    const c = ref.current, g = c.getContext('2d');
    const rnd = (a, b) => a + Math.random() * (b - a);
    const COLORS = [['#f9d3da', '#e58a9e'], ['#fbe3e4', '#eda3b0'], ['#f4b6c2', '#d56d86']];
    let w, h, raf, last = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    const petal = (y) => ({
      x: rnd(0, w), y, r: rnd(5, 11), vy: rnd(22, 48), sway: rnd(12, 34), f: rnd(0.4, 1),
      p: rnd(0, 6.3), a: rnd(0, 6.3), va: rnd(-1, 1), flip: rnd(0.8, 2), col: COLORS[(Math.random() * 3) | 0],
    });
    const petals = Array.from({ length: w < 600 ? 16 : 28 }, () => petal(rnd(-h, h)));
    const dust = Array.from({ length: w < 600 ? 22 : 40 }, () => ({
      x: rnd(0, w), y: rnd(0, h), r: rnd(0.6, 1.8), v: rnd(4, 12), p: rnd(0, 6.3),
    }));

    const frame = (ms) => {
      raf = requestAnimationFrame(frame);
      const t = ms / 1000, dt = Math.min(t - last, 0.05);
      last = t;
      g.clearRect(0, 0, w, h);
      for (const d of dust) {
        d.y -= d.v * dt;
        if (d.y < -4) { d.y = h + 4; d.x = rnd(0, w); }
        g.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(t * 1.3 + d.p));
        g.fillStyle = '#d8a94e';
        g.beginPath(); g.arc(d.x, d.y, d.r, 0, 6.3); g.fill();
      }
      g.globalAlpha = 0.8;
      petals.forEach((p, i) => {
        p.y += p.vy * dt; p.a += p.va * dt;
        if (p.y > h + 20) petals[i] = petal(-20);
        g.save();
        g.translate(p.x + Math.sin(t * p.f + p.p) * p.sway, p.y);
        g.rotate(p.a);
        g.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(t * p.flip + p.p))); // tumbling in 3D
        const fill = g.createLinearGradient(0, -p.r, 0, p.r);
        fill.addColorStop(0, p.col[0]); fill.addColorStop(1, p.col[1]);
        g.fillStyle = fill;
        g.beginPath();
        g.moveTo(0, p.r);
        g.bezierCurveTo(-p.r * 1.3, p.r * 0.2, -p.r * 0.8, -p.r * 1.1, 0, -p.r * 0.7);
        g.bezierCurveTo(p.r * 0.8, -p.r * 1.1, p.r * 1.3, p.r * 0.2, 0, p.r);
        g.fill();
        g.restore();
      });
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', size);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}

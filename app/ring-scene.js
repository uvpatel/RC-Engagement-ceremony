'use client';
import { useEffect, useRef } from 'react';
import { Art } from './hero';

const WORDS = [['અને...', '1.1s', '.7s'], ['અમે કહ્યું', '1.8s', '.9s'], ['હા!!', '2.7s', '.7s']];

/** Ring ceremony scene. Plays from the start each time the guest scrolls to it. */
export function RingScene() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.classList.remove('play');
      else if (e.intersectionRatio >= 0.4 && !document.querySelector('.cover')) el.classList.add('play');
    }, { threshold: [0, 0.4, 0.6] });
    io.observe(el);
    // On tall screens it can already be in view when the envelope goes away: look again then.
    const gone = new MutationObserver(() => {
      if (document.querySelector('.cover')) return;
      gone.disconnect(); io.unobserve(el); io.observe(el);
    });
    gone.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); gone.disconnect(); };
  }, []);

  return (
    <div className="stage tall" ref={ref}>
      <div className="stage-in">
        <Art name="stage" className="stage-bg" />
        <i className="orb a" /><i className="orb b" /><i className="orb c" /><i className="orb d" /><i className="orb e" />
        <i className="stage-shade" />
        <div className="stage-zoom">
          <Art name="couple-ring" className="stage-couple" />
          <i className="spark" /><i className="spark two" />
        </div>
        <div className="words">
          {WORDS.map(([text, t, d]) => (
            <p key={text} style={{ '--t': t, '--d': d }}><span>{text}</span><i /></p>
          ))}
        </div>
      </div>
    </div>
  );
}

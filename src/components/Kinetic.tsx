import { useEffect, useRef, useState, type CSSProperties } from 'react';

/**
 * True when the visitor asked for less motion. Adding ?motion=full to any URL overrides that for
 * the rest of the visit (handy for previewing on a machine set to reduce motion); ?motion=auto resets it.
 */
export function reduced() {
  if (typeof window === 'undefined') return false;
  const q = new URLSearchParams(window.location.search).get('motion');
  if (q === 'full') sessionStorage.setItem('motion.full', '1');
  if (q === 'auto') sessionStorage.removeItem('motion.full');
  const forced = sessionStorage.getItem('motion.full') === '1';
  document.documentElement.classList.toggle('force-motion', forced);
  return !forced && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Heading text that rises in word by word when its reveal container scrolls in.
 * Screen readers get the plain sentence; the animated pieces are hidden from them.
 */
export function Words({ text, accent, breakBefore }: { text: string; accent?: string; breakBefore?: number }) {
  const words = text.split(' ').filter(Boolean);
  return (
    <>
      <span className="sr-only">{accent ? `${text} ${accent}` : text}</span>
      <span className="words" aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            {breakBefore === i && <br />}
            <span className="w" style={{ '--i': i } as CSSProperties}>
              <span>{w}</span>
            </span>{' '}
          </span>
        ))}
        {accent && (
          <em className="w accent" style={{ '--i': words.length } as CSSProperties}>
            <span>{accent}</span>
          </em>
        )}
      </span>
    </>
  );
}

/** Infinite text ticker. The track holds the list twice and slides by half its width. */
export function Ticker({ items, tone, reverse, speed = 38 }: { items: string[]; tone: string; reverse?: boolean; speed?: number }) {
  const run = (
    <span className="ticker__run">
      {items.map((t, i) => (
        <span key={i} className={`ticker__item${i % 2 ? ' is-italic' : ''}`}>
          {t}
          <span className="ticker__sep">·</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className={`ticker ticker--${tone}`} aria-hidden="true">
      <div className="ticker__lean">
        <div className={`ticker__track${reverse ? ' is-reverse' : ''}`} style={{ '--speed': `${speed}s` } as CSSProperties}>
          {run}
          {run}
        </div>
      </div>
    </div>
  );
}

/** Sets --lean on <html> from scroll speed so tickers tilt slightly while the page moves fast. */
export function useScrollLean() {
  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    let last = window.scrollY;
    let lean = 0;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      const v = y - last;
      last = y;
      lean += (Math.max(-12, Math.min(12, v * 0.25)) - lean) * 0.12;
      if (Math.abs(lean) < 0.02 && v === 0) {
        lean = 0;
        root.style.setProperty('--lean', '0deg');
        raf = 0;
        return;
      }
      root.style.setProperty('--lean', `${(-lean).toFixed(2)}deg`);
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      root.style.removeProperty('--lean');
    };
  }, []);
}

/** Round badge: text set letter by letter around a circle, spinning. */
export function SpinBadge({ text, onClick, label }: { text: string; onClick: () => void; label: string }) {
  const chars = [...text];
  const step = 360 / chars.length;
  return (
    <button type="button" className="spin-badge" onClick={onClick} aria-label={label}>
      <span className="spin-badge__boost" aria-hidden="true">
        <span className="spin-badge__ring">
          {chars.map((c, i) => (
            <span key={i} className="spin-badge__char" style={{ transform: `rotate(${(i * step).toFixed(2)}deg)` }}>
              {c}
            </span>
          ))}
        </span>
      </span>
      <span className="spin-badge__core" aria-hidden="true">
        JOIN
      </span>
    </button>
  );
}

/** Cycles through words in place: the current word rises out, the next rises in. */
export function RotatingWord({ words, interval = 2500 }: { words: { text: string; tone: string }[]; interval?: number }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (reduced()) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting));
    if (ref.current) io.observe(ref.current);
    const t = window.setInterval(() => {
      if (visible && !document.hidden) setI((n) => (n + 1) % words.length);
    }, interval);
    return () => {
      window.clearInterval(t);
      io.disconnect();
    };
  }, [words.length, interval]);
  const prev = (i - 1 + words.length) % words.length;
  return (
    <span className="rotator" ref={ref}>
      {/* Invisible sizer keeps the line as wide as the longest word, so nothing jumps. */}
      <span className="rotator__sizer">{words.reduce((a, b) => (b.text.length > a.length ? b.text : a), '')}</span>
      {words.map((w, n) => (
        <em key={w.text} className={`rotator__word tone-text--${w.tone}${n === i ? ' is-current' : n === prev ? ' is-prev' : ''}`}>
          {w.text}
        </em>
      ))}
    </span>
  );
}

let grainUrl: string | null = null;
function grain() {
  if (grainUrl) return grainUrl;
  const c = document.createElement('canvas');
  c.width = c.height = 120;
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(120, 120);
  for (let p = 0; p < img.data.length; p += 4) {
    const v = Math.random() * 255;
    img.data[p] = img.data[p + 1] = img.data[p + 2] = v;
    img.data[p + 3] = 22;
  }
  ctx.putImageData(img, 0, 0);
  grainUrl = c.toDataURL('image/png');
  return grainUrl;
}

/** Soft colour shapes drifting slowly behind a section, plus a fine film grain. */
export function Drift({ variant = 'warm' }: { variant?: 'warm' | 'cool' }) {
  const [g, setG] = useState('');
  useEffect(() => setG(grain()), []);
  return (
    <div className={`drift drift--${variant}`} aria-hidden="true">
      <span className="drift__shape drift__shape--a" />
      <span className="drift__shape drift__shape--b" />
      <span className="drift__shape drift__shape--c" />
      {g && <span className="drift__grain" style={{ backgroundImage: `url(${g})` }} />}
    </div>
  );
}

/** Giant closing wordmark: an outline that fills with the category colours as it scrolls into view. */
export function FillWord({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      el.style.setProperty('--p', '100%');
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the word's top touches the bottom of the screen, 1 once it is fully on screen with a little room below.
      // It sits near the end of the page, so it must finish before the page runs out of scroll.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (r.height * 1.15)));
      el.style.setProperty('--p', `${(p * 100).toFixed(1)}%`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="fillword" ref={ref} aria-hidden="true">
      <span className="fillword__outline">{text}</span>
      <span className="fillword__fill">{text}</span>
    </div>
  );
}

/** Each category's own colour. */
export const TONES: Record<string, 'terracotta' | 'saffron' | 'green' | 'indigo'> = {
  'beauty-and-care': 'terracotta',
  fashion: 'saffron',
  'food-and-living': 'green',
  'tech-and-culture': 'indigo',
};

import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { responsive } from './site.jsx';
import { HERO } from './content.js';

/* Drifts the hero image with scroll and pointer by writing the transform
 * straight to the element in a requestAnimationFrame, so the hero never
 * re-renders while you move. Stops below the hero and under reduced motion. */
const useHeroParallax = (ref) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      el.style.transform = `translate3d(${-mx}px, ${-(y * 0.25 + my)}px, 0) scale(1.04)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (e) => {
      mx = (e.clientX - window.innerWidth / 2) * 0.02;
      my = (e.clientY - window.innerHeight / 2) * 0.02;
      schedule();
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('pointermove', onMove);
    };
  }, [ref]);
};

export default function Hero({ copy = HERO, primary, secondary }) {
  const imageRef = useRef(null);
  useHeroParallax(imageRef);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Palm Coast at sunset: the sun sits behind the photo, a flow of steps runs over the water */}
      <div className="absolute inset-0 bg-slate-950" aria-hidden="true">
        <img
          {...responsive(copy.background)}
          alt=""
          fetchpriority="high"
          decoding="async"
          ref={imageRef}
          className="absolute inset-0 h-[115%] w-full object-cover object-[68%_center] opacity-90 will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0) scale(1.04)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/5" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-950/80 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:gap-14">
          <div className="max-w-3xl md:flex-1">
            <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-200 sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              {copy.eyebrow}
            </p>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              {copy.lead}
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                {copy.rest}
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">{copy.body}</p>

            <div className="mt-10 flex flex-col flex-wrap gap-3 sm:flex-row sm:gap-4">
              <a
                href={primary.href}
                className="group flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-slate-900 transition-all hover:bg-slate-200 sm:text-base"
              >
                {primary.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href={secondary.href}
                className="glass flex min-h-[44px] items-center justify-center rounded-full px-7 py-3 text-center text-sm font-medium text-white transition-all sm:text-base"
              >
                {secondary.label}
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {copy.status.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="glass inline-flex min-h-[36px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-slate-200 transition-colors hover:text-white sm:text-sm"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.kind === 'looking' ? 'animate-pulse bg-orange-400' : 'bg-indigo-400'
                      }`}
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-48 flex-shrink-0 sm:w-56 md:mx-0 md:w-64">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-orange-400/40 via-pink-500/30 to-purple-600/40 blur-2xl" aria-hidden="true" />
            <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-orange-400/70 shadow-[0_0_50px_-8px_rgba(251,146,60,0.6)]">
              <img
                src="/denys-korolkov.webp"
                alt="Denys Korolkov"
                width="640"
                height="640"
                fetchpriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

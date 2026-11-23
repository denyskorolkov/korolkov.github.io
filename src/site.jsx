import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';

/* The X mark. lucide-react only ships the old Twitter bird. */
const XLogo = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
    <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93Zm-1.29 19.49h2.04L6.49 3.24H4.3l13.32 17.4Z" />
  </svg>
);
import { SITE } from './content.js';

/* Pieces shared by the home page and /notes, plus the two parallax hooks
 * the hero uses. */

export const useParallax = (sensitivity = 0.1) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * sensitivity);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sensitivity]);

  return offset;
};

export const useMouseParallax = (sensitivity = 0.02) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      setPosition({
        x: (e.clientX - window.innerWidth / 2) * sensitivity,
        y: (e.clientY - window.innerHeight / 2) * sensitivity
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [sensitivity]);

  return position;
};

/* Shared by the English and Russian pages. */
/* Every background has a 1920 px and a 960 px WebP. Phones take the small one. */
export const responsive = (src, sizes = '100vw') => ({
  src,
  srcSet: `${src.replace('.webp', '-960.webp')} 960w, ${src} 1920w`,
  sizes
});

export const SectionTitle = ({ children, gradient, aside }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-3">
    <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
      <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>{children}</span>
    </h2>
    {aside}
  </div>
);

/* A generated background image behind a whole section, fading into the
 * page colour so text on top stays readable. */
export const SectionBackdrop = ({ image, position = 'object-right', opacity = 'opacity-60', fade = 'down', className = 'inset-0' }) => (
  <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
    <img {...responsive(image)} alt="" loading="lazy" decoding="async" className={`h-full w-full object-cover ${position} ${opacity}`} />
    <div
      className={`absolute inset-0 ${
        fade === 'up'
          ? 'bg-gradient-to-t from-slate-950/10 via-slate-950/55 to-slate-950'
          : fade === 'both'
          ? 'bg-gradient-to-b from-slate-950 via-slate-950/40 to-slate-950'
          : 'bg-gradient-to-b from-slate-950/20 via-slate-950/50 to-slate-950'
      }`}
    />
  </div>
);

/* EN | RU switch. The English page lives at / and the Russian one at /ru/. */
export const LangSwitch = ({ current }) => (
  <div
    role="group"
    aria-label="Language"
    className="flex items-center gap-0.5 rounded-full border border-slate-700/80 p-0.5 text-xs font-bold"
  >
    {[
      ['en', 'EN', '/'],
      ['ru', 'RU', '/ru/']
    ].map(([code, label, href]) =>
      current === code ? (
        <span key={code} aria-current="true" className="rounded-full bg-white px-2.5 py-1.5 text-slate-900">
          {label}
        </span>
      ) : (
        <a
          key={code}
          href={href}
          hrefLang={code}
          lang={code}
          className="flex min-h-[32px] items-center rounded-full px-2.5 py-1.5 text-slate-400 transition-colors hover:text-white"
        >
          {label}
        </a>
      )
    )}
  </div>
);

const GLASS = '.glass, .glass-warm, .glass-cool, .glass-gold, .glass-rim';
const BEAT_MS = 110;

/* Cards enter one beat apart as they scroll into view, and the light on the
 * glass follows the pointer. Does nothing under prefers-reduced-motion. */
export const useMotion = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    // Cards already on screen at load stay put; only the ones below the fold
    // wait for their beat. With prerendered HTML this avoids a flash.
    const cards = [...document.querySelectorAll(GLASS)].filter(
      (card) => card.getBoundingClientRect().top > window.innerHeight * 0.9
    );
    cards.forEach((card) => {
      const siblings = [...card.parentElement.children].filter((el) => el.matches(GLASS));
      const beat = Math.min(siblings.indexOf(card), 5) * BEAT_MS;
      card.style.setProperty('--beat', `${beat}ms`);
      card.classList.add('reveal');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target;
          card.classList.add('is-visible');
          observer.unobserve(card);
          window.setTimeout(() => card.classList.add('reveal-done'), 1000 + BEAT_MS * 6);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    cards.forEach((card) => observer.observe(card));

    const onMove = (e) => {
      const card = e.target.closest?.(GLASS);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);
};

export function SiteHeader() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="/" className="flex items-center gap-2 text-xl font-bold tracking-tighter text-white sm:text-2xl">
          <Terminal className="h-5 w-5 text-orange-400 sm:h-6 sm:w-6" aria-hidden="true" />
          <span>
            DENYS<span className="text-slate-500">.DEV</span>
          </span>
        </a>
        <a
          href="/"
          className="flex min-h-[44px] items-center text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          Back to home
        </a>
      </div>
    </header>
  );
}

export function SiteFooter({ place = SITE.place }) {
  const social = [
    { href: SITE.links.github, label: 'GitHub', Icon: Github },
    { href: SITE.links.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: SITE.links.x, label: 'X', Icon: XLogo },
    { href: `mailto:${SITE.email}`, label: 'Email', Icon: Mail }
  ];

  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-10 sm:py-12">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 sm:px-6 md:flex-row">
        <div className="text-center md:text-left">
          <h2 className="mb-1 text-lg font-bold text-white sm:text-xl">{SITE.name}</h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            {place} · © {new Date().getFullYear()}
          </p>
        </div>

        <ul className="flex items-center gap-2 sm:gap-4">
          {social.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
                aria-label={label}
                className="flex min-h-[44px] min-w-[44px] transform items-center justify-center text-slate-400 transition-colors hover:scale-110 hover:text-white"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

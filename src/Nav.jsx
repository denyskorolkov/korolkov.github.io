import React, { useEffect, useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import { LangSwitch } from './site.jsx';

/* The top bar of both pages. `links` are the section links, `cta` the pill on
 * the right, `lang` which side of the EN | RU switch is current. */
export default function Nav({ links, cta, lang, menuOpen = 'Open menu', menuClose = 'Close menu' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800 bg-slate-900/90 py-3 backdrop-blur-md md:py-4'
          : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="flex items-center gap-2 text-xl font-bold tracking-tighter text-white sm:text-2xl">
          <Terminal className="h-5 w-5 text-orange-400 sm:h-6 sm:w-6" aria-hidden="true" />
          <span>
            DENYS<span className="text-slate-500">.DEV</span>
          </span>
        </a>

        <div className="hidden items-center gap-4 md:flex lg:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              {link.name}
            </a>
          ))}
          <LangSwitch current={lang} />
          <a
            href={cta.href}
            className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            {cta.name}
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <LangSwitch current={lang} />
          <button
            type="button"
            aria-label={isOpen ? menuClose : menuOpen}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center text-white"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mt-3 border-t border-slate-800 bg-slate-950/95 px-4 py-2 backdrop-blur-md md:hidden">
          {[...links, cta].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex min-h-[48px] items-center border-b border-slate-800/80 text-base text-slate-300 last:border-0 hover:text-white"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

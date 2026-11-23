import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ContactForm from './ContactForm.jsx';
import Hero from './Hero.jsx';
import Nav from './Nav.jsx';
import ProcessMap from './ProcessMap.jsx';
import { SectionTitle, SiteFooter, useMotion } from './site.jsx';
import {
  RU_ABOUT,
  RU_APP,
  RU_CONTACT,
  RU_HELP,
  RU_HERO,
  RU_HOW,
  RU_NAV,
  RU_PROCESS_MAP,
  RU_SITE
} from './content-ru.js';

const HELP_ACCENTS = {
  shape: 'from-orange-400 to-pink-500',
  decisions: 'from-pink-500 to-purple-500',
  everyone: 'from-purple-400 to-indigo-400'
};

const Help = () => (
  <section id="help" className="ambient relative scroll-mt-20 bg-slate-900/40 py-16 sm:py-20 md:py-24">
    <div className="container mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle gradient="from-orange-400 to-pink-500">{RU_HELP.heading}</SectionTitle>
      <div className="snap-row hide-scrollbar mt-10 grid gap-6 md:grid-cols-3">
        {RU_HELP.cards.map((card, i) => (
          <article key={card.key} className="glass group overflow-hidden rounded-3xl p-6 sm:p-8">
            <span
              className={`pointer-events-none absolute -bottom-8 -right-1 select-none bg-gradient-to-br ${HELP_ACCENTS[card.key]} bg-clip-text font-mono text-[7rem] font-bold leading-none text-transparent opacity-20`}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className={`relative bg-gradient-to-r ${HELP_ACCENTS[card.key]} bg-clip-text text-xl font-bold text-transparent`}>
              {card.title}
            </h3>
            <p className="relative mt-4 text-base leading-relaxed text-slate-400">{card.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const How = () => (
  <section id="how" className="ambient scroll-mt-20 bg-slate-950 py-16 sm:py-20 md:py-24">
    <div className="container mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle gradient="from-cyan-400 to-indigo-500">{RU_HOW.heading}</SectionTitle>
      <ol className="snap-row hide-scrollbar mt-10 grid gap-6 md:grid-cols-3">
        {RU_HOW.steps.map((step, i) => (
          <li key={step.title} className="glass rounded-3xl p-6 sm:p-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF9F0A] text-sm font-bold text-slate-950">
              {i + 1}
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-400">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const App = () => (
  <section id="routine-run" className="ambient-warm scroll-mt-20 bg-slate-950 py-16 sm:py-20 md:py-24">
    <div className="container mx-auto max-w-6xl px-4 sm:px-6">
      <SectionTitle gradient="from-purple-400 to-indigo-500">{RU_APP.heading}</SectionTitle>
      <div className="snap-row hide-scrollbar mt-10 grid gap-6 md:grid-cols-2">
        <article className="glass flex flex-col rounded-3xl p-6 sm:p-8">
          <img
            loading="lazy"
            decoding="async"
            src={RU_APP.icon}
            alt=""
            width="56"
            height="56"
            className="h-14 w-14 rounded-[22%] shadow-lg"
          />
          {RU_APP.body.map((text) => (
            <p key={text.slice(0, 24)} className="mt-4 text-base leading-relaxed text-slate-400 first:mt-0">
              {text}
            </p>
          ))}
          <ul className="mt-5 flex flex-wrap gap-x-6">
            {RU_APP.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-white transition-colors hover:text-orange-400"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </article>

        <article className="glass-warm flex flex-col rounded-3xl p-6 sm:p-8">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-orange-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
            {RU_APP.clip.kind}
          </p>
          <h3 className="mt-5 text-xl font-bold text-white">{RU_APP.clip.title}</h3>
          <p className="mt-4 flex-1 text-base leading-relaxed text-slate-400">{RU_APP.clip.body}</p>
          <a
            href={RU_APP.clip.link.href}
            className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-white transition-colors hover:text-orange-400"
          >
            {RU_APP.clip.link.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </article>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="ambient scroll-mt-20 bg-slate-950 py-16 sm:py-20 md:py-24">
    <div className="container mx-auto max-w-3xl px-4 sm:px-6">
      <SectionTitle gradient="from-orange-400 via-pink-500 to-purple-600">{RU_ABOUT.heading}</SectionTitle>
      {RU_ABOUT.paragraphs.map((text) => (
        <p key={text.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-slate-300">
          {text}
        </p>
      ))}
      <ul className="mt-6 flex flex-wrap gap-x-6">
        {RU_ABOUT.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-white transition-colors hover:text-orange-400"
            >
              {link.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default function RuPage() {
  useMotion();

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 selection:bg-orange-500/30 selection:text-orange-200">
      <Nav {...RU_NAV} lang="ru" />
      <main>
        <Hero copy={RU_HERO} primary={RU_HERO.primary} secondary={RU_HERO.secondary} />
        <Help />
        <ProcessMap copy={RU_PROCESS_MAP} />
        <How />
        <App />
        <About />
        <ContactForm copy={RU_CONTACT} />
      </main>
      <SiteFooter place={RU_SITE.place} />

      <div className="pointer-events-none fixed left-0 top-20 -z-10 h-64 w-64 rounded-full bg-purple-900/10 blur-3xl" />
      <div className="pointer-events-none fixed bottom-20 right-0 -z-10 h-96 w-96 rounded-full bg-blue-900/10 blur-3xl" />
    </div>
  );
}

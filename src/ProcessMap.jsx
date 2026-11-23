import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionTitle } from './site.jsx';

/* The Process map block, shared by the English and Russian pages. `copy` is
 * PROCESS_MAP from content.js or content-ru.js. The example is drawn as a
 * short run: beads on a line, with one step where a person decides. */
export default function ProcessMap({ copy }) {
  return (
    <section id="process-map" className="ambient-warm scroll-mt-20 bg-slate-950 py-16 sm:py-20 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle gradient="from-orange-400 to-pink-500">{copy.heading}</SectionTitle>

        <div className="mt-10 grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-lg leading-relaxed text-slate-300">{copy.body}</p>
            <a
              href={copy.cta.href}
              className="group mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-200"
            >
              {copy.cta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <figure className="glass rounded-3xl p-6 sm:p-8">
            <figcaption className="text-xs font-bold uppercase tracking-widest text-slate-500">
              {copy.exampleLabel}
            </figcaption>
            <ol className="relative mt-6 space-y-4 border-l border-white/10 pl-7">
              {copy.example.map((step, i) => (
                <li key={step.text} className="relative flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span
                    className={`absolute -left-[37px] flex h-5 w-5 items-center justify-center text-[10px] font-bold ${
                      step.decide
                        ? 'rotate-45 rounded-[4px] bg-orange-400 text-slate-950'
                        : 'rounded-full bg-[#FF9F0A]/60 text-slate-950'
                    }`}
                    aria-hidden="true"
                  >
                    <span className={step.decide ? '-rotate-45' : ''}>{i + 1}</span>
                  </span>
                  <span className={`text-base ${step.decide ? 'font-bold text-white' : 'text-slate-300'}`}>
                    {step.text}
                  </span>
                  {step.decide && (
                    <span className="rounded-full bg-orange-400/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                      {copy.decideLabel}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </div>
    </section>
  );
}

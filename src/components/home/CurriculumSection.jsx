// src/components/home/CurriculumSection.jsx

import React from 'react';
import { Check, Clock } from 'lucide-react';
import SmartLink from '../SmartLink';
import { LINKS } from '../../data/siteLinks';
import { COUNTRIES } from '../../data/homeContent';

const CurriculumSection = () => (
  <section id="curriculum" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
    <div className="flex flex-wrap items-center gap-12">
      <div className="flex flex-[1_1_360px] flex-col gap-5">
        <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
          Wherever you live, we teach to your curriculum
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          One-on-one tutoring follows your child's own school curriculum. The Science Club has a
          full science curriculum of its own.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <SmartLink
            to={LINKS.curriculum}
            className="rounded-full bg-brand px-6 py-3.5 text-lg font-bold text-white transition hover:opacity-90"
          >
            See our curriculum
          </SmartLink>
          <SmartLink to={LINKS.contact} className="font-bold text-brand underline dark:text-primary">
            Ask about yours
          </SmartLink>
        </div>
      </div>

      <div className="grid flex-[1_1_540px] gap-4 sm:grid-cols-2">
        {COUNTRIES.map((c) => (
          <div key={c.code} className="flex flex-col gap-2.5 rounded-2xl border-2 border-line p-5">
            <div className="flex items-center gap-2.5">
              <span className="rounded-md bg-deep px-2 py-1 text-xs font-extrabold text-white">{c.code}</span>
              <strong className="text-xl">{c.name}</strong>
            </div>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-brand dark:text-primary" aria-hidden="true" /> One-on-one tutoring
            </span>
            <span className={`flex items-center gap-2 ${c.clubOpen ? '' : 'text-muted'}`}>
              {c.clubOpen ? (
                <Check size={16} className="text-brand dark:text-primary" aria-hidden="true" />
              ) : (
                <Clock size={16} aria-hidden="true" />
              )}
              {c.club}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CurriculumSection;

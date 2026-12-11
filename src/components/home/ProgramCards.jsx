// src/components/home/ProgramCards.jsx
// "Find the right class": four programme cards, then a link to exam prep.

import React from 'react';
import SmartLink from '../SmartLink';
import PhotoSlot from './PhotoSlot';
import { PROGRAMMES, PROGRAMMES_INTRO } from '../../data/homeContent';
import { LINKS } from '../../data/siteLinks';

const ProgramCards = () => (
  <section className="mx-auto max-w-7xl px-6 py-24">
    <h2 className="mb-4 text-center font-display text-4xl font-extrabold tracking-tight md:text-5xl">
      Find the right class
    </h2>
    <p className="mx-auto mb-10 max-w-3xl text-center text-lg leading-relaxed text-muted">{PROGRAMMES_INTRO}</p>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {PROGRAMMES.map((p) => (
        <SmartLink
          key={p.title}
          to={p.href}
          className="flex flex-col overflow-hidden rounded-2xl border border-line bg-bg transition hover:-translate-y-1 hover:shadow-lg"
        >
          <PhotoSlot image={p.image} label={p.imageLabel} alt={p.title} tint={p.tint} className="h-40 w-full" />
          <div className="flex flex-grow flex-col gap-2.5 p-5">
            <span className="self-start rounded-md bg-soft px-2.5 py-1 text-xs font-bold text-brand dark:text-primary">
              {p.tag}
            </span>
            <strong className="text-lg leading-snug">{p.title}</strong>
            <span className="flex-grow text-sm leading-relaxed text-muted">{p.sub}</span>
            <div className="grid grid-cols-3 gap-1.5 text-center">
              {p.stats.map((s) => (
                <div key={s.label} className="rounded-lg bg-card-bg px-1 py-2">
                  <strong className="block text-sm">{s.value}</strong>
                  <span className="text-[11px] text-muted">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </SmartLink>
      ))}
    </div>
    <p className="mt-8 text-center text-lg text-muted">
      Preparing for Common Entrance, WAEC, SAT, High School Diploma or GCSE?{' '}
      <SmartLink to={LINKS.examPrep} className="font-bold text-brand underline underline-offset-4 dark:text-primary">
        See exam prep →
      </SmartLink>
    </p>
  </section>
);

export default ProgramCards;

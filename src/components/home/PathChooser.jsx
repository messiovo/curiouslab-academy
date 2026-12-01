// src/components/home/PathChooser.jsx
// "Not sure where to start? Pick a path." panel, plus the curriculum strip.

import React from 'react';
import { ChevronRight } from 'lucide-react';
import SmartLink from '../SmartLink';
import { PATHS, CURRICULUM_TAGS } from '../../data/homeContent';

const PathChooser = () => (
  <section className="mx-auto max-w-7xl px-6 pt-20">
    <div className="flex flex-wrap items-center gap-10 rounded-[32px] bg-brand p-8 md:p-12">
      <div className="flex flex-[1_1_320px] flex-col gap-4 text-white">
        <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
          Not sure where to start? <span className="text-secondary">Pick a path.</span>
        </h2>
        <p className="max-w-md text-lg leading-relaxed">
          Tell us what your child needs and we'll take you straight to the right class.
        </p>
      </div>

      <ul className="flex-[1_1_480px] overflow-hidden rounded-2xl bg-bg">
        {PATHS.map((path) => (
          <li key={path.title} className="border-b border-line last:border-b-0">
            <SmartLink
              to={path.href}
              className="flex items-center gap-4 px-6 py-5 transition hover:bg-soft"
            >
              <span
                className={`${path.tint} flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl font-display text-xl font-extrabold text-ink`}
                aria-hidden="true"
              >
                {path.letter}
              </span>
              <span className="flex flex-grow flex-col">
                <strong className="text-lg">{path.title}</strong>
                <span className="text-sm text-muted md:text-base">{path.sub}</span>
              </span>
              <ChevronRight size={20} aria-hidden="true" />
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>

    <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-4 rounded-3xl bg-secondary px-8 py-6 text-ink">
      <div className="flex-[1_1_340px]">
        <strong className="block text-lg">We teach to your child's school curriculum.</strong>
        <span>Send us the scheme of work or topic list and your child's tutor plans lessons around it.</span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {CURRICULUM_TAGS.map((tag) => (
          <li key={tag} className="rounded-full bg-white px-4 py-2 text-sm font-bold">
            {tag}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default PathChooser;

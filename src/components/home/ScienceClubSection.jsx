// src/components/home/ScienceClubSection.jsx

import React from 'react';
import { Check } from 'lucide-react';
import SmartLink from '../SmartLink';
import { LINKS } from '../../data/siteLinks';
import { CLUB, LEVELS } from '../../data/homeContent';

const perks = [
  'Live class every Saturday',
  'Science Playground or Virtual Lab access',
  'Science journal & challenges',
  'Every level ends with a science fair',
];

const LevelCard = ({ level }) => (
  <div className="flex flex-col gap-5 rounded-[28px] border-2 border-line p-8">
    <div className="flex items-center justify-between gap-3">
      <h3 className="font-display text-3xl font-extrabold">{level.name}</h3>
      <span className="rounded-full bg-soft px-3 py-1.5 font-bold text-brand dark:text-primary">
        Ages {level.ages}
      </span>
    </div>
    <p className="leading-relaxed text-muted">{level.intro}</p>
    <p className="text-sm font-bold">
      Learns in the <span className="text-brand dark:text-primary">{level.space}</span>
    </p>
    <ul className="flex flex-col gap-2.5 font-semibold">
      {level.samples.map((s) => (
        <li key={s} className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
          {s}
        </li>
      ))}
    </ul>
    <div className="mt-auto grid grid-cols-3 gap-2 text-center">
      {[
        [level.ages, 'Ages'],
        ['Group', 'Live class'],
        ['40 min', 'Saturdays'],
      ].map(([value, label]) => (
        <div key={label} className="rounded-xl bg-card-bg px-2 py-2.5">
          <strong className="block">{value}</strong>
          <span className="text-xs text-muted">{label}</span>
        </div>
      ))}
    </div>
  </div>
);

const ScienceClubSection = () => (
  <section id="club" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
    <div className="mb-12 flex flex-col items-center gap-4 text-center">
      <span className="rounded-full bg-secondary px-4 py-2 text-sm font-bold text-ink">
        Our flagship · Opens {CLUB.launchMonth}
      </span>
      <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-6xl">
        The CuriousLab Science Club
      </h2>
      <p className="max-w-2xl text-lg leading-relaxed text-muted">
        A live group science class every Saturday, with a full science curriculum, an online
        science space for each level and a science journal. For families in Nigeria and the UK.
      </p>
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      {LEVELS.map((level) => (
        <LevelCard key={level.name} level={level} />
      ))}

      {/* Founding-member offer */}
      <div className="flex flex-col gap-4 rounded-[28px] bg-deep p-8 text-white">
        <span className="self-start rounded-full bg-secondary px-3 py-1.5 text-xs font-extrabold tracking-wide text-ink">
          FOUNDING MEMBERS
        </span>
        <p>
          <span className="font-display text-6xl leading-none font-extrabold">₦0</span>
          <span className="text-lg"> for March</span>
        </p>
        <p className="text-lg leading-snug">
          Then {CLUB.monthlyPrice} a month, only if you choose to stay. No payment details needed to join.
        </p>
        <ul className="flex flex-col gap-2.5">
          {perks.map((perk) => (
            <li key={perk} className="flex items-center gap-2">
              <Check size={18} className="text-secondary" aria-hidden="true" />
              {perk}
            </li>
          ))}
        </ul>
        <div className="rounded-xl bg-white/10 px-4 py-3 text-sm leading-relaxed">
          <strong>Class time:</strong> {CLUB.classTime}
          <br />
          {CLUB.clockNote}
        </div>
        <SmartLink
          to={LINKS.joinClub}
          className="mt-auto rounded-full bg-secondary py-4 text-center text-lg font-extrabold text-ink transition hover:opacity-90"
        >
          Join free in March
        </SmartLink>
        <SmartLink to={LINKS.clubWaitlist} className="text-center text-sm underline">
          In the US or Canada? Join the waitlist
        </SmartLink>
      </div>
    </div>
  </section>
);

export default ScienceClubSection;

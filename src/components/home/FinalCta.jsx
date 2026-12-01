// src/components/home/FinalCta.jsx

import React from 'react';
import SmartLink from '../SmartLink';
import { LINKS } from '../../data/siteLinks';
import { CLUB } from '../../data/homeContent';

const FinalCta = () => (
  <section className="px-6 pb-24">
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 rounded-[32px] bg-brand px-8 py-16 text-center text-white">
      <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
        Give your child a month of real science, <span className="text-secondary">free.</span>
      </h2>
      <p className="max-w-xl text-lg">
        Join the Science Club in {CLUB.launchMonth}. No payment details needed.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <SmartLink
          to={LINKS.joinClub}
          className="rounded-full bg-secondary px-8 py-4 text-lg font-extrabold text-ink transition hover:opacity-90"
        >
          Join free in March
        </SmartLink>
        <SmartLink
          to={LINKS.tutoring}
          className="rounded-full border-2 border-white px-8 py-4 text-lg font-bold transition hover:bg-white/10"
        >
          Book one-on-one tutoring
        </SmartLink>
      </div>
    </div>
  </section>
);

export default FinalCta;

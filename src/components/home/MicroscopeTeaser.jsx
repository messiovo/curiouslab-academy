// src/components/home/MicroscopeTeaser.jsx

import React from 'react';
import { Lock } from 'lucide-react';
import SmartLink from '../SmartLink';
import { LINKS } from '../../data/siteLinks';
import microscopeImg from '../../assets/images/home/microscope-screenshot.webp';

// Change these to the specimens your microscope actually has.
const specimens = [
  { name: 'Onion skin', free: true, active: true },
  { name: 'Leaf surface', free: true },
  { name: 'Cheek cells', free: true },
  { name: 'Blood cells', free: false },
  { name: 'Pond water', free: false },
];

const MicroscopeTeaser = () => (
  <section id="lab" className="scroll-mt-24 bg-soft px-6 py-20">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-14">
      <div className="flex flex-[1_1_400px] flex-col gap-5">
        <span className="self-start rounded-full bg-bg px-4 py-2 text-sm font-bold text-brand dark:text-primary">
          Free · No sign-up
        </span>
        <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
          Try our virtual microscope
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Zoom into onion skin, leaves and more, right in the browser. Science Club members unlock
          every slide and save what they find in their science journal.
        </p>
        <SmartLink
          to={LINKS.microscope}
          className="self-start rounded-full bg-brand px-7 py-4 text-lg font-bold text-white transition hover:opacity-90"
        >
          Open the microscope
        </SmartLink>
      </div>

      <div className="flex flex-[1_1_460px] flex-col gap-5 rounded-[28px] bg-bg p-7 shadow-lg">
        <div className="flex items-center justify-center rounded-2xl bg-[#1E3A6B] p-4">
          <img
            src={microscopeImg}
            alt="The CuriousLab virtual microscope showing onion skin at 40x, with focus and zoom controls"
            className="max-h-[360px] w-auto rounded-xl"
            loading="lazy"
          />
        </div>
        <ul className="flex flex-wrap gap-2">
          {specimens.map((s) => (
            <li
              key={s.name}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${
                s.active
                  ? 'bg-brand text-white'
                  : s.free
                  ? 'bg-soft'
                  : 'bg-card-bg text-muted'
              }`}
            >
              {!s.free && <Lock size={14} aria-label="Members only" />}
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default MicroscopeTeaser;

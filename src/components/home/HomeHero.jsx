// src/components/home/HomeHero.jsx
// Option C: photos cut into science shapes (flask, hexagon, petri dish)
// joined by molecule lines.

import React from 'react';
import SmartLink from '../SmartLink';
import { LINKS } from '../../data/siteLinks';

// Pexels stock for now: swap for real CuriousLab photos when you have them
import liveClassImg from '../../assets/images/home/hero-live-class.webp';
import experimentImg from '../../assets/images/home/hero-experiment.webp';
import microscopeImg from '../../assets/images/home/microscope-screenshot.webp';

// Shape outlines in 0–1 units, so they scale with the photo
const ShapeDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <defs>
      <clipPath id="clip-flask" clipPathUnits="objectBoundingBox">
        <path d="M0.34,0 H0.66 V0.3 L0.97,0.86 Q1,0.99 0.88,1 H0.12 Q0,0.99 0.03,0.86 L0.34,0.3 Z" />
      </clipPath>
      <clipPath id="clip-hex" clipPathUnits="objectBoundingBox">
        <polygon points="0.25,0 0.75,0 1,0.5 0.75,1 0.25,1 0,0.5" />
      </clipPath>
    </defs>
  </svg>
);

const Chip = ({ children, className = '' }) => (
  <span
    className={`absolute z-20 flex items-center gap-2 rounded-full border-2 border-ink bg-bg px-3 py-1.5 text-sm font-bold whitespace-nowrap md:px-4 md:text-base ${className}`}
  >
    {children}
  </span>
);

const HeroShapes = () => (
  <div className="relative mx-auto aspect-square w-full max-w-[540px]">
    <ShapeDefs />

    {/* Molecule lines joining the shapes */}
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <line x1="22" y1="45" x2="72" y2="24" stroke="#4A90E2" strokeWidth="0.8" />
      <line x1="22" y1="45" x2="64" y2="76" stroke="#4A90E2" strokeWidth="0.8" />
      <line x1="72" y1="24" x2="64" y2="76" stroke="#4A90E2" strokeWidth="0.8" strokeDasharray="2 2" />
      <circle cx="47" cy="34.5" r="2.2" fill="#FFDE21" stroke="#14213D" strokeWidth="0.5" />
      <circle cx="43" cy="60.5" r="2.2" fill="#FFDE21" stroke="#14213D" strokeWidth="0.5" />
      <circle cx="68" cy="50" r="1.6" fill="#4A90E2" />
    </svg>

    {/* Flask: virtual lab */}
    <div className="absolute top-[6%] left-0 h-[66%] w-[42%]">
      <div className="absolute inset-0 translate-x-2 translate-y-2 bg-secondary [clip-path:url(#clip-flask)]" />
      <img
        src={microscopeImg}
        alt="The CuriousLab virtual microscope"
        className="relative h-full w-full bg-[#1E3A6B] object-cover object-top [clip-path:url(#clip-flask)]"
      />
    </div>
    <Chip className="top-[72%] left-[2%]">
      <span className="h-2.5 w-2.5 rounded-full bg-secondary" aria-hidden="true" /> Virtual lab
    </Chip>

    {/* Hexagon: live classes */}
    <div className="absolute top-0 right-0 h-[46%] w-[53%]">
      <div className="absolute inset-0 translate-x-2 translate-y-2 bg-primary [clip-path:url(#clip-hex)]" />
      <img
        src={liveClassImg}
        alt="A boy taking part in an online class on his laptop"
        className="relative h-full w-full object-cover object-[70%_center] [clip-path:url(#clip-hex)]"
      />
    </div>
    <Chip className="top-[44%] right-[2%]">
      <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" /> Live classes
    </Chip>

    {/* Petri dish: experiments at home */}
    <div className="absolute bottom-[2%] left-[36%] aspect-square w-[50%] rounded-full border-[6px] border-ink bg-bg p-1.5 md:border-8">
      <img
        src={experimentImg}
        alt="A boy in safety goggles and gloves doing a science experiment"
        className="h-full w-full rounded-full object-cover object-[50%_30%]"
      />
    </div>
    <Chip className="bottom-[0%] left-[8%]">
      <span className="h-2.5 w-2.5 rounded-full bg-[#F28C6B]" aria-hidden="true" /> Experiments at home
    </Chip>
  </div>
);

const HomeHero = () => (
  <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-14 pb-16 md:pt-20 lg:grid-cols-2">
    {/* Text */}
    <div className="order-2 flex flex-col gap-6 lg:order-1">
      <span className="self-start rounded-full bg-soft px-4 py-2 text-sm font-bold text-brand dark:text-primary">
        Live Science Club · Ages 6–11
      </span>
      <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-7xl">
        Little questions.
        <br />
        <span className="text-brand dark:text-primary">Big discoveries.</span>
      </h1>
      <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
        Live science classes for curious kids aged 6–17. Guided investigations with a real teacher,
        a virtual lab in the browser and experiments with things you already have at home.
      </p>
      <div className="flex flex-wrap gap-3">
        <SmartLink
          to={LINKS.joinClub}
          className="rounded-full bg-brand px-7 py-4 text-lg font-bold text-white transition hover:opacity-90"
        >
          Join the founding Science Club – free in March
        </SmartLink>
        <SmartLink
          to={LINKS.microscope}
          className="rounded-full border-2 border-text px-7 py-4 text-lg font-bold transition hover:bg-text/5"
        >
          Try the free microscope
        </SmartLink>
      </div>
      <p className="text-sm text-muted md:text-base">
        Plus one-on-one Math, Science and English tutoring for families in Nigeria, across Africa,
        the UK, the US and Canada.
      </p>
    </div>

    {/* Science-shaped photos */}
     <div className="order-1 lg:order-2">
      <HeroShapes />
    </div>
  </section>
);

export default HomeHero;
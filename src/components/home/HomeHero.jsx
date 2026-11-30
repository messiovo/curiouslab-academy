// src/components/home/HomeHero.jsx

import React from 'react';
import SmartLink from '../SmartLink';
import PhotoSlot from './PhotoSlot';
import { LINKS } from '../../data/siteLinks';

// Hero photos (Pexels stock for now: swap for real CuriousLab photos when you have them)
import liveClassImg from '../../assets/images/home/hero-live-class.webp';
import experimentImg from '../../assets/images/home/hero-experiment.webp';
import virtualLabImg from '../../assets/images/home/hero-virtual-lab.webp';

const heroPhotos = [
  { label: 'Live classes', image: liveClassImg, alt: 'A girl writing notes during an online class', placeholder: 'Photo: child in a live class on a laptop', tint: 'bg-[#DCE9F8]', side: 'right' },
  { label: 'Experiments at home', image: experimentImg, alt: 'A boy in safety goggles and gloves doing a science experiment', placeholder: 'Photo: child doing a kitchen experiment', tint: 'bg-[#FFF4B8]', side: 'left' },
  { label: 'Virtual lab', image: virtualLabImg, alt: 'The CuriousLab virtual microscope with onion skin at 40x', placeholder: 'Screenshot: the virtual microscope', tint: 'bg-[#DCE9F8]', side: 'right' },
];

const HomeHero = () => {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-14 pb-16 md:pt-20 lg:grid-cols-2">
      {/* Text */}
      <div className="flex flex-col gap-6">
        <span className="self-start rounded-full bg-soft px-4 py-2 text-sm font-bold text-brand dark:text-primary">
          Real science. Not just coding and screens.
        </span>
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-7xl">
          The science your curious kid deserves.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
          Live classes with real teachers, a virtual lab in the browser and hands-on
          experiments with things you already have at home.
        </p>
        <div className="flex flex-wrap gap-3">
          <SmartLink
            to={LINKS.joinClub}
            className="rounded-full bg-brand px-7 py-4 text-lg font-bold text-white transition hover:opacity-90"
          >
            Join the Science Club – free in March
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

      {/* Photos with yellow labels */}
      <div className="flex flex-col gap-5">
        {heroPhotos.map((photo) => (
          <div
            key={photo.label}
            className={`flex flex-col ${photo.side === 'right' ? 'items-end' : 'items-start'}`}
          >
            <PhotoSlot
              image={photo.image}
              label={photo.placeholder}
              alt={photo.alt}
              tint={photo.tint}
              className="h-40 w-[80%] rounded-[120px] md:h-48"
            />
            <span
              className={`-mt-7 rounded-full bg-secondary px-5 py-3 font-display text-lg font-extrabold text-ink shadow-sm md:text-xl ${
                photo.side === 'right' ? 'self-start ml-[8%]' : 'self-end mr-[6%]'
              }`}
            >
              ● {photo.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeHero;

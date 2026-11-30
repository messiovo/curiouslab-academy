// src/components/home/WhyChoose.jsx

import React from 'react';
import { FlaskConical, User, BookOpen } from 'lucide-react';
import SmartLink from '../SmartLink';
import { LINKS } from '../../data/siteLinks';

const reasons = [
  {
    icon: FlaskConical,
    color: 'bg-secondary',
    title: 'Real science, not just screens',
    text: "We start with how the world works: plants, magnets, light, the human body. Kids experiment with household items, so you don't need a kit.",
  },
  {
    icon: User,
    color: 'bg-[#FFB4C8]',
    title: 'One-on-one attention',
    text: "Tutoring is live and one-on-one, so the teacher knows your child, follows their pace and tells you how they're doing.",
  },
  {
    icon: BookOpen,
    color: 'bg-[#A8E6C8]',
    title: "Follows your child's curriculum",
    text: 'Nigeria, the UK, the US or Canada: lessons are built around what your child is learning at school, so it helps in class too.',
  },
];

const WhyChoose = () => (
  <section className="mt-20 bg-primary px-6 py-20">
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
      <h2 className="text-center font-display text-4xl leading-tight font-extrabold tracking-tight text-white md:text-6xl">
        Why families choose CuriousLab
      </h2>
      <div className="grid w-full gap-5 md:grid-cols-3">
        {reasons.map(({ icon: Icon, color, title, text }) => (
          <div key={title} className="flex flex-col gap-4 rounded-[28px] bg-bg p-9">
            <span className={`${color} flex h-[72px] w-[72px] items-center justify-center rounded-full`}>
              <Icon size={34} className="text-ink" aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl leading-tight font-extrabold">{title}</h3>
            <p className="leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
      <SmartLink
        to={LINKS.joinClub}
        className="rounded-full bg-ink px-8 py-4 text-lg font-bold text-white transition hover:opacity-90"
      >
        Get started
      </SmartLink>
    </div>
  </section>
);

export default WhyChoose;

// src/pages/CurriculumPage.jsx
// Curriculum (route: /curriculum). All text lives in src/data/curriculum.js.

import React, { useState } from 'react';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import { BOOKING } from '../data/subjects';
import { SUBJECT_LINKS, CURRICULA, MATCH_STEPS, OWN_PROGRAMMES } from '../data/curriculum';
import isio from '../assets/images/science-club/isio.webp';

const Eyebrow = ({ children }) => (
  <span className="text-xs font-extrabold tracking-[0.12em] text-brand dark:text-primary">{children}</span>
);

const Label = Eyebrow;

const CurriculumPage = () => {
  const [country, setCountry] = useState('all');
  const shown = country === 'all' ? CURRICULA : CURRICULA.filter((c) => c.id === country);
  const waHref = `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(
    "Hello CuriousLab! Do you cover my child's curriculum? School and grade: "
  )}`;

  const filterBtn = (id, label) => (
    <button
      key={id}
      type="button"
      aria-pressed={country === id}
      onClick={() => setCountry(id)}
      className={`rounded-full border-2 px-4 py-2 font-bold transition ${
        country === id ? 'border-brand bg-brand text-white' : 'border-line text-text hover:border-brand/50'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-bg font-sans text-text">
      {/* 1. HERO */}
      <section className="bg-soft px-6 py-14 md:py-16 dark:bg-deep">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10">
          <div className="flex flex-[1_1_520px] flex-col gap-4">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">
              OUR CURRICULUM
            </span>
            <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
              Lessons that follow <span className="text-brand dark:text-primary">your child's school.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              Wherever you live, one-on-one lessons are built around what your child is learning at school, often straight
              from their scheme of work. Our own programmes add the hands-on fun.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-bold text-muted">Subjects:</span>
              {SUBJECT_LINKS.map((s) => (
                <SmartLink
                  key={s.title}
                  to={s.href}
                  className="rounded-full border-2 border-line bg-white px-4 py-2 font-bold text-ink no-underline hover:border-brand"
                >
                  {s.title}
                </SmartLink>
              ))}
            </div>
          </div>
          <div className="mx-auto flex flex-[0_1_300px] justify-center">
            <img src={isio} alt="Isio" className="h-48 w-48 rounded-full border-8 border-white bg-[#DCE9F8] object-cover md:h-56 md:w-56" />
          </div>
        </div>
      </section>

      {/* 2. COUNTRIES */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Eyebrow>PICK YOUR COUNTRY</Eyebrow>
        <h2 className="mt-2 mb-6 font-display text-4xl font-extrabold tracking-tight md:text-5xl">The curricula we teach</h2>
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter by country">
          {filterBtn('all', 'All')}
          {CURRICULA.map((c) => filterBtn(c.id, `${c.flag} ${c.code}`))}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {shown.map((c) => (
            <div key={c.id} className={`flex flex-col gap-3.5 rounded-[28px] p-7 ${c.tint} dark:bg-card-bg`}>
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-ink px-2 py-1 text-xs font-extrabold text-white">{c.code}</span>
                <h3 className="font-display text-3xl font-extrabold">{c.name}</h3>
              </div>
              <div>
                <Label>CURRICULUM</Label>
                <p className="mt-0.5 leading-normal font-semibold">{c.curriculum}</p>
              </div>
              <div>
                <Label>LEVELS WE TEACH</Label>
                <p className="mt-0.5 leading-normal text-muted">{c.levels}</p>
              </div>
              <div>
                <Label>EXAM PREP</Label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {c.exams.map((e) => (
                    <SmartLink
                      key={e.title}
                      to={e.href}
                      className="rounded-full border-2 border-line bg-white px-3 py-1.5 text-sm font-bold text-brand no-underline hover:border-brand"
                    >
                      {e.title} →
                    </SmartLink>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW WE MATCH */}
      <section className="bg-ink px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 font-display text-4xl font-extrabold tracking-tight">How we match your child's school</h2>
          <p className="mb-7 text-lg text-[#DCE4EF]">You don't need to know the curriculum. Your child's school work tells us.</p>
          <ol className="grid gap-4 md:grid-cols-3">
            {MATCH_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-white/15 bg-white/[0.07] p-6">
                <span className="font-display text-4xl font-extrabold text-secondary">{String(i + 1).padStart(2, '0')}</span>
                <strong className="my-1.5 block text-xl">{s.title}</strong>
                <span className="leading-normal text-[#DCE4EF]">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. OWN PROGRAMMES */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Eyebrow>CURIOUSLAB PROGRAMMES</Eyebrow>
        <h2 className="mt-2 mb-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Our own curriculum, built for curious minds
        </h2>
        <p className="mb-7 max-w-3xl text-lg text-muted">
          Alongside school subjects, we've written our own programmes. Here's a taste of what children explore.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OWN_PROGRAMMES.map((p) => (
            <div key={p.title} className="flex flex-col gap-2.5 rounded-[28px] border-2 border-line bg-card-bg p-6">
              <div className="flex items-center gap-3.5">
                <img src={p.img} alt="" className={`h-16 w-16 flex-shrink-0 rounded-full object-cover ${p.tint}`} />
                <div>
                  <h3 className="font-display text-xl leading-tight font-extrabold">{p.title}</h3>
                  <span className="text-sm font-bold text-brand dark:text-primary">{p.meta}</span>
                </div>
              </div>
              <span className="mt-1 text-xs font-extrabold tracking-[0.12em] text-muted">A FEW OF OUR TOPICS</span>
              <div className="flex flex-wrap gap-2">
                {p.topics.map((t) => (
                  <span key={t} className="rounded-full bg-soft px-3 py-1.5 text-sm font-bold dark:bg-deep">
                    {t}
                  </span>
                ))}
                <span className="px-1 py-1.5 text-sm text-muted">and more…</span>
              </div>
              <SmartLink to={p.link.href} className="mt-auto pt-2 font-extrabold text-brand dark:text-primary">
                {p.link.title} →
              </SmartLink>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-col items-center gap-3 rounded-[32px] bg-brand p-10 text-center text-white md:p-11">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Not sure if we cover your child's curriculum?</h2>
          <p className="text-lg text-[#DCE9F8]">Tell us their school and grade, and we'll let you know.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <SmartLink to={LINKS.tutoring} className="rounded-full bg-secondary px-6 py-3.5 font-extrabold text-ink no-underline">
              {BOOKING.label}
            </SmartLink>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white px-6 py-3.5 font-extrabold text-white no-underline"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CurriculumPage;

// src/pages/ExamPrepPage.jsx
// Exam preparation (route: /exam-prep). Exams come from src/data/exams.js.

import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import exams from '../data/exams';
import { BOOKING } from '../data/subjects';
import examImg from '../assets/images/subjects/exam-prep.webp';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'us', label: 'US' },
  { id: 'ca', label: 'Canada' },
  { id: 'uk', label: 'UK' },
  { id: 'ng', label: 'Nigeria' },
];

const STEPS = [
  ['Find the gaps', 'A first lesson to see what your child already knows and where they lose marks.'],
  ['A clear plan', 'Topics in order, timed to the exam date, so nothing is left to the last week.'],
  ['Real exam practice', 'Past-paper style questions, regular tests and exam technique.'],
  ['Updates for parents', "You'll know how they're doing and what's next."],
];

const whatsapp = (text) => `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(text)}`;

const ExamPrepPage = () => {
  const [country, setCountry] = useState('all');
  const { hash } = useLocation();

  // /exam-prep#gcse scrolls to that exam
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);
  const shown = exams.filter((e) => country === 'all' || e.country === country);

  return (
    <div className="bg-bg font-sans text-text">
      {/* HERO */}
      <section className="bg-[#14213D] px-6 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10">
        <div className="flex flex-[1_1_480px] flex-col gap-4">
          <span className="self-start rounded-full bg-secondary px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-ink">
            ONE-ON-ONE EXAM PREPARATION
          </span>
          <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
            Walk into the exam <span className="text-secondary">ready.</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">
            Focused one-on-one preparation for school exams and standardized tests in the UK, Canada, the US and Nigeria. Live
            online, at a time that suits your family.
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by country">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setCountry(f.id)}
                aria-pressed={country === f.id}
                className={`rounded-full px-4 py-2 font-bold transition ${
                  country === f.id ? 'bg-secondary text-ink' : 'border border-white/40 text-white hover:bg-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <img
          src={examImg}
          alt="Teenage Maya and Isio preparing for an exam with a practice paper, calculator and laptop"
          className="w-full flex-[1_1_380px] rounded-[28px] object-cover"
        />
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-12 pb-20">
        {/* EXAMS */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((e) => (
            <div
              key={e.id}
              id={e.id}
              className={`flex scroll-mt-24 flex-col gap-2.5 rounded-3xl border-2 bg-bg p-6 ${e.featured ? 'border-brand dark:border-primary' : 'border-line'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-[#14213D] px-2.5 py-1 text-xs font-extrabold text-white uppercase">{e.countryLabel}</span>
                {e.badge && (
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide ${
                      e.badge === 'NEW' ? 'bg-secondary text-ink' : 'bg-[#C9EEDB] text-[#1F6B3A]'
                    }`}
                  >
                    {e.badge}
                  </span>
                )}
              </div>
              <strong className="font-display text-2xl leading-tight">{e.name}</strong>
              <span className="font-bold text-brand dark:text-primary">{e.who}</span>
              <span className="leading-relaxed text-muted">{e.text}</span>
              <ul className="flex flex-wrap gap-1.5">
                {e.subjects.map((x) => (
                  <li key={x} className="rounded-full bg-soft px-3 py-1 text-xs font-bold">
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                <span className="font-extrabold">{e.price}</span>
                <a
                  href={whatsapp(`Hello CuriousLab, I'd like to book ${e.name} preparation.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brand px-4 py-2.5 font-extrabold text-white transition hover:opacity-90"
                >
                  {BOOKING.label}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* HOW WE PREPARE */}
        <section className="rounded-[32px] bg-soft p-7 md:p-9">
          <h2 className="mb-5 font-display text-3xl font-extrabold">How we prepare students</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="rounded-3xl bg-bg p-5">
                <strong className="text-lg">
                  {i + 1}. {title}
                </strong>
                <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* NOT SURE */}
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-[32px] bg-secondary p-8 text-ink">
          <div className="flex-[1_1_440px]">
            <strong className="block font-display text-3xl leading-tight">Not sure which exam your child is taking?</strong>
            <p className="mt-2 text-lg">Tell us their grade and country, and we'll tell you what to prepare for.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsapp("Hello CuriousLab, I'm not sure which exam my child needs to prepare for.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-extrabold text-white"
            >
              <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
            </a>
            <SmartLink to={LINKS.tutoring} className="rounded-full bg-ink px-6 py-3.5 font-extrabold text-white">
              {BOOKING.label}
            </SmartLink>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ExamPrepPage;

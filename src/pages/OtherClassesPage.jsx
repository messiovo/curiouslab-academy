// src/pages/OtherClassesPage.jsx
// Smaller classes (route: /other-classes). Classes come from src/data/otherClasses.js.

import React from 'react';
import { MessageCircle } from 'lucide-react';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import otherClasses from '../data/otherClasses';
import { BOOKING } from '../data/subjects';

const whatsapp = (text) => `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(text)}`;

const OtherClassesPage = () => (
  <div className="bg-bg font-sans text-text">
    {/* HERO */}
    <section className="bg-soft px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-4">
        <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">
          MORE FROM CURIOUSLAB
        </span>
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">Other classes</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          Smaller classes taught live online by CuriousLab teachers, alongside our Science, Math and English lessons.
        </p>
      </div>
    </section>

    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12 pb-20">
      {/* CLASSES */}
      <div className="grid gap-5 md:grid-cols-2">
        {otherClasses.map((c) => (
          <div key={c.id} className="flex flex-col gap-3 rounded-3xl border-2 border-line p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-3xl font-extrabold">{c.name}</h2>
              {c.tag && (
                <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-ink uppercase">
                  {c.tag}
                </span>
              )}
            </div>
            <p className="leading-relaxed text-muted">{c.text}</p>
            <ul className="flex flex-wrap gap-2">
              {c.topics.map((t) => (
                <li key={t} className="rounded-full bg-soft px-3 py-1.5 text-sm font-bold">
                  {t}
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-2 gap-2.5">
              {[
                ['Ages', c.ages],
                ['Format', c.format],
                ['Price', c.price],
                ['Teacher', c.teacher],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-card-bg px-3.5 py-2.5">
                  <dt className="text-xs font-bold text-muted">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap gap-3 pt-1">
              <a
                href={whatsapp(`Hello CuriousLab, I'd like to book ${c.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand px-5 py-3 font-extrabold text-white transition hover:opacity-90"
              >
                {BOOKING.label}
              </a>
            </div>
          </div>
        ))}

        {/* REQUEST A CLASS */}
        <div className="flex flex-col justify-center gap-3 rounded-3xl bg-secondary p-7 text-ink">
          <h2 className="font-display text-3xl font-extrabold">Can't find what you need?</h2>
          <p className="text-lg leading-relaxed">
            Tell us what your child needs and we'll let you know if we can help.
          </p>
          <a
            href={whatsapp("Hello CuriousLab, I'm looking for a class that isn't on your website.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#25D366] px-6 py-3.5 font-extrabold text-white"
          >
            <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
          </a>
        </div>
      </div>

      {/* MAIN SUBJECTS */}
      <section>
        <h2 className="mb-4 font-display text-2xl font-extrabold">Our main subjects</h2>
        <div className="flex flex-wrap gap-2.5">
          {[
            ['Math', LINKS.mathTutoring],
            ['Science', LINKS.science],
            ['General Knowledge', LINKS.generalKnowledge],
            ['English Express', LINKS.englishExpress],
            ['Coding: Scratch', LINKS.coding],
            ['Ms. Abacus', LINKS.msAbacus],
            ['Exam prep', LINKS.examPrep],
            ['Science Club', LINKS.scienceClub],
          ].map(([label, to]) => (
            <SmartLink
              key={label}
              to={to}
              className="rounded-full border-2 border-line px-4 py-2.5 font-bold transition hover:border-primary"
            >
              {label}
            </SmartLink>
          ))}
        </div>
      </section>
    </main>
  </div>
);

export default OtherClassesPage;

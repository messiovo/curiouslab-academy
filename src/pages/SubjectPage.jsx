// src/pages/SubjectPage.jsx
// One template for every subject (route: /subjects/:subjectId).
// Content comes from src/data/subjects.js.

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import subjects, { BOOKING, TUTORING_PRICE } from '../data/subjects';

const LEVEL_TINTS = ['bg-[#FFF9D6] dark:bg-[#3A3518]', 'bg-soft', 'bg-[#E8F6EE] dark:bg-[#1B2E25]'];
const OPTION_TINTS = ['bg-[#DCE9F8]', 'bg-[#FFF4B8]', 'bg-[#C9EEDB]'];

const whatsappFor = (subjectName) =>
  `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(
    `Hello CuriousLab, I'd like to know more about ${subjectName} lessons.`
  )}`;

const SubjectPage = () => {
  const { subjectId } = useParams();
  const s = subjects[subjectId];

  if (!s) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="mb-3 font-display text-4xl font-extrabold">Subject not found</h1>
        <Link to="/" className="font-bold text-brand underline dark:text-primary">
          Go to the homepage
        </Link>
      </main>
    );
  }

  const wa = whatsappFor(s.name);
  const facts = [
    ...s.facts,
    { label: 'Nigeria', value: `${TUTORING_PRICE.ngn}/hr` },
    { label: 'International', value: `${TUTORING_PRICE.usd}/hr` },
  ];

  const BookButtons = ({ light = false }) => (
    <div className="flex flex-wrap gap-3">
      <SmartLink
        to={`${LINKS.tutoring}?subject=${s.id}`}
        className={`rounded-full px-6 py-3.5 font-extrabold transition hover:opacity-90 ${
          light ? 'bg-secondary text-ink' : 'bg-brand text-white'
        }`}
      >
        {BOOKING.label}
      </SmartLink>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-extrabold transition hover:opacity-90 ${
          light ? 'border-2 border-white text-white' : 'bg-[#25D366] text-white'
        }`}
      >
        <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
      </a>
    </div>
  );

  return (
    <div className="bg-bg font-sans text-text">
      {/* HERO */}
      <section className={`${s.heroTint} px-6 py-14`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10">
          <div className="flex flex-[1_1_500px] flex-col gap-4">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand uppercase">
              {s.eyebrow}
            </span>
            <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">{s.title}</h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">{s.intro}</p>
            <BookButtons />
            {BOOKING.note && <p className="text-sm font-semibold">{BOOKING.note}</p>}
          </div>
          <div className="flex flex-[1_1_360px] flex-col gap-4">
          {s.image && (
            <img src={s.image} alt={s.imageAlt || ''} className="w-full rounded-[28px] object-cover shadow-lg" />
          )}
          <div className="flex flex-col gap-3.5 rounded-[28px] bg-bg p-6 shadow-lg">
            <dl className="grid grid-cols-2 gap-2.5">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl bg-card-bg px-3.5 py-3">
                  <dt className="text-xs font-bold text-muted">{f.label}</dt>
                  <dd className="text-lg font-extrabold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-line pt-3">
              {s.teachingNow && (
                <>
                  <span className="text-xs font-extrabold tracking-widest text-brand dark:text-primary">TEACHING NOW</span>
                  <p className="mt-1 font-bold">{s.teachingNow}</p>
                </>
              )}
              <p className="mt-1 text-sm text-muted">Families in the UK, Canada and Nigeria</p>
            </div>
          </div>
          </div>
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-14 pb-20">
        {/* OPTIONS */}
        <section>
          <h2 className="mb-5 font-display text-4xl font-extrabold tracking-tight">{s.optionsTitle}</h2>
          <div className={`grid gap-4 ${s.options.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {s.options.map((o, i) => (
              <div key={o.title} className="flex flex-col gap-2.5 rounded-3xl border-2 border-line p-6">
                <span
                  className={`flex h-12 min-w-12 items-center justify-center self-start rounded-2xl px-3 font-display text-xl font-extrabold text-ink ${
                    OPTION_TINTS[i % OPTION_TINTS.length]
                  }`}
                >
                  {o.badge}
                </span>
                <strong className="text-xl">{o.title}</strong>
                <span className="leading-relaxed text-muted">{o.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT WE TEACH */}
        <section>
          <h2 className="mb-5 font-display text-4xl font-extrabold tracking-tight">What we teach</h2>
          <div className={`grid gap-4 ${s.levels.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {s.levels.map((l, i) => (
              <div key={l.name} className={`flex flex-col gap-3 rounded-3xl p-6 ${LEVEL_TINTS[i % LEVEL_TINTS.length]}`}>
                <strong className="text-lg">{l.name}</strong>
                <ul className="flex flex-wrap gap-2">
                  {l.topics.map((t) => (
                    <li key={t} className="rounded-full bg-bg px-3.5 py-2 text-sm font-bold">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS + CURRICULA */}
        <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[28px] bg-[#14213D] p-7 text-white">
            <h2 className="mb-5 font-display text-3xl font-extrabold">How it works</h2>
            <ol className="flex flex-col gap-4">
              {[
                ['Tell us about your child.', 'Share their grade, school curriculum or the topics they find hard.'],
                ['We match a teacher', "and plan lessons around what they're learning at school."],
                ['Live one-on-one lessons online,', "with regular updates on how they're doing."],
              ].map(([bold, rest], i) => (
                <li key={bold} className="flex gap-3.5">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-secondary font-extrabold text-ink">
                    {i + 1}
                  </span>
                  <span>
                    <strong>{bold}</strong> {rest}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-3.5 rounded-[28px] border-2 border-line p-7">
            <h2 className="font-display text-2xl font-extrabold">Curricula and exams</h2>
            <ul className="flex flex-wrap gap-2">
              {s.curricula.map((c) => (
                <li key={c} className="rounded-full bg-soft px-3.5 py-2 text-sm font-bold text-brand dark:text-primary">
                  {c}
                </li>
              ))}
            </ul>
            <Link to={LINKS.examPrep} className="mt-auto inline-flex items-center gap-1.5 font-extrabold text-brand dark:text-primary">
              See all exam preparation <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* REVIEW */}
        {s.review && (
          <section className="flex flex-wrap items-start gap-6 rounded-[32px] bg-secondary p-8 text-ink">
            <span
              className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-[42%_58%_50%_50%] bg-white font-display text-6xl font-extrabold text-brand"
              aria-hidden="true"
            >
              “
            </span>
            <figure className="flex-[1_1_480px]">
              <blockquote className="font-display text-2xl leading-snug font-extrabold whitespace-pre-line">{s.review.quote}</blockquote>
              <figcaption className="mt-3 font-bold">— {s.review.who}</figcaption>
            </figure>
          </section>
        )}

        {/* RELATED */}
        <section>
          <h2 className="mb-5 font-display text-3xl font-extrabold">{s.relatedTitle}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {s.related.map((r) => (
              <SmartLink
                key={r.title}
                to={r.to}
                className="flex flex-col gap-1.5 rounded-3xl border-2 border-line p-5 transition hover:border-primary"
              >
                <strong className="text-lg">{r.title}</strong>
                <span className="text-sm text-muted">{r.text}</span>
                <span className="mt-1 font-extrabold text-brand dark:text-primary">{r.cta} →</span>
              </SmartLink>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="flex flex-col items-center gap-4 rounded-[32px] bg-brand px-6 py-12 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">{s.ctaTitle}</h2>
          <p className="text-lg">
            {TUTORING_PRICE.ngn} or {TUTORING_PRICE.usd} {TUTORING_PRICE.per}
          </p>
          <BookButtons light />
        </section>
      </main>
    </div>
  );
};

export default SubjectPage;

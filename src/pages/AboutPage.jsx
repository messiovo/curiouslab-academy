// src/pages/AboutPage.jsx
// About CuriousLab (route: /about).
// Team names, bios, photos, the teacher-selection steps and the review all come
// from src/data/homeContent.js, so the homepage and this page always match.
// Page-only text (story, values, steps, companions) is in the lists below.

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import SmartLink from '../components/SmartLink';
import PhotoSlot from '../components/home/PhotoSlot';
import { LINKS } from '../data/siteLinks';
import { TEACHERS, TEACHER_INTRO, TEACHER_STEPS, REVIEWS } from '../data/homeContent';
import mercyPhoto from '../assets/images/home/teacher-mercy.webp';
import maya from '../assets/images/science-club/maya.webp';
import isio from '../assets/images/science-club/isio.webp';
import robo from '../assets/images/science-club/robo.webp';
import msAbacus from '../assets/images/characters/ms-abacus.webp';

const YELLOW_TINT = 'bg-[#FFF4B8]';
const BLUE_TINT = 'bg-[#DCE9F8]';

const FACTS = [
  { label: 'REACH', value: 'UK · Canada · Nigeria', text: 'Families we teach today', bg: 'bg-[#FFF9D6]' },
  { label: 'LEARNING', value: 'Grades 1–11', text: 'From first numbers to GCSE and SAT', bg: 'bg-soft' },
  { label: 'EXPERIENCE', value: 'Live + interactive', text: 'Live lessons, plus our Playground, Virtual Lab and microscope', bg: 'bg-[#E8F6EE]' },
];

const VALUES = [
  { title: 'Curiosity comes first', text: 'Children learn better when they can ask questions, investigate and find the answers themselves.' },
  { title: 'Every child learns differently', text: "Lessons follow your child's curriculum and pace, with patient teaching and activities that keep them engaged." },
  { title: 'Learning should be meaningful', text: 'We connect what children learn in class to experiments, real life and the world around them.' },
];

const STEPS = [
  { title: 'Tell us about your child', text: 'Their age or grade, curriculum and what they need help with.', img: maya, tint: YELLOW_TINT },
  { title: 'Find the right programme', text: 'We match a teacher and agree a lesson time with you on WhatsApp.', img: msAbacus, tint: BLUE_TINT },
  { title: 'Learn through live lessons', text: 'One-on-one lessons, or live group science in the Science Club.', img: robo, tint: YELLOW_TINT },
  { title: 'Track progress and celebrate', text: 'Regular updates for you, and practice tests for exam students.', img: isio, tint: BLUE_TINT },
];

const COMPANIONS = [
  { name: 'Maya', tag: 'Our curious explorer', text: 'Always asking "why?" and ready to test it with an experiment.', img: maya, tint: YELLOW_TINT },
  { name: 'Isio', tag: 'Our problem solver', text: 'Loves puzzles, patterns and working out how things fit together.', img: isio, tint: BLUE_TINT },
  { name: 'RoboBuddy', tag: 'Our robot lab assistant', text: 'Helps run the Virtual Lab and cheers on every discovery.', img: robo, tint: YELLOW_TINT },
  { name: 'Ms. Abacus', tag: 'The face of our Math', text: 'Leads Mental Math and the abacus programme, one bead at a time.', img: msAbacus, tint: BLUE_TINT },
];

const EXPECT = [
  { title: 'Live, teacher-led lessons', text: 'A real teacher explains, encourages questions and guides your child the whole way through.' },
  { title: 'Age-appropriate learning', text: "Activities pitched to your child's age, grade and ability." },
  { title: 'One-on-one or small group', text: 'Individual lessons for most subjects, and live group sessions in the Science Club.' },
  { title: 'Learning beyond the lesson', text: 'Experiments, challenges and our virtual tools to explore ideas in different ways.' },
  { title: 'Practice and progress', text: 'Children apply what they learn and build skills and confidence over time.' },
];

const Eyebrow = ({ children, className = '' }) => (
  <span className={`text-xs font-extrabold tracking-[0.12em] text-brand dark:text-primary ${className}`}>{children}</span>
);

const AboutPage = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
  }, [hash]);

  // Show up to two reviews here. A review can set `short` for a shorter line on
  // this page; otherwise its first line is used.
  const reviews = REVIEWS.slice(0, 2).map((r) => ({ ...r, line: r.short || r.quote.split('\n')[0] }));

  return (
    <div className="bg-bg font-sans text-text">
      {/* 1. HERO */}
      <section className="bg-soft px-6 py-14 md:py-16 dark:bg-deep">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12">
          <div className="flex flex-[1_1_440px] flex-col gap-4">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">
              ABOUT CURIOUSLAB ACADEMY
            </span>
            <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
              We help curious children <span className="text-brand dark:text-primary">understand their world.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Learning should go beyond memorising facts. Through live lessons, experiments and interactive tools, we help
              children ask questions, explore ideas and work out how the world around them works.
            </p>
            <p className="font-display text-xl font-extrabold text-brand dark:text-primary">
              Every great discovery begins with curiosity.
            </p>
          </div>

          <div className="relative mx-auto h-[400px] w-full max-w-[440px] flex-[1_1_360px] sm:h-[440px]">
            <img
              src={mercyPhoto}
              alt="Mercy, founder of CuriousLab Academy"
              className="absolute top-0 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full border-8 border-white object-cover shadow-xl sm:h-72 sm:w-72"
            />
            <span className="absolute top-52 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-extrabold whitespace-nowrap text-ink sm:top-64">
              Mercy · Founder
            </span>
            <img src={maya} alt="Maya" className={`absolute bottom-0 left-0 h-28 w-28 rounded-full border-[6px] border-white object-cover sm:h-36 sm:w-36 ${YELLOW_TINT}`} />
            <img src={isio} alt="Isio" className={`absolute bottom-3 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full border-[6px] border-white object-cover sm:h-32 sm:w-32 ${BLUE_TINT}`} />
            <img src={robo} alt="RoboBuddy" className={`absolute right-0 bottom-0 h-28 w-28 rounded-full border-[6px] border-white object-cover sm:h-36 sm:w-36 ${YELLOW_TINT}`} />
          </div>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section className="mx-auto flex max-w-6xl flex-wrap gap-12 px-6 pt-20 pb-10">
        <div className="flex flex-[1_1_340px] flex-col gap-5">
          <div>
            <Eyebrow>OUR STORY</Eyebrow>
            <h2 className="mt-2 font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
              A little curiosity. A bigger vision.
            </h2>
          </div>
          <div className="flex items-center gap-4 rounded-3xl bg-[#FFF9D6] p-5 dark:bg-card-bg">
            <img src={mercyPhoto} alt="" className="h-16 w-16 flex-shrink-0 rounded-full border-[3px] border-white object-cover" />
            <span className="text-[15px] leading-normal text-muted">
              Founded by Mercy, an educator with a background in science and research and a love of child-centred learning.
            </span>
          </div>
        </div>
        <div className="flex flex-[1_1_480px] flex-col gap-4 text-lg leading-relaxed text-muted">
          <p>
            CuriousLab began with a simple belief: every child deserves the chance to discover how much they can learn. It
            started with one-on-one lessons for a few children in the UK, Canada and Nigeria, and families kept recommending us
            to each other.
          </p>
          <p>
            Teaching those children showed us something. Learning sticks when children are encouraged to ask questions,
            explore and connect lessons to everyday life, not just repeat exercises. So when our youngest science students kept
            asking bigger questions, we built a virtual microscope, a Science Playground and a Virtual Lab to answer them.
          </p>
          <p>
            Today CuriousLab brings structured lessons and hands-on discovery together: Science, Math, English, General
            Knowledge, Coding, Mental Math and exam prep, from Grade 1 to Grade 11.
          </p>
          <p className="font-display text-2xl leading-snug font-extrabold text-text">
            We're not just helping children learn what to think. We're helping them discover how to think.
          </p>
        </div>
      </section>

      {/* 3. REACH */}
      <section className="mx-auto max-w-6xl px-6 pt-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {FACTS.map((f) => (
            <div key={f.label} className={`rounded-3xl p-6 ${f.bg} dark:bg-card-bg`}>
              <Eyebrow>{f.label}</Eyebrow>
              <strong className="mt-1 block font-display text-3xl font-extrabold md:text-[34px]">{f.value}</strong>
              <span className="text-muted">{f.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHAT WE BELIEVE */}
      <section className="bg-ink px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 font-display text-4xl font-extrabold tracking-tight md:text-5xl">What we believe</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <div key={v.title} className="rounded-3xl border border-white/15 bg-white/[0.07] p-7">
                <span className="font-display text-4xl font-extrabold text-secondary">{String(i + 1).padStart(2, '0')}</span>
                <strong className="my-1.5 block text-xl">{v.title}</strong>
                <span className="leading-relaxed text-[#DCE4EF]">{v.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW LEARNING WORKS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-7 font-display text-4xl font-extrabold tracking-tight md:text-5xl">How learning works</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="flex flex-col gap-2.5 rounded-3xl border-2 border-line bg-card-bg p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-extrabold text-ink">{i + 1}</span>
                <img src={s.img} alt="" className={`h-16 w-16 rounded-full object-cover ${s.tint}`} />
              </div>
              <strong className="text-xl">{s.title}</strong>
              <span className="leading-normal text-muted">{s.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TEAM */}
      <section id="team" className="scroll-mt-24 bg-[#F6F9FD] px-6 py-20 dark:bg-deep">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>THE PEOPLE BEHIND CURIOUSLAB</Eyebrow>
          <h2 className="mt-2 mb-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Meet the founder and team</h2>
          <p className="mb-5 max-w-3xl text-lg text-muted">{TEACHER_INTRO}</p>

          <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TEACHER_STEPS.map((s, i) => (
              <div key={s.title} className="flex flex-col gap-1.5 rounded-2xl bg-white p-4 dark:bg-card-bg">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-extrabold text-ink">{i + 1}</span>
                <strong>{s.title}</strong>
                <span className="text-sm leading-normal text-muted">{s.text}</span>
              </div>
            ))}
          </div>
          <p className="mb-9 font-display text-xl font-extrabold text-brand dark:text-primary">
            The right teacher doesn't just deliver a lesson. They help shape a child's love for learning.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {TEACHERS.map((t, i) => (
              <div key={t.name} className="flex flex-col gap-3 rounded-[28px] bg-white p-7 dark:bg-card-bg">
                <div className="flex items-center gap-4">
                  <PhotoSlot
                    image={t.photo}
                    label="Photo"
                    alt={t.name}
                    className={`h-24 w-24 flex-shrink-0 rounded-full border-4 p-0 ${i % 2 ? 'border-secondary' : 'border-primary'}`}
                  />
                  <div>
                    <strong className="block font-display text-2xl font-extrabold">{t.name}</strong>
                    <span className="font-bold text-brand dark:text-primary">{t.role}</span>
                  </div>
                </div>
                {t.bio && <p className="text-[15px] leading-relaxed text-muted">{t.bio}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6b. TEACH WITH US */}
      <section className="mx-auto max-w-6xl px-6 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-ink px-8 py-7 text-white">
          <div>
            <strong className="font-display text-2xl font-extrabold">Love teaching curious children?</strong>
            <span className="mt-1 block text-[#DCE4EF]">
              We're growing our teaching team. Tell us about yourself and we'll be in touch.
            </span>
          </div>
          <SmartLink
            to={LINKS.teachWithUs}
            className="rounded-full bg-secondary px-6 py-3.5 font-extrabold text-ink no-underline transition hover:brightness-95"
          >
            Teach with us
          </SmartLink>
        </div>
      </section>

      {/* 7. LEARNING COMPANIONS */}
      <section className="mt-10 bg-soft px-6 py-20 dark:bg-deep">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>MEET OUR LEARNING COMPANIONS</Eyebrow>
          <h2 className="mt-2 mb-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            The friends your child will learn with
          </h2>
          <p className="mb-8 max-w-3xl text-lg text-muted">
            You'll meet them in our videos, the Science Playground, the Virtual Lab and Ms. Abacus's math dashboard.
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANIONS.map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2 rounded-[28px] bg-white p-6 text-center dark:bg-card-bg">
                <img src={c.img} alt={c.name} className={`h-36 w-36 rounded-full object-cover ${c.tint}`} />
                <strong className="font-display text-2xl font-extrabold">{c.name}</strong>
                <span className="font-extrabold text-brand dark:text-primary">{c.tag}</span>
                <span className="text-[15px] leading-normal text-muted">{c.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LEARNING ENVIRONMENT */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-10">
        <div className="flex flex-wrap gap-9 rounded-[28px] border-2 border-line p-8 md:p-9">
          <div className="flex flex-[1_1_340px] flex-col gap-3">
            <Eyebrow>WHAT PARENTS CAN EXPECT</Eyebrow>
            <h2 className="font-display text-3xl leading-tight font-extrabold md:text-4xl">
              A learning environment where children can thrive
            </h2>
            <p className="leading-relaxed text-muted">
              Children learn best when they feel supported and confident enough to try new ideas. Our teachers make lessons
              engaging, clear and right for each child's level.
            </p>
            <p className="font-display text-xl font-extrabold text-brand dark:text-primary">
              Meaningful, engaging learning, one curious mind at a time.
            </p>
            <SmartLink to={LINKS.privacy} className="font-extrabold text-brand dark:text-primary">
              Read our privacy policy →
            </SmartLink>
          </div>
          <ul className="flex flex-[1_1_420px] flex-col gap-4">
            {EXPECT.map((e) => (
              <li key={e.title} className="flex gap-3">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#E8F6EE] text-[#1E8A4C]">
                  <Check size={16} strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <strong className="block">{e.title}</strong>
                  <span className="text-[15px] leading-normal text-muted">{e.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. REVIEW + CTA */}
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-10 pb-24">
        {reviews.length > 0 && (
          <>
            <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
              What families say about CuriousLab Academy
            </h2>
            <div className={`grid gap-5 ${reviews.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {reviews.map((r, i) => (
                <figure key={i} className="flex flex-col justify-between gap-4 rounded-[32px] bg-secondary p-9 text-ink">
                  <blockquote className="font-display text-2xl leading-snug font-extrabold md:text-3xl">"{r.line}"</blockquote>
                  <figcaption className="font-bold">
                    {r.who}
                    {r.subject ? ` · ${r.subject}` : ''}
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
        <div className="flex flex-col items-center gap-3.5 rounded-[32px] bg-brand p-10 text-center text-white md:p-11">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Ready to raise a curious learner?</h2>
          <p className="text-lg text-[#DCE9F8]">Explore our programmes and find the right fit for your child.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <SmartLink to={LINKS.tutoring} className="rounded-full bg-secondary px-6 py-3.5 font-extrabold text-ink no-underline">
              Book a lesson
            </SmartLink>
            <SmartLink to={LINKS.joinClub} className="rounded-full border-2 border-white px-6 py-3.5 font-extrabold text-white no-underline">
              Join the Science Club
            </SmartLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
// src/pages/ScienceHub.jsx
// The Science Club page (route: /science-hub)

import React from 'react';
import { Link } from 'react-router-dom';
import { FlaskConical, Gamepad2, ArrowRight, Check, Plus } from 'lucide-react';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import { CLUB, TEACHERS } from '../data/homeContent';
import { WORLDS, STEPS, TOPICS, CHARACTERS, FAQS } from '../data/scienceClubContent';

import heroBg from '../assets/images/science-hub-bg.webp';
import virtualLabBg from '../assets/images/virtual-lab-bg.webp';
import playgroundBg from '../assets/images/playground-bg.webp';
import experimentImg from '../assets/images/home/hero-experiment.webp';

// ---- Small pieces -----------------------------------------------------------

const Pill = ({ children }) => (
  <span className="rounded-full bg-soft px-4 py-2 font-bold text-brand dark:text-primary">{children}</span>
);

const WorldCard = ({ world, image, to, icon: Icon, accent, badgeClass }) => (
  <div className="flex flex-col overflow-hidden rounded-[28px] border-2 border-line bg-bg">
    <img src={image} alt={world.title} className="h-56 w-full object-cover" />
    <div className="flex flex-grow flex-col gap-3.5 p-8">
      <span className={`self-start rounded-full px-3 py-1.5 text-xs font-extrabold tracking-wide uppercase ${badgeClass}`}>
        {world.level} · Ages {world.ages}
      </span>
      <h3 className="font-display text-3xl font-extrabold">{world.title}</h3>
      <p className={`text-xl font-bold ${accent}`}>{world.tagline}</p>
      <p className="leading-relaxed text-muted">{world.text}</p>
      <ul className="flex flex-col gap-2 font-semibold">
        {world.points.map((p) => (
          <li key={p} className="flex items-center gap-2">
            <Check size={18} className={accent} aria-hidden="true" /> {p}
          </li>
        ))}
      </ul>
      <Link
        to={to}
        className="mt-auto flex items-center gap-2 self-start rounded-full bg-brand px-6 py-3.5 font-bold text-white transition hover:opacity-90"
      >
        <Icon size={20} aria-hidden="true" /> {world.button} <ArrowRight size={20} aria-hidden="true" />
      </Link>
    </div>
  </div>
);

// ---- Page -------------------------------------------------------------------

const ScienceHub = () => {
  return (
    <div className="min-h-screen bg-bg font-sans text-text">
      {/* 1. BANNER: picture with live text in the sky above RoboBuddy */}
      <section className="relative w-full [container-type:inline-size]">
        <img
          src={heroBg}
          alt="Maya, Isio and RoboBuddy in the CuriousLab science lab"
          className="block h-auto max-h-[450px] w-full object-cover"
        />
        <div className="absolute top-[5%] left-[31%] w-[38%] text-center">
          <h1 className="font-display text-[clamp(1.15rem,5.4cqw,3.4rem)] leading-none font-extrabold text-white drop-shadow-[0_3px_0_rgba(26,32,44,0.6)]">
            Science <span className="text-secondary">Club</span>
          </h1>
          <p className="mt-[1.2cqw] text-[clamp(0.6rem,2cqw,1.2rem)] leading-tight font-bold tracking-wide text-white drop-shadow-[0_2px_0_rgba(26,32,44,0.6)]">
            Little questions<span className="text-secondary">.</span> Big discoveries<span className="text-secondary">.</span>
          </p>
        </div>
      </section>

      {/* 2. WELCOME */}
      <section className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 pt-16 pb-6 text-center">
        <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-6xl">
          Welcome to the CuriousLab Science Club
        </h2>
        <p className="text-xl font-bold text-brand md:text-2xl dark:text-primary">Where curiosity leads to discovery.</p>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          Live science lessons, hands-on investigations and interactive activities that help children
          understand the world around them.
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <Pill>Ages 6–11</Pill>
          <Pill>Live online</Pill>
          <Pill>Saturdays · {CLUB.classTime}</Pill>
          <Pill>Nigeria &amp; UK</Pill>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <SmartLink
            to={LINKS.joinClub}
            className="rounded-full bg-brand px-7 py-4 text-lg font-bold text-white transition hover:opacity-90"
          >
            Join the founding Science Club – free in March
          </SmartLink>
          <a
            href="#how"
            className="rounded-full border-2 border-text px-7 py-4 text-lg font-bold transition hover:bg-text/5"
          >
            How a lesson works
          </a>
        </div>
      </section>

      {/* 3. DISCOVERY WORLDS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-2 text-center font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Choose your discovery world
        </h2>
        <p className="mb-10 text-center text-lg text-muted">Every member gets the online space made for their age.</p>
        <div className="grid gap-6 md:grid-cols-2">
          <WorldCard
            world={WORLDS.playground}
            image={playgroundBg}
            to="/science-playground"
            icon={Gamepad2}
            accent="text-[#2F8A4E] dark:text-[#6FD08F]"
            badgeClass="bg-secondary text-ink"
          />
          <WorldCard
            world={WORLDS.lab}
            image={virtualLabBg}
            to="/virtual-science-lab"
            icon={FlaskConical}
            accent="text-brand dark:text-primary"
            badgeClass="bg-deep text-white"
          />
        </div>
      </section>

      {/* 4. HOOK, LESSON, DO, SHOW */}
      <section id="how" className="scroll-mt-24 bg-deep px-6 py-20 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
          <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
            More than watching. <span className="text-secondary">Children discover.</span>
          </h2>
          <p className="mb-8 max-w-xl text-lg text-white/80">Every CuriousLab science lesson follows the same four steps.</p>
          <ol className="grid w-full gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="flex flex-col gap-2.5 rounded-3xl border border-white/15 bg-white/5 p-7">
                <span className="font-display text-5xl leading-none font-extrabold text-secondary">{s.n}</span>
                <strong className="text-xl tracking-wide uppercase">{s.name}</strong>
                <span className="leading-relaxed text-white/85">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. WHAT THEY'LL DISCOVER */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-2 text-center font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          A world of discoveries awaits
        </h2>
        <p className="mb-10 text-center text-lg text-muted">
          A full science curriculum, built for each age. A few of the topics:
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            ['Explorers (6–8)', TOPICS.explorers, 'bg-[#FFF9D6] dark:bg-[#3A3518]'],
            ['Discoverers (9–11)', TOPICS.discoverers, 'bg-soft'],
          ].map(([label, topics, bg]) => (
            <div key={label} className={`${bg} flex flex-col gap-3.5 rounded-3xl p-7`}>
              <strong className="text-xl">{label}</strong>
              <ul className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <li key={t} className="rounded-full bg-bg px-4 py-2.5 font-bold">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 grid overflow-hidden rounded-[28px] border-2 border-line md:grid-cols-2">
          <img src={experimentImg} alt="A boy doing a science experiment at home" className="h-64 w-full object-cover md:h-full" />
          <div className="flex flex-col justify-center gap-3.5 p-9">
            <h3 className="font-display text-3xl leading-tight font-extrabold">Science doesn't stop when class ends</h3>
            <p className="text-lg leading-relaxed text-muted">
              Children carry on at home with simple experiments using everyday things from the kitchen, so you
              don't need a kit. Every level ends with their own science fair.
            </p>
          </div>
        </div>
      </section>

      {/* 6. GUIDES */}
      <section className="bg-card-bg px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12">
          <div className="text-center">
            <h2 className="mb-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Your science guides</h2>
            <p className="text-lg text-muted">Friendly characters inside the club, and real teachers in every live class.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CHARACTERS.map((c) => (
              <div key={c.name} className="flex items-center gap-4 rounded-3xl border-2 border-line bg-bg p-6">
                <img
                  src={c.img}
                  alt={c.name}
                  className={`h-24 w-24 flex-shrink-0 rounded-full border-4 object-cover ${c.ring}`}
                />
                <div>
                  <strong className="font-display text-2xl">{c.name}</strong>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <ul className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {TEACHERS.map((t) => (
              <li key={t.name} className="flex items-center gap-4">
                {t.photo ? (
                  <img src={t.photo} alt={t.name} className="h-[72px] w-[72px] rounded-full border-4 border-primary object-cover" />
                ) : (
                  <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-4 border-primary bg-soft text-xs text-muted">
                    Photo
                  </span>
                )}
                <div>
                  <strong className="block text-lg">{t.name}</strong>
                  <span className="text-sm font-bold text-brand dark:text-primary">{t.role}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. JOIN */}
      <section id="join" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 rounded-[36px] bg-secondary p-8 text-ink md:p-14">
          <div className="flex flex-[1_1_380px] flex-col gap-4">
            <span className="self-start rounded-full bg-ink px-3 py-1.5 text-xs font-extrabold tracking-wide text-white">
              FOUNDING MEMBERS · {CLUB.launchMonth.toUpperCase()}
            </span>
            <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
              Every curious child deserves a world to explore.
            </h2>
            <p className="text-lg leading-relaxed">
              Give your child the chance to ask questions, investigate ideas and discover the science behind
              everyday life.
            </p>
          </div>
          <div className="flex flex-[1_1_320px] flex-col gap-3.5 rounded-[28px] bg-white p-8">
            <p>
              <span className="font-display text-6xl leading-none font-extrabold">₦0</span>
              <span className="text-lg"> for March</span>
            </p>
            <p className="text-lg leading-snug">
              Then {CLUB.monthlyPrice} a month, only if you choose to stay. No payment details needed to join.
            </p>
            <p className="text-sm text-ink/75">
              <strong className="text-ink">Saturdays, {CLUB.classTime}.</strong> {CLUB.clockNote}
            </p>
            <SmartLink
              to={LINKS.joinClub}
              className="rounded-full bg-brand py-4 text-center text-lg font-extrabold text-white transition hover:opacity-90"
            >
              Join free in March
            </SmartLink>
            <SmartLink to={LINKS.clubWaitlist} className="text-center text-sm text-ink underline">
              In the US or Canada? Join the waitlist
            </SmartLink>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <h2 className="mb-7 text-center font-display text-4xl font-extrabold tracking-tight">Questions parents ask</h2>
        <div className="flex flex-col gap-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl border-2 border-line px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  size={20}
                  className="flex-shrink-0 text-brand transition-transform group-open:rotate-45 dark:text-primary"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ScienceHub;

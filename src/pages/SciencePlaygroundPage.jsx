// src/pages/SciencePlaygroundPage.jsx
// Science Playground for Explorers (ages 6–8).
// The adventure grid is React; each unit's game runs in the existing
// /simulations/science-playground.html file.

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Play, X } from 'lucide-react';
import SimulationFrame from '../components/SimulationFrame';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import { CLUB } from '../data/homeContent';
import { UNITS, PLAYGROUND_GAME_SRC, canPlayUnit, LOCKS_ON } from '../data/playgroundUnits';
import { useMembership } from '../context/MembershipContext';

import bgImg from '../assets/images/playground/playground-bg.webp';
import mayaImg from '../assets/images/playground/maya-wave.webp';
import roboImg from '../assets/images/playground/robo-point.webp';
import isioImg from '../assets/images/playground/isio-cheer.webp';

const SCIENCE_CLUB_PATH = '/science-hub';

// ---- One unit card ----------------------------------------------------------

const UnitCard = ({ unit, playable, onPlay, onLocked }) => {
  const locked = unit.built && !playable;
  const comingSoon = !unit.built;

  let tag = null;
  if (unit.free && LOCKS_ON) tag = { text: 'Free preview', cls: 'bg-[#C9EEDB] text-[#1F6B3A]' };
  else if (comingSoon) tag = { text: 'Coming soon', cls: 'bg-white text-ink' };
  else if (locked) tag = { text: 'Members', cls: 'bg-white text-ink' };

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-[26px] border-[5px] bg-white text-ink ${
        playable ? 'border-secondary' : 'border-[#D5DFEC]'
      }`}
    >
      <div className="relative h-40">
        <img
          src={unit.image}
          alt=""
          loading="lazy"
          className={`h-full w-full object-cover ${playable ? '' : 'brightness-90 grayscale-[60%]'}`}
        />
        {tag && (
          <span className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase ${tag.cls}`}>
            {tag.text}
          </span>
        )}
        {locked && (
          <span className="absolute bottom-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white">
            <Lock size={18} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex flex-grow flex-col gap-1.5 p-4">
        <span className="text-xs font-extrabold tracking-widest text-brand">UNIT {unit.n}</span>
        <strong className="font-display text-xl leading-tight">{unit.title}</strong>
        <span className="text-sm text-[#4A5872]">{unit.missions} missions</span>
        <div className="mt-auto pt-2">
          {playable ? (
            <button
              onClick={() => onPlay(unit)}
              className="flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 font-extrabold text-white transition hover:opacity-90"
            >
              Play <Play size={16} fill="currentColor" aria-hidden="true" />
            </button>
          ) : comingSoon ? (
            <span className="inline-block rounded-full bg-[#EEF1F5] px-5 py-2.5 font-bold text-[#4A5872]">Coming soon</span>
          ) : (
            <button
              onClick={() => onLocked(unit)}
              className="flex items-center gap-1.5 rounded-full bg-[#EEF1F5] px-5 py-2.5 font-extrabold text-[#4A5872] transition hover:bg-[#E1E6EE]"
            >
              <Lock size={16} aria-hidden="true" /> Locked
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ---- Page -------------------------------------------------------------------

const SciencePlaygroundPage = () => {
  const { access: membership, membership: info } = useMembership();
  const joined = ['free', 'awaiting-payment', 'expired'].includes(info.kind); // in the club, not paid
  const isMember = membership === 'active';

  // Tell the game (same website, inside the frame) who is playing,
  // so its own unit list shows the same locks as this page.
  if (typeof window !== 'undefined') {
    window.__curiouslabPlayground = { member: isMember, locksOn: LOCKS_ON };
  }
  const [playing, setPlaying] = useState(null); // unit being played
  const [lockedUnit, setLockedUnit] = useState(null); // unit for the join message
  const topRef = useRef(null);

  // Close the join message with Escape
  useEffect(() => {
    if (!lockedUnit) return undefined;
    const onKey = (e) => e.key === 'Escape' && setLockedUnit(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lockedUnit]);

  const play = (unit) => {
    setPlaying(unit);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="bg-bg font-sans text-text">
      <div ref={topRef} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 md:px-6">
        <Link to={SCIENCE_CLUB_PATH} className="inline-flex items-center gap-2 font-bold text-brand hover:underline dark:text-primary">
          <ArrowLeft size={18} aria-hidden="true" /> Back to the Science Club
        </Link>

        <div className="mt-3 mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-extrabold md:text-5xl">
              <span className="text-brand dark:text-primary">Science</span> Playground
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-muted">
              For Explorers, ages 6–8. Join Maya, Isio and RoboBuddy on science adventures about the world around you.
            </p>
          </div>
          <span className="rounded-full bg-secondary px-4 py-2 font-extrabold text-ink">Explorers · Ages 6–8</span>
        </div>

        {/* PLAY ZONE */}
        <div className="relative overflow-hidden rounded-[32px] border-[6px] border-[#14213D] bg-[#6CC24A]">
          <img src={bgImg} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />

          <div className="relative flex flex-col gap-5 p-4 md:p-7">
            {playing ? (
              /* ---- Playing a unit ---- */
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-full bg-white/95 px-5 py-3 text-ink">
                  <strong className="font-display text-xl md:text-2xl">
                    Unit {playing.n}: {playing.title}
                  </strong>
                  <button
                    onClick={() => setPlaying(null)}
                    className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-bold text-white"
                  >
                    <ArrowLeft size={16} aria-hidden="true" /> All adventures
                  </button>
                </div>
                <div className="overflow-hidden rounded-3xl bg-white">
                  <SimulationFrame
                    src={`${PLAYGROUND_GAME_SRC}?unit=${playing.n}`}
                    title={`Science Playground: ${playing.title}`}
                    initialHeight={1100}
                  />
                </div>
              </>
            ) : (
              /* ---- Adventure grid ---- */
              <>
                <div className="rounded-full bg-white/90 px-6 py-2.5 font-display text-2xl font-extrabold text-ink md:text-3xl">
                  CuriousLab Play Zone
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="flex flex-[2_1_480px] items-center gap-3.5">
                    <img
                      src={mayaImg}
                      alt="Maya waving"
                      className="h-24 w-24 flex-shrink-0 rounded-full border-[5px] border-secondary bg-white object-cover object-top md:h-28 md:w-28"
                    />
                    <div className="flex-grow rounded-3xl border-4 border-secondary bg-white px-5 py-4 text-ink">
                      <span className="text-xs font-extrabold tracking-widest text-brand">MAYA</span>
                      <p className="font-display text-xl leading-snug font-bold md:text-2xl">
                        {isMember
                          ? 'Welcome back, explorer! Ready for your next mission?'
                          : 'Hi, explorer! I’m Maya. Start with Unit 1, it’s free!'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-[1_1_260px] items-center gap-3 rounded-3xl bg-[#14213D]/90 px-4 py-3.5 text-white">
                    <img
                      src={roboImg}
                      alt="RoboBuddy pointing"
                      className="h-16 w-16 flex-shrink-0 rounded-full border-[3px] border-primary bg-white object-cover object-top"
                    />
                    <div>
                      <span className="text-xs font-extrabold tracking-widest text-secondary">ROBOBUDDY’S TIP</span>
                      <p className="text-sm leading-snug md:text-base">Finish all 6 missions in a unit to win its badge!</p>
                    </div>
                  </div>
                </div>

                <h2 className="text-center font-display text-3xl font-extrabold text-white drop-shadow-[0_3px_0_rgba(20,33,61,0.5)] md:text-4xl">
                  My Science Adventures
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {UNITS.map((unit) => (
                    <UnitCard
                      key={unit.n}
                      unit={unit}
                      playable={canPlayUnit(unit, membership)}
                      onPlay={play}
                      onLocked={setLockedUnit}
                    />
                  ))}
                </div>

                <p className="rounded-full bg-white/90 px-4 py-2.5 text-center font-semibold text-ink">
                  Made for ages 6–8 by CuriousLab Academy. Best with a grown-up nearby.
                </p>
              </>
            )}
          </div>

          {/* Locked-unit message */}
          {lockedUnit && (
            <div
              className="absolute inset-0 z-10 flex items-center justify-center bg-[#14213D]/60 p-5"
              onClick={() => setLockedUnit(null)}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="locked-title"
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-w-md flex-col items-center gap-3.5 rounded-[32px] border-[5px] border-secondary bg-[#14213D] p-8 text-center text-white"
              >
                <button
                  onClick={() => setLockedUnit(null)}
                  aria-label="Close"
                  className="absolute top-3 right-3 rounded-full p-2 hover:bg-white/10"
                >
                  <X size={20} />
                </button>
                <img
                  src={isioImg}
                  alt="Isio cheering"
                  className="h-28 w-28 rounded-full border-4 border-secondary bg-white object-cover object-top"
                />
                <strong id="locked-title" className="font-display text-3xl leading-tight">
                  Your next adventure awaits!
                </strong>
                <p className="text-white/85">
                  <strong className="text-white">
                    Unit {lockedUnit.n}: {lockedUnit.title}
                  </strong>{' '}
                  is waiting for Science Club members. Join the club to unlock all 12 adventures.
                </p>
                <SmartLink
                  to={LINKS.joinClub}
                  className="rounded-full bg-secondary px-7 py-3.5 text-lg font-extrabold text-ink transition hover:opacity-90"
                >
                  Join free in March
                </SmartLink>
                <button
                  onClick={() => {
                    setLockedUnit(null);
                    play(UNITS[0]);
                  }}
                  className="font-semibold underline"
                >
                  Keep playing Unit 1
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Join banner for non-members */}
        {!isMember && LOCKS_ON && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-secondary p-7 text-ink md:p-9">
            <div className="flex-[1_1_420px]">
              <strong className="block font-display text-3xl leading-tight">{joined ? 'You’re in the club! Unlock every unit' : 'Unlock all 12 science adventures'}</strong>
              <p className="mt-2 text-lg leading-relaxed">
                72 missions, badges and live Saturday classes. ₦0 for March, then {CLUB.monthlyPrice} a month if you stay.
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <SmartLink
                to={joined ? '/account' : SCIENCE_CLUB_PATH}
                className="rounded-full bg-ink px-7 py-4 text-lg font-extrabold text-white transition hover:opacity-90"
              >
                {joined ? 'Pay to unlock everything' : 'Join the Science Club'}
              </SmartLink>
              {membership === 'visitor' ? (
                <Link to="/login?next=/science-playground" className="text-sm font-bold underline">
                  Already a member? Log in
                </Link>
              ) : joined ? null : (
                <Link to="/account" className="text-sm font-bold underline">
                  Already joined? See your membership
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default SciencePlaygroundPage;

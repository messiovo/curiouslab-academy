// src/pages/VirtualScienceLab.jsx
// Virtual Science Lab for Discoverers (ages 9–11).
// Units and locks live in src/data/labUnits.js.

import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Lock, X,
  FlaskConical, Leaf, Droplets, Filter, MoveRight, Cog, Zap, Sun, Globe, Rocket,
} from 'lucide-react';

// Icons for "Coming soon" cards (names used in labUnits.js)
const Icons = { FlaskConical, Leaf, Droplets, Filter, MoveRight, Cog, Zap, Sun, Globe, Rocket };
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import { CLUB } from '../data/homeContent';
import { LAB_UNITS, LAB_LOCKS_ON, canOpenLab } from '../data/labUnits';
import { useMembership } from '../context/MembershipContext';

import labBg from '../assets/images/virtual-lab/lab-bg.webp';
import roboImg from '../assets/images/virtual-lab/robo-assistant.webp';
import mayaImg from '../assets/images/virtual-lab/maya-lab.webp';
import isioImg from '../assets/images/virtual-lab/isio-wave.webp';

const SCIENCE_CLUB_PATH = '/science-hub';

const pill = 'rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase';

const LabCard = ({ unit, openable, isMember, onLocked }) => {
  const built = !!unit.path;
  const locked = built && !openable;
  const Icon = Icons[unit.icon] || Icons.FlaskConical;

  let tag = null;
  if (unit.free && LAB_LOCKS_ON && !isMember) tag = <span className={`${pill} bg-secondary text-ink`}>Free</span>;
  else if (!built) tag = <span className={`${pill} border border-white/40 bg-white/15 text-white`}>Soon</span>;
  else if (locked) tag = <span className={`${pill} bg-ink text-white`}>Members</span>;

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-[22px] border-2 bg-bg ${
        openable ? 'border-primary' : 'border-line'
      }`}
    >
      <div className="relative h-40">
        {built ? (
          <img
            src={unit.image}
            alt=""
            loading="lazy"
            className={`h-full w-full object-cover ${openable ? '' : 'brightness-90 grayscale-[60%]'}`}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#14213D]">
            <Icon size={54} strokeWidth={1.6} className="text-primary" aria-hidden="true" />
          </div>
        )}
        {tag && <span className="absolute top-2.5 right-2.5">{tag}</span>}
      </div>
      <div className="flex flex-grow flex-col gap-1.5 p-4">
        <span className="text-xs font-extrabold tracking-widest text-brand uppercase dark:text-primary">
          Unit {unit.n} · {built ? unit.lab : 'Coming soon'}
        </span>
        <strong className="font-display text-xl leading-tight">{unit.title}</strong>
        <span className="text-sm leading-relaxed text-muted">{unit.desc}</span>
        <div className="mt-auto pt-2">
          {openable ? (
            <Link
              to={unit.path}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 font-extrabold text-white transition hover:opacity-90"
            >
              Start investigating <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : locked ? (
            <button
              onClick={() => onLocked(unit)}
              className="inline-flex items-center gap-1.5 rounded-full bg-card-bg px-5 py-2.5 font-extrabold text-muted"
            >
              <Lock size={16} aria-hidden="true" /> Locked
            </button>
          ) : (
            <span className="inline-block rounded-full bg-card-bg px-5 py-2.5 font-bold text-muted">Coming soon</span>
          )}
        </div>
      </div>
    </div>
  );
};

const VirtualScienceLab = () => {
  const { access: membership, membership: info } = useMembership();
  const joined = ['free', 'awaiting-payment', 'expired'].includes(info.kind); // in the club, not paid
  const isMember = membership === 'active';
  const [params, setParams] = useSearchParams();
  const [lockedUnit, setLockedUnit] = useState(null);

  // Arrived from a locked lab address (see RequireLabAccess)
  useEffect(() => {
    const n = Number(params.get('locked'));
    const unit = LAB_UNITS.find((u) => u.n === n);
    if (unit) {
      setLockedUnit(unit);
      params.delete('locked');
      setParams(params, { replace: true });
    }
  }, [params, setParams]);

  return (
    <main className="bg-bg font-sans text-text">
      {/* HERO */}
      <section className="relative min-h-[340px] overflow-hidden bg-soft">
        <img src={labBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgba(20,33,61,0.92) 0%, rgba(20,33,61,0.75) 45%, rgba(20,33,61,0) 80%)' }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-3.5 px-6 py-14 text-white">
          <Link to={SCIENCE_CLUB_PATH} className="inline-flex items-center gap-2 self-start font-bold text-secondary hover:underline">
            <ArrowLeft size={18} aria-hidden="true" /> Back to the Science Club
          </Link>
          <span className="self-start rounded-full bg-secondary px-3 py-1.5 text-xs font-extrabold tracking-widest text-ink">
            DISCOVERERS · AGES 9–11
          </span>
          <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight md:text-7xl">
            Virtual Science <span className="text-secondary">Lab</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-white/85">
            Think like a scientist. Run investigations, collect data and draw your own conclusions.
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 pb-16">
        {/* Lab console */}
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-[2_1_480px] items-center gap-4 rounded-[28px] bg-[#14213D] p-5 text-white">
            <img
              src={roboImg}
              alt="RoboBuddy, lab assistant"
              className="h-24 w-24 flex-shrink-0 rounded-2xl border-[3px] border-primary bg-white object-cover"
            />
            <div>
              <span className="text-xs font-extrabold tracking-[0.15em] text-secondary">ROBOBUDDY · LAB ASSISTANT</span>
              <p className="mt-1 text-lg leading-snug font-bold md:text-xl">
                {isMember
                  ? 'Welcome back, scientist! Your next investigation is ready.'
                  : 'Welcome to the lab! Start with the Virtual Microscope. It’s free for everyone.'}
              </p>
            </div>
          </div>
          <div className="flex flex-[1_1_260px] items-center gap-3 rounded-[28px] bg-soft p-4">
            <div className="flex flex-shrink-0">
              <img src={mayaImg} alt="Maya" className="h-16 w-16 rounded-full border-[3px] border-primary bg-white object-cover object-top" />
              <img src={isioImg} alt="Isio" className="-ml-4 h-16 w-16 rounded-full border-[3px] border-secondary bg-white object-cover object-top" />
            </div>
            <div>
              <strong className="block">Your lab team</strong>
              <span className="text-sm text-muted">Maya, Isio and RoboBuddy investigate with you.</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Investigations</h2>
          <span className="font-semibold text-muted">12 units · Start with Unit 1, free for everyone</span>
        </div>

        {/* Locked message */}
        {lockedUnit && (
          <div
            role="alert"
            className="relative flex flex-wrap items-center gap-5 rounded-[28px] border-4 border-secondary bg-[#14213D] p-6 text-white"
          >
            <button
              onClick={() => setLockedUnit(null)}
              aria-label="Close"
              className="absolute top-3 right-3 rounded-full p-2 hover:bg-white/10"
            >
              <X size={20} />
            </button>
            <img src={isioImg} alt="Isio" className="h-24 w-24 rounded-full border-4 border-secondary bg-white object-cover object-top" />
            <div className="flex-[1_1_340px]">
              <strong className="font-display text-2xl">This investigation is for Science Club members</strong>
              <p className="mt-1.5 leading-relaxed text-white/85">
                <strong className="text-white">
                  Unit {lockedUnit.n}: {lockedUnit.title}
                </strong>{' '}
                unlocks when you join the club, with every lab, your Lab Notebook and live Saturday classes.
              </p>
            </div>
            <SmartLink
              to={LINKS.joinClub}
              className="rounded-full bg-secondary px-6 py-3.5 font-extrabold text-ink transition hover:opacity-90"
            >
              Join free in March
            </SmartLink>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAB_UNITS.map((unit) => (
            <LabCard
              key={unit.n}
              unit={unit}
              isMember={isMember}
              openable={canOpenLab(unit, membership)}
              onLocked={(u) => {
                setLockedUnit(u);
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
            />
          ))}
        </div>

        {!isMember && LAB_LOCKS_ON && (
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-secondary p-7 text-ink md:p-8">
            <div className="flex-[1_1_420px]">
              <strong className="block font-display text-3xl leading-tight">{joined ? 'You’re in the club! Unlock every unit' : 'Unlock the whole Virtual Science Lab'}</strong>
              <p className="mt-2 text-lg leading-relaxed">
                Every investigation, your Lab Notebook and live Saturday classes. ₦0 for March, then {CLUB.monthlyPrice} a
                month if you stay.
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
                <Link to="/login?next=/virtual-science-lab" className="text-sm font-bold underline">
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

export default VirtualScienceLab;

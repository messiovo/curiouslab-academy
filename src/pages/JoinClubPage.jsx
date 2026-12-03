// src/pages/JoinClubPage.jsx
// Science Club sign-up (route: /join-science-club).
// Nigeria and UK join; US and Canada join the waitlist.

import React, { useEffect, useState } from 'react';
import { doc, setDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { useMembership } from '../context/MembershipContext';
import AccountStep from '../components/AccountStep';
import { CLUB_FREE_UNTIL, formatDay } from '../utils/membership';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField';
import { sendEnquiry } from '../utils/sendEnquiry';
import { CLUB } from '../data/homeContent';
import { LINKS } from '../data/siteLinks';

import mayaMicroscope from '../assets/images/virtual-lab/unit-1.webp';
import isioCheer from '../assets/images/playground/isio-cheer.webp';

const AGES = [6, 7, 8, 9, 10, 11];
const OPEN_COUNTRIES = ['Nigeria', 'United Kingdom'];
const WAITLIST_COUNTRIES = ['United States', 'Canada'];

const levelFor = (age) =>
  Number(age) <= 8
    ? { name: 'Explorers (6–8)', space: 'Science Playground' }
    : { name: 'Discoverers (9–11)', space: 'Virtual Science Lab' };

const INCLUDED = [
  'Live class every Saturday',
  'Science Playground (6–8) or Virtual Lab (9–11)',
  'Science journal and challenges',
  'No payment details needed',
];

const JoinClubPage = () => {
  const [form, setForm] = useState({
    childName: '',
    age: '',
    parentName: '',
    whatsapp: '',
    email: '',
    country: 'Nigeria',
    agreeTerms: false,
    adultNearby: false,
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const { user, profile, loading } = useMembership();
  const freePeriod = Date.now() < CLUB_FREE_UNTIL.getTime(); // founding members join free until 31 March

  // Fill in what we already know from the account
  useEffect(() => {
    if (!user) return;
    setForm((f) => ({
      ...f,
      email: f.email || user.email || '',
      parentName: f.parentName || profile?.name || user.displayName || '',
      whatsapp: f.whatsapp || profile?.whatsapp || '',
    }));
  }, [user, profile]);

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const waitlist = WAITLIST_COUNTRIES.includes(form.country);
  const level = form.age ? levelFor(form.age) : null;
  const firstName = form.childName.trim().split(' ')[0] || 'your child';

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.childName.trim()) er.childName = "Enter your child's first name";
    if (!form.age) er.age = "Choose your child's age";
    if (!form.parentName.trim()) er.parentName = 'Enter your name';
    if (form.whatsapp.replace(/\D/g, '').length < 8) er.whatsapp = 'Enter your WhatsApp number, with country code';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = 'Enter a valid email address';
    if (!form.agreeTerms) er.agreeTerms = 'Please agree to continue';
    setErrors(er);
    if (Object.keys(er).length) return;

    // 1. WhatsApp opens straight away (must happen during the click)
    sendEnquiry({
      title: waitlist ? 'Science Club waitlist' : 'New Science Club member',
      fields: {
        Child: form.childName,
        Age: form.age,
        Level: level?.name,
        Country: form.country,
        Parent: form.parentName,
        WhatsApp: form.whatsapp,
        Email: form.email,
        'Adult nearby during experiments': form.adultNearby ? 'Yes' : 'Not ticked',
      },
      collection: 'clubMembers',
      data: {
        ...form,
        uid: user.uid,
        level: level?.name,
        status: waitlist ? 'waitlist' : freePeriod ? 'free-march' : 'awaiting-payment',
      },
    });

    // 2. Save the family's details and child on their account
    setDoc(
      doc(db, 'users', user.uid),
      {
        profile: {
          name: form.parentName.trim(),
          email: user.email || form.email.trim(),
          whatsapp: form.whatsapp.trim(),
          country: form.country,
        },
        children: arrayUnion({ name: form.childName.trim(), age: Number(form.age), level: level?.name || '' }),
      },
      { merge: true }
    ).catch((err) => console.error('Saving the account details failed:', err));

    setSent(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-bg font-sans text-text">
      <section className="bg-[#FFF4B8] px-6 py-12 text-ink md:py-16 dark:bg-[#3A3518] dark:text-text">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-10">
          {/* Left */}
          <div className="flex flex-[1_1_340px] flex-col gap-4">
            <span className="self-start rounded-full bg-ink px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-white">
              FOUNDING MEMBERS · {CLUB.launchMonth.toUpperCase()}
            </span>
            <div className="flex items-center gap-4">
              <img
                src={mayaMicroscope}
                alt="Maya in her lab coat looking into a microscope"
                className="h-28 w-28 flex-shrink-0 rounded-full border-[6px] border-white object-cover object-[30%_center] shadow-lg md:h-32 md:w-32"
              />
              <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
                Join the Science Club, free in March
              </h1>
            </div>
            <p className="text-lg leading-relaxed">
              Live science every Saturday, {CLUB.classTime}, plus the Science Playground or Virtual Lab. Then{' '}
              {CLUB.monthlyPrice} a month, only if you choose to stay.
            </p>
            <ul className="flex flex-col gap-2.5 rounded-3xl bg-white p-5 text-ink">
              <li className="font-extrabold">Included</li>
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check size={18} className="text-brand" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="flex-[1_1_520px] rounded-[28px] bg-bg p-6 text-text shadow-lg md:p-8">
            {loading ? (
              <p className="py-10 text-center text-muted">Loading…</p>
            ) : !user ? (
              <AccountStep />
            ) : sent ? (
              <div className="flex flex-col items-center gap-3 py-8 text-center">
                <img src={isioCheer} alt="Isio cheering" className="h-28 w-28 rounded-full border-4 border-secondary bg-white object-cover object-top" />
                <h2 className="font-display text-3xl font-extrabold">
                  {waitlist ? `${firstName} is on the waitlist!` : `Welcome to the club, ${firstName}!`}
                </h2>
                <p className="max-w-md leading-relaxed text-muted">
                  WhatsApp has opened with your details. <strong className="text-text">Press send</strong> to finish.{' '}
                  {waitlist
                    ? "We'll let you know as soon as the club opens in your country."
                    : freePeriod
                      ? `${firstName} is in ${level?.name}, with free live classes until ${formatDay(new Date(CLUB_FREE_UNTIL.getTime() - 1))}. Playground Unit 1 and the Virtual Microscope are free to explore now; the rest unlock when you become a paying member. We'll send the class link before the first Saturday in March.`
                      : `${firstName} is in ${level?.name}. To start, pay for the first month from your account page; we'll unlock the ${level?.space} as soon as your payment is confirmed.`}
                </p>
                <Link to="/account" className="mt-2 rounded-full bg-brand px-6 py-3 font-bold text-white no-underline">
                  Go to my account
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <FormField id="childName" label="Child's first name" required value={form.childName} onChange={set('childName')} error={errors.childName} />
                <FormField id="age" label="Child's age" required as="select" value={form.age} onChange={set('age')} error={errors.age}>
                  <option value="">Choose…</option>
                  {AGES.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </FormField>

                {level && (
                  <p className="rounded-2xl bg-soft px-4 py-3 font-bold sm:col-span-2">
                    {firstName === 'your child' ? 'Your child' : firstName} will join{' '}
                    <span className="text-brand dark:text-primary">{level.name}</span> and use the {level.space}.
                  </p>
                )}

                <FormField id="parentName" label="Your name" required value={form.parentName} onChange={set('parentName')} error={errors.parentName} autoComplete="name" />
                <FormField id="whatsapp" label="WhatsApp number" required type="tel" placeholder="+234…" value={form.whatsapp} onChange={set('whatsapp')} error={errors.whatsapp} autoComplete="tel" />
                <FormField id="email" label="Email" required type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
                <FormField id="country" label="Country" required as="select" value={form.country} onChange={set('country')}>
                  {OPEN_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  {WAITLIST_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c} (waitlist)
                    </option>
                  ))}
                </FormField>

                <div className="flex flex-col gap-3 rounded-2xl bg-card-bg p-4 sm:col-span-2">
                  <label className="flex items-start gap-3">
                    <input type="checkbox" checked={form.agreeTerms} onChange={set('agreeTerms')} className="mt-1 h-5 w-5 flex-shrink-0 accent-[#1E5BB0]" />
                    <span>
                      I agree to the{' '}
                      <Link to={LINKS.terms} className="font-bold text-brand underline dark:text-primary">
                        Terms
                      </Link>{' '}
                      and{' '}
                      <Link to={LINKS.privacy} className="font-bold text-brand underline dark:text-primary">
                        Privacy Policy
                      </Link>
                      , and to classes being recorded for members to catch up.
                    </span>
                  </label>
                  {errors.agreeTerms && <p className="text-sm font-semibold text-[#C0392B] dark:text-[#FF8A80]">{errors.agreeTerms}</p>}
                  <label className="flex items-start gap-3">
                    <input type="checkbox" checked={form.adultNearby} onChange={set('adultNearby')} className="mt-1 h-5 w-5 flex-shrink-0 accent-[#1E5BB0]" />
                    <span>An adult will be nearby during experiments.</span>
                  </label>
                </div>

                <p className="text-xs font-extrabold tracking-[0.12em] text-brand sm:col-span-2 sm:-order-1 dark:text-primary">
                  STEP 2 OF 2 · Signed in as {user.email}
                </p>
                <button type="submit" className="rounded-full bg-ink py-4 text-lg font-extrabold text-white transition hover:opacity-90 sm:col-span-2 dark:bg-brand">
                  {waitlist ? 'Join the waitlist' : freePeriod ? 'Join free in March' : 'Join the Science Club'}
                </button>
                <p className="text-center text-sm text-muted sm:col-span-2">
                  In the US or Canada? Choosing your country adds you to the waitlist instead.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinClubPage;

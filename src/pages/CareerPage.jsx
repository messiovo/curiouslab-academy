// src/pages/CareersPage.jsx
// Careers (route: /careers). Two roles, one form: the questions change with the role.
// Roles and form options live in src/data/careers.js.
// Applications are saved with your existing submitApplication() in src/firebase/application.js.
// Field names fullName, email, phone, linkedIn, portfolio, experience and coverLetter are
// the same as the old page, so your admin page keeps working. New fields: role, roleTitle,
// location, subjects, ages, curricula, availability, introVideo, platforms, tools.

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Upload, CheckCircle, Loader } from 'lucide-react';
import FormField from '../components/FormField';
import { submitApplication } from '../firebase/application';
import maya from '../assets/images/science-club/maya.webp';
import robo from '../assets/images/science-club/robo.webp';
import {
  HIRING_NOTE, ROLES, PERKS, HIRING_STEPS, EXPERIENCE,
  SUBJECTS, AGES, CURRICULA, PLATFORMS, TOOLS,
} from '../data/careers';

const OPEN_ROLES = ROLES.filter((r) => r.open);
const MAX_MB = 10;
const CV_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const EMPTY = {
  fullName: '', email: '', phone: '', location: '', experience: '', coverLetter: '',
  // teacher
  subjects: [], ages: [], curricula: [], availability: '', introVideo: '',
  // admin & social media
  platforms: [], tools: [], portfolio: '', linkedIn: '',
};

// A row of tick-box chips (multi-select)
const ChipGroup = ({ id, label, options, value, onChange, error }) => (
  <fieldset className="sm:col-span-2" aria-describedby={error ? `${id}-error` : undefined}>
    <legend className="mb-2 font-bold">{label} *</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const on = value.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((v) => v !== opt) : [...value, opt])}
            className={`rounded-full border-2 px-3.5 py-2 text-sm font-bold transition ${
              on ? 'border-brand bg-soft text-brand dark:border-primary dark:text-primary' : 'border-line bg-bg text-muted hover:border-brand/50'
            }`}
          >
            {on && '✓ '}
            {opt}
          </button>
        );
      })}
    </div>
    {error && (
      <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-[#C0392B] dark:text-[#FF8A80]">
        {error}
      </p>
    )}
  </fieldset>
);

const SectionLabel = ({ children }) => (
  <p className="border-t-2 border-dashed border-line pt-4 text-xs font-extrabold tracking-[0.12em] text-brand sm:col-span-2 dark:text-primary">
    {children}
  </p>
);

const CareersPage = () => {
  const [params] = useSearchParams();
  const startRole = OPEN_ROLES.find((r) => r.id === params.get('role'))?.id || OPEN_ROLES[0]?.id;

  const [role, setRole] = useState(startRole);
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const isTeacher = role === 'teacher';
  const roleInfo = ROLES.find((r) => r.id === role);

  useEffect(() => {
    if (params.get('role')) document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  }, [params]);

  const set = (field) => (e) => {
    const value = e?.target ? e.target.value : e; // inputs pass an event, chip groups pass an array
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const pickRole = (id) => {
    setRole(id);
    setErrors({});
  };

  const applyFor = (id) => {
    pickRole(id);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!CV_TYPES.includes(f.type)) {
      setFile(null);
      setErrors((er) => ({ ...er, cv: 'Please upload a PDF or Word file' }));
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setFile(null);
      setErrors((er) => ({ ...er, cv: `The file must be smaller than ${MAX_MB} MB` }));
      return;
    }
    setFile(f);
    setErrors((er) => ({ ...er, cv: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.fullName.trim()) er.fullName = 'Enter your full name';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = 'Enter a valid email address';
    if (!form.phone.trim()) er.phone = 'Enter your phone or WhatsApp number';
    if (!form.location.trim()) er.location = 'Enter your country and city';
    if (!form.experience) er.experience = 'Choose your experience';
    if (!form.coverLetter.trim()) er.coverLetter = 'Tell us a little about why you want to join';
    if (!file) er.cv = 'Upload your CV';
    if (isTeacher) {
      if (!form.subjects.length) er.subjects = 'Pick at least one subject';
      if (!form.ages.length) er.ages = 'Pick at least one age group';
      if (!form.curricula.length) er.curricula = 'Pick at least one option';
      if (!form.availability.trim()) er.availability = 'Tell us when you can teach';
    } else {
      if (!form.platforms.length) er.platforms = 'Pick at least one platform';
      if (!form.tools.length) er.tools = 'Pick at least one tool';
    }
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(Object.keys(er)[0])?.focus();
      return;
    }

    // Only send the questions for the chosen role
    const common = {
      role,
      roleTitle: roleInfo?.title || role,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      experience: form.experience,
      coverLetter: form.coverLetter.trim(),
    };
    const extra = isTeacher
      ? { subjects: form.subjects, ages: form.ages, curricula: form.curricula, availability: form.availability.trim(), introVideo: form.introVideo.trim() }
      : { platforms: form.platforms, tools: form.tools, portfolio: form.portfolio.trim(), linkedIn: form.linkedIn.trim() };

    setSending(true);
    setSubmitError('');
    try {
      await submitApplication({ ...common, ...extra }, file);
      setSent(true);
      setForm(EMPTY);
      setFile(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Application failed:', err);
      setSubmitError('Sorry, your application did not send. Please try again, or message us on WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-soft px-6 py-20 font-sans text-text dark:bg-deep">
        <div className="flex max-w-md flex-col items-center gap-3 rounded-[28px] bg-card-bg p-10 text-center">
          <CheckCircle size={56} className="text-[#1E8A4C]" aria-hidden="true" />
          <h1 className="font-display text-3xl font-extrabold">Application sent!</h1>
          <p className="leading-relaxed text-muted">
            Thank you for applying to CuriousLab. Check your email: we've sent you a confirmation, and we'll be in touch within a few days.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-2 rounded-full bg-brand px-6 py-3 font-extrabold text-white"
          >
            Back to careers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg font-sans text-text">
      {/* HERO */}
      <section className="bg-soft px-6 py-14 md:py-16 dark:bg-deep">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10">
          <div className="flex flex-[1_1_480px] flex-col gap-4">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">CAREERS</span>
            <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
              Help curious children <span className="text-brand dark:text-primary">love learning.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              We're a small, growing team teaching children in the UK, Canada and Nigeria. If you're patient, creative and
              great with children, we'd love to hear from you.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <span className="rounded-full bg-secondary px-3.5 py-2 font-extrabold text-ink">
                {OPEN_ROLES.length} open role{OPEN_ROLES.length === 1 ? '' : 's'}
              </span>
              <span className="rounded-full bg-white px-3.5 py-2 font-bold text-ink">Fully remote</span>
              {HIRING_NOTE && <span className="rounded-full bg-white px-3.5 py-2 font-bold text-ink">{HIRING_NOTE}</span>}
            </div>
          </div>
          <div className="mx-auto flex flex-[0_1_340px] justify-center gap-3">
            <img src={maya} alt="Maya" className="h-32 w-32 rounded-full border-[6px] border-white bg-[#FFF4B8] object-cover sm:h-36 sm:w-36" />
            <img src={robo} alt="RoboBuddy" className="mt-14 h-32 w-32 rounded-full border-[6px] border-white bg-[#DCE9F8] object-cover sm:h-36 sm:w-36" />
          </div>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="bg-[#F6F9FD] px-6 py-16 dark:bg-card-bg">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 font-display text-4xl font-extrabold tracking-tight">Why work with CuriousLab</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((p) => (
              <div key={p.title} className="rounded-3xl bg-white p-6 dark:bg-deep">
                <span className="text-3xl" aria-hidden="true">{p.icon}</span>
                <strong className="mt-2 mb-1 block text-lg">{p.title}</strong>
                <span className="text-[15px] leading-normal text-muted">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <span className="text-xs font-extrabold tracking-[0.12em] text-brand dark:text-primary">OPEN ROLES</span>
        <h2 className="mt-2 mb-6 font-display text-4xl font-extrabold tracking-tight">Find your place on the team</h2>
        {OPEN_ROLES.length === 0 ? (
          <p className="text-lg text-muted">We're not hiring right now. Please check back soon.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {OPEN_ROLES.map((r) => (
              <div key={r.id} className="flex flex-col gap-3 rounded-[28px] border-2 border-line bg-card-bg p-7">
                <span className={`self-start rounded-full px-3 py-1.5 text-xs font-extrabold tracking-wider text-ink ${r.tint}`}>{r.tag}</span>
                <strong className="font-display text-3xl font-extrabold">{r.title}</strong>
                <span className="font-bold text-brand dark:text-primary">{r.meta}</span>
                <p className="leading-relaxed text-muted">{r.description}</p>
                <ul className="list-disc space-y-1.5 pl-5 leading-normal text-muted">
                  {r.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <button
                  type="button"
                  onClick={() => applyFor(r.id)}
                  className="mt-auto self-start rounded-full bg-brand px-5 py-3 font-extrabold text-white transition hover:brightness-110"
                >
                  Apply for this role
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* HOW WE HIRE */}
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-[28px] bg-ink p-8 text-white">
          <strong className="font-display text-2xl font-extrabold">How we hire</strong>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {HIRING_STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] p-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-secondary font-extrabold text-ink">{i + 1}</span>
                <span className="font-bold">{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] text-[#DCE4EF]">
            Teachers give a short trial lesson. Admin and social media applicants complete a small task, like a sample post.
          </p>
        </div>
      </section>

      {/* APPLY */}
      {OPEN_ROLES.length > 0 && (
        <section id="apply" className="scroll-mt-24 bg-[#F6F9FD] px-6 pt-16 pb-24 dark:bg-deep">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-1.5 font-display text-4xl font-extrabold tracking-tight">Apply now</h2>
            <p className="mb-6 text-lg text-muted">
              It takes about 5 minutes. We reply to every applicant, and talk through pay and hours at the interview.
            </p>

            <form onSubmit={handleSubmit} noValidate className="grid gap-5 rounded-[28px] bg-card-bg p-6 sm:grid-cols-2 md:p-8">
              {/* Role */}
              <fieldset className="sm:col-span-2">
                <legend className="mb-2 font-bold">Which role? *</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {OPEN_ROLES.map((r) => (
                    <label
                      key={r.id}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border-2 p-3.5 font-bold transition ${
                        role === r.id ? 'border-brand bg-soft text-brand dark:border-primary dark:text-primary' : 'border-line text-muted'
                      }`}
                    >
                      <input type="radio" name="role" value={r.id} checked={role === r.id} onChange={() => pickRole(r.id)} className="accent-[#1E5BB0]" />
                      {r.title}
                    </label>
                  ))}
                </div>
              </fieldset>

              <FormField id="fullName" label="Full name" required value={form.fullName} onChange={set('fullName')} error={errors.fullName} autoComplete="name" />
              <FormField id="email" label="Email" required type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
              <FormField id="phone" label="Phone / WhatsApp" required type="tel" value={form.phone} onChange={set('phone')} error={errors.phone} placeholder="+234 …" autoComplete="tel" />
              <FormField id="location" label="Country and city" required value={form.location} onChange={set('location')} error={errors.location} placeholder="e.g. Lagos, Nigeria" />

              {isTeacher ? (
                <>
                  <SectionLabel>ABOUT YOUR TEACHING</SectionLabel>
                  <ChipGroup id="subjects" label="Subjects you can teach" options={SUBJECTS} value={form.subjects} onChange={set('subjects')} error={errors.subjects} />
                  <ChipGroup id="ages" label="Ages you can teach" options={AGES} value={form.ages} onChange={set('ages')} error={errors.ages} />
                  <ChipGroup id="curricula" label="Curricula you know" options={CURRICULA} value={form.curricula} onChange={set('curricula')} error={errors.curricula} />
                  <FormField id="experience" label="Years of teaching experience" required as="select" value={form.experience} onChange={set('experience')} error={errors.experience}>
                    <option value="">Select…</option>
                    {EXPERIENCE.map((x) => <option key={x}>{x}</option>)}
                  </FormField>
                  <FormField id="availability" label="When can you teach?" required value={form.availability} onChange={set('availability')} error={errors.availability} placeholder="e.g. weekday evenings, Saturdays" />
                  <FormField id="introVideo" label="Short intro video" optional type="url" value={form.introVideo} onChange={set('introVideo')} placeholder="Link to a 1–2 minute video of you teaching" className="sm:col-span-2" />
                </>
              ) : (
                <>
                  <SectionLabel>ABOUT YOUR ADMIN AND SOCIAL MEDIA WORK</SectionLabel>
                  <ChipGroup id="platforms" label="Platforms you've managed" options={PLATFORMS} value={form.platforms} onChange={set('platforms')} error={errors.platforms} />
                  <ChipGroup id="tools" label="Tools you use" options={TOOLS} value={form.tools} onChange={set('tools')} error={errors.tools} />
                  <FormField id="experience" label="Years of experience" required as="select" value={form.experience} onChange={set('experience')} error={errors.experience}>
                    <option value="">Select…</option>
                    {EXPERIENCE.map((x) => <option key={x}>{x}</option>)}
                  </FormField>
                  <FormField id="portfolio" label="Portfolio or sample posts" optional type="url" value={form.portfolio} onChange={set('portfolio')} placeholder="https://…" />
                  <FormField id="linkedIn" label="LinkedIn profile" optional type="url" value={form.linkedIn} onChange={set('linkedIn')} placeholder="https://linkedin.com/in/…" className="sm:col-span-2" />
                </>
              )}

              <SectionLabel>ABOUT YOU</SectionLabel>
              <FormField
                id="coverLetter"
                label="Why do you want to join CuriousLab?"
                required
                as="textarea"
                rows={4}
                value={form.coverLetter}
                onChange={set('coverLetter')}
                error={errors.coverLetter}
                placeholder="A few sentences…"
                className="sm:col-span-2"
              />

              {/* CV upload */}
              <div className="sm:col-span-2">
                <span className="mb-1.5 block font-bold">CV *</span>
                <label
                  htmlFor="cv"
                  className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed p-7 text-center transition hover:border-brand ${
                    errors.cv ? 'border-[#C0392B]' : 'border-[#B9CBE3] dark:border-line'
                  }`}
                >
                  <Upload className="text-brand dark:text-primary" aria-hidden="true" />
                  <strong className="text-brand dark:text-primary">{file ? file.name : 'Click to upload your CV'}</strong>
                  <span className="text-sm text-muted">PDF or Word, max {MAX_MB} MB</span>
                </label>
                <input id="cv" type="file" accept=".pdf,.doc,.docx" onChange={handleFile} className="sr-only" aria-describedby={errors.cv ? 'cv-error' : undefined} />
                {errors.cv && <p id="cv-error" className="mt-1.5 text-sm font-semibold text-[#C0392B] dark:text-[#FF8A80]">{errors.cv}</p>}
              </div>

              {submitError && (
                <p role="alert" className="rounded-xl bg-[#FDECEA] px-4 py-3 font-semibold text-[#C0392B] sm:col-span-2">{submitError}</p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="flex items-center justify-center gap-2 rounded-full bg-secondary py-4 text-lg font-extrabold text-ink transition hover:brightness-95 disabled:opacity-60 sm:col-span-2"
              >
                {sending && <Loader className="animate-spin" size={20} aria-hidden="true" />}
                {sending ? 'Sending your application…' : 'Send my application'}
              </button>
              <p className="text-center text-sm text-muted sm:col-span-2">
                We'll email you as soon as we receive your application. We use an AI tool to help review applications;
                you can always ask for a member of our team to review yours.
              </p>
            </form>
          </div>
        </section>
      )}
    </div>
  );
};

export default CareersPage;

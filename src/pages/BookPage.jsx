// src/pages/BookPage.jsx
// Book a free demo class (route: /book). Opens pre-set to a subject with ?subject=math etc.

import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import FormField from '../components/FormField';
import { sendEnquiry } from '../utils/sendEnquiry';
import subjects from '../data/subjects';
import exams from '../data/exams';
import otherClasses from '../data/otherClasses';

// Every bookable option, built from your subject, exam and other-class lists
const OPTIONS = [
  ...Object.values(subjects).map((s) => ({ id: s.id, label: s.name, group: 'Tutoring' })),
  ...exams.map((e) => ({ id: e.id, label: e.name, group: 'Exam prep' })),
  ...otherClasses.map((c) => ({ id: c.id, label: c.name, group: 'Other classes' })),
];
const GROUPS = ['Tutoring', 'Exam prep', 'Other classes'];
const COUNTRIES = ['Nigeria', 'United Kingdom', 'Canada', 'United States', 'Other'];
const GOALS = ['Keep up at school', 'Prepare for an exam', 'Build confidence', 'Not sure yet'];

const STEPS = ['Send this form (2 minutes)', 'We message you on WhatsApp to agree a time', 'Your child has a free 30-minute demo class'];

const BookPage = () => {
  const [params] = useSearchParams();
  const preset = OPTIONS.find((o) => o.id === params.get('subject'));

  const [form, setForm] = useState({
    subject: preset ? preset.id : 'math',
    parentName: '',
    childName: '',
    whatsapp: '',
    email: '',
    country: 'Nigeria',
    gradeOrAge: '',
    goal: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };
  const subjectLabel = OPTIONS.find((o) => o.id === form.subject)?.label || form.subject;

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.parentName.trim()) er.parentName = 'Enter your name';
    if (!form.childName.trim()) er.childName = "Enter your child's name";
    if (form.whatsapp.replace(/\D/g, '').length < 8) er.whatsapp = 'Enter your WhatsApp number, with country code';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = 'Enter a valid email address';
    if (!form.gradeOrAge.trim()) er.gradeOrAge = "Enter your child's grade or age";
    setErrors(er);
    if (Object.keys(er).length) return;

    sendEnquiry({
      title: 'New free demo class booking',
      fields: {
        Subject: subjectLabel,
        Parent: form.parentName,
        Child: form.childName,
        'Grade or age': form.gradeOrAge,
        Country: form.country,
        'Help with': form.goal,
        WhatsApp: form.whatsapp,
        Email: form.email,
        Notes: form.message,
      },
      collection: 'bookings',
      data: { ...form, subjectLabel },
    });
    setSent(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-bg font-sans text-text">
      <section className="bg-soft px-6 py-12 md:py-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-10">
          {/* Left */}
          <div className="flex flex-[1_1_320px] flex-col gap-4">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">
              FREE DEMO CLASS
            </span>
            <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
              Let's find the right teacher for your child
            </h1>
            <p className="text-lg leading-relaxed text-muted">
              Your child's first class is a free 30-minute demo with a real CuriousLab teacher. Tell us a little about your
              child and we'll message you on WhatsApp within 24 hours to agree a time.
            </p>
            <ol className="mt-2 flex flex-col gap-3">
              {STEPS.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-secondary font-extrabold text-ink">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Form */}
          <div className="flex-[1_1_520px] rounded-[28px] bg-bg p-6 shadow-lg md:p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <CheckCircle2 size={64} className="text-[#2F8A4E]" aria-hidden="true" />
                <h2 className="font-display text-3xl font-extrabold">Thank you!</h2>
                <p className="max-w-md leading-relaxed text-muted">
                  WhatsApp has opened with your request for <strong className="text-text">{subjectLabel}</strong>.{' '}
                  <strong className="text-text">Press send</strong> and we'll reply within 24 hours to agree a time for the free demo class.
                </p>
                <button onClick={() => setSent(false)} className="mt-2 font-bold text-brand underline dark:text-primary">
                  Book for another child
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <FormField
                  id="subject"
                  label="Subject"
                  as="select"
                  value={form.subject}
                  onChange={set('subject')}
                  className="sm:col-span-2"
                  hint={preset ? 'Already picked from the page you came from.' : undefined}
                >
                  {GROUPS.map((g) => (
                    <optgroup key={g} label={g}>
                      {OPTIONS.filter((o) => o.group === g).map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </FormField>
                <FormField id="parentName" label="Your name" required value={form.parentName} onChange={set('parentName')} error={errors.parentName} autoComplete="name" />
                <FormField id="childName" label="Child's name" required value={form.childName} onChange={set('childName')} error={errors.childName} />
                <FormField id="whatsapp" label="WhatsApp number" required type="tel" placeholder="+234…" value={form.whatsapp} onChange={set('whatsapp')} error={errors.whatsapp} autoComplete="tel" />
                <FormField id="email" label="Email" required type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
                <FormField id="country" label="Country" required as="select" value={form.country} onChange={set('country')}>
                  {COUNTRIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </FormField>
                <FormField id="gradeOrAge" label="Child's grade or age" required placeholder="e.g. Grade 5, or 10 years" value={form.gradeOrAge} onChange={set('gradeOrAge')} error={errors.gradeOrAge} />

                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 font-bold">What would you like help with?</legend>
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map((g) => {
                      const on = form.goal === g;
                      return (
                        <label
                          key={g}
                          className={`cursor-pointer rounded-full border-2 px-4 py-2 font-bold transition ${
                            on ? 'border-brand bg-brand text-white' : 'border-line hover:border-primary'
                          }`}
                        >
                          <input type="radio" name="goal" value={g} checked={on} onChange={set('goal')} className="sr-only" />
                          {g}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <FormField
                  id="message"
                  label="Anything else?"
                  optional
                  as="textarea"
                  rows={3}
                  placeholder="e.g. her school uses the Alberta curriculum, she finds fractions hard"
                  value={form.message}
                  onChange={set('message')}
                  className="sm:col-span-2"
                />

                <button type="submit" className="rounded-full bg-brand py-4 text-lg font-extrabold text-white transition hover:opacity-90 sm:col-span-2">
                  Book my free demo class
                </button>
                <p className="text-center text-sm text-muted sm:col-span-2">
                  The demo class is free. No payment needed.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookPage;

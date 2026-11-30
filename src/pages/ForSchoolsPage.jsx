// src/pages/ForSchoolsPage.jsx
// CuriousLab for Schools (route: /for-schools)
// An information page plus a partnership enquiry form.
// Enquiries are saved to Firestore in the "schoolEnquiries" collection.

import React, { useState } from 'react';
import { FlaskConical, BrainCircuit, MonitorSmartphone, Handshake, CheckCircle2, MessageCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { LINKS } from '../data/siteLinks';
import schoolsHero from '../assets/images/schools/schools-hero.webp';

const OFFERS = [
  { icon: FlaskConical, title: 'Interactive science experiments and virtual labs', text: 'Our virtual microscope, heart-rate and food-web labs, guided by your teachers.' },
  { icon: BrainCircuit, title: 'Engaging STEM enrichment programmes', text: 'Hands-on science, coding and robotics sessions for clubs and after-school.' },
  { icon: MonitorSmartphone, title: 'Digital learning resources and activities', text: 'Ready-made activities and challenges your students can use in class or at home.' },
  { icon: Handshake, title: 'School partnerships and collaborative projects', text: 'Science fairs, joint projects and programmes shaped around your school.' },
];

const STEPS = [
  { n: '1', title: 'Tell us about your school', text: 'Fill in the short form below. It takes about two minutes.' },
  { n: '2', title: 'We talk', text: 'We contact you to understand your students, timetable and devices.' },
  { n: '3', title: 'Start with a pilot', text: 'Try CuriousLab with one class or club for a term before committing.' },
];

const INTERESTS = ['Virtual labs', 'STEM enrichment', 'Digital resources', 'Partnership projects'];
const ROLES = ['Proprietor / Owner', 'Head teacher / Principal', 'Teacher', 'Other'];
const SIZES = ['Under 100', '100–300', '300–600', 'Over 600'];

const emptyForm = {
  school: '', name: '', role: '', email: '', phone: '', location: '', students: '', interests: [], message: '',
};

const inputClass =
  'w-full rounded-xl border-2 border-line bg-bg px-4 py-3 outline-none focus:border-brand dark:focus:border-primary';

const ForSchoolsPage = () => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const toggleInterest = (item) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(item) ? f.interests.filter((i) => i !== item) : [...f.interests, item],
    }));

  const validate = () => {
    const e = {};
    if (!form.school.trim()) e.school = 'Enter your school name';
    if (!form.name.trim()) e.name = 'Enter your name';
    if (!form.role) e.role = 'Choose your role';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Enter a valid email address';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      await addDoc(collection(db, 'schoolEnquiries'), { ...form, createdAt: serverTimestamp() });
      setStatus('sent');
      setForm(emptyForm);
    } catch (err) {
      console.error('School enquiry failed:', err);
      setStatus('failed');
    }
  };

  const whatsappHref = `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(
    "Hello CuriousLab, I'd like to talk about a school partnership."
  )}`;

  const FieldError = ({ field }) =>
    errors[field] ? <p className="mt-1 text-sm font-semibold text-[#C0392B] dark:text-[#FF8A80]">{errors[field]}</p> : null;

  return (
    <div className="min-h-screen bg-bg font-sans text-text">
      {/* 1. HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 md:py-20 lg:grid-cols-2">
        <img
          src={schoolsHero}
          alt="A CuriousLab teacher and students using a microscope, a tablet and RoboBuddy in a classroom"
          className="w-full rounded-[32px] object-cover shadow-lg"
        />
        <div className="flex flex-col gap-5">
          <span className="self-start rounded-full bg-soft px-4 py-2 text-xs font-extrabold tracking-widest text-brand dark:text-primary">
            CURIOUSLAB FOR SCHOOLS
          </span>
          <h1 className="font-display text-5xl leading-[1] font-extrabold tracking-tight md:text-6xl">
            Bring curiosity into your <span className="text-brand dark:text-primary">classroom.</span>
          </h1>
          <p className="text-lg leading-relaxed text-muted md:text-xl">
            Engaging STEM programmes, digital resources and school partnerships that help students explore,
            experiment and solve real-world problems.
          </p>
          <p className="rounded-2xl bg-[#FFF9D6] px-5 py-4 font-semibold text-ink dark:bg-[#3A3518] dark:text-text">
            We're now welcoming partnership enquiries from schools in Nigeria.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#enquiry" className="rounded-full bg-brand px-7 py-4 text-lg font-bold text-white transition hover:opacity-90">
              Register your interest →
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border-2 border-text px-7 py-4 text-lg font-bold transition hover:bg-text/5"
            >
              <MessageCircle size={20} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE OFFER */}
      <section className="bg-soft px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            What CuriousLab can offer schools
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {OFFERS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-5 rounded-3xl bg-bg p-7">
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
                  <Icon size={28} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="mb-1.5 text-xl font-bold">{title}</h3>
                  <p className="leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-center font-display text-4xl font-extrabold tracking-tight md:text-5xl">How it works</h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="flex flex-col gap-2.5 rounded-3xl border-2 border-line p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary font-display text-2xl font-extrabold text-ink">
                {s.n}
              </span>
              <strong className="text-xl">{s.title}</strong>
              <span className="leading-relaxed text-muted">{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. ENQUIRY FORM */}
      <section id="enquiry" className="scroll-mt-24 px-6 pb-24">
        <div className="mx-auto max-w-3xl rounded-[32px] border-2 border-line bg-card-bg p-7 md:p-12">
          <h2 className="mb-2 font-display text-3xl font-extrabold md:text-4xl">Interested in partnering with us?</h2>
          <p className="mb-8 text-lg text-muted">Tell us about your school and we'll get back to you.</p>

          {status === 'sent' ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-bg p-10 text-center">
              <CheckCircle2 size={48} className="text-[#2F8A4E]" aria-hidden="true" />
              <strong className="font-display text-2xl">Thank you!</strong>
              <p className="max-w-md text-muted">
                We've received your enquiry and will contact you soon. You can also reach us on WhatsApp.
              </p>
              <button onClick={() => setStatus('idle')} className="font-bold text-brand underline dark:text-primary">
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label htmlFor="school" className="mb-1.5 block font-bold">School name *</label>
                <input id="school" value={form.school} onChange={update('school')} className={inputClass} />
                <FieldError field="school" />
              </div>
              <div>
                <label htmlFor="name" className="mb-1.5 block font-bold">Your name *</label>
                <input id="name" value={form.name} onChange={update('name')} className={inputClass} autoComplete="name" />
                <FieldError field="name" />
              </div>
              <div>
                <label htmlFor="role" className="mb-1.5 block font-bold">Your role *</label>
                <select id="role" value={form.role} onChange={update('role')} className={inputClass}>
                  <option value="">Choose…</option>
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
                <FieldError field="role" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block font-bold">Email *</label>
                <input id="email" type="email" value={form.email} onChange={update('email')} className={inputClass} autoComplete="email" />
                <FieldError field="email" />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block font-bold">Phone or WhatsApp</label>
                <input id="phone" type="tel" value={form.phone} onChange={update('phone')} className={inputClass} autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="location" className="mb-1.5 block font-bold">City and state</label>
                <input id="location" value={form.location} onChange={update('location')} className={inputClass} placeholder="Lagos, Lagos State" />
              </div>
              <div>
                <label htmlFor="students" className="mb-1.5 block font-bold">Number of students</label>
                <select id="students" value={form.students} onChange={update('students')} className={inputClass}>
                  <option value="">Choose…</option>
                  {SIZES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <fieldset className="md:col-span-2">
                <legend className="mb-2 font-bold">What are you interested in?</legend>
                <div className="flex flex-wrap gap-2.5">
                  {INTERESTS.map((item) => {
                    const on = form.interests.includes(item);
                    return (
                      <label
                        key={item}
                        className={`cursor-pointer rounded-full border-2 px-4 py-2 font-semibold transition ${
                          on ? 'border-brand bg-brand text-white' : 'border-line bg-bg'
                        }`}
                      >
                        <input type="checkbox" checked={on} onChange={() => toggleInterest(item)} className="sr-only" />
                        {item}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <div className="md:col-span-2">
                <label htmlFor="message" className="mb-1.5 block font-bold">Anything else we should know?</label>
                <textarea id="message" rows={4} value={form.message} onChange={update('message')} className={inputClass} />
              </div>

              {status === 'failed' && (
                <p className="rounded-xl bg-[#FDECEA] px-4 py-3 font-semibold text-[#C0392B] md:col-span-2">
                  Your enquiry couldn't be sent. Please try again, or message us on{' '}
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp</a>.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-full bg-brand py-4 text-lg font-bold text-white transition hover:opacity-90 disabled:opacity-60 md:col-span-2"
              >
                {status === 'sending' ? 'Sending…' : 'Register your interest →'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default ForSchoolsPage;

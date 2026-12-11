// src/pages/ContactPage.jsx
// General questions (route: /contact). Bookings and club sign-ups have their own pages.

import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import FormField from '../components/FormField';
import { sendEnquiry } from '../utils/sendEnquiry';
import { LINKS } from '../data/siteLinks';
import { BOOKING } from '../data/subjects';
import contactImg from '../assets/images/contact/contact.webp';

const TOPICS = ['General question', 'Fees and payments', 'Technical help', 'Partnerships and schools', "I'd like to teach", 'Something else'];
// /contact?topic=teach opens the form with "I'd like to teach" picked.
const TOPIC_FROM_LINK = { teach: "I'd like to teach", schools: 'Partnerships and schools', fees: 'Fees and payments' };

const ContactPage = () => {
  const [params] = useSearchParams();
  const startTopic = TOPIC_FROM_LINK[params.get('topic')] || TOPICS[0];
  const [form, setForm] = useState({ name: '', email: '', topic: startTopic, message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = 'Enter a valid email address';
    if (!form.message.trim()) er.message = 'Write your message';
    setErrors(er);
    if (Object.keys(er).length) return;

    sendEnquiry({
      title: `Message: ${form.topic}`,
      fields: { Name: form.name, Email: form.email, Message: form.message },
      collection: 'messages',
      data: form,
    });
    setSent(true);
  };

  const waHref = `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent('Hello CuriousLab!')}`;

  return (
    <div className="bg-bg font-sans text-text">
      {/* HERO */}
      <section className="bg-soft px-6 py-12 md:py-14">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10">
          <div className="flex flex-[1_1_420px] flex-col gap-3">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">
              CONTACT US
            </span>
            <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">We're here to help</h1>
            <p className="text-lg leading-relaxed text-muted">
              The quickest way to reach us is WhatsApp. We usually reply the same day.
            </p>
          </div>
          <img
            src={contactImg}
            alt="Maya in an online lesson at her laptop"
            className="w-full max-w-lg flex-[1_1_360px] rounded-[28px] object-cover shadow-lg"
          />
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-wrap gap-7 px-6 py-12 pb-20">
        {/* Details */}
        <div className="flex flex-[1_1_320px] flex-col gap-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-5 text-white transition hover:opacity-90"
          >
            <MessageCircle size={32} aria-hidden="true" />
            <span>
              <strong className="block text-xl">Chat on WhatsApp</strong>
              +234 815 301 0297
            </span>
          </a>
          <div className="flex flex-col gap-4 rounded-3xl border-2 border-line p-5">
            <div className="flex gap-3">
              <Mail size={20} className="mt-1 flex-shrink-0 text-brand dark:text-primary" aria-hidden="true" />
              <div>
                <strong className="block">Email</strong>
                <a href="mailto:mercy@curiouslabacademy.com" className="text-brand underline dark:text-primary">
                  mercy@curiouslabacademy.com
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin size={20} className="mt-1 flex-shrink-0 text-brand dark:text-primary" aria-hidden="true" />
              <div>
                <strong className="block">Based in</strong>
                Ibeju-Lekki, Lagos, Nigeria. Teaching families online worldwide.
              </div>
            </div>
            <div className="flex gap-3">
              <Clock size={20} className="mt-1 flex-shrink-0 text-brand dark:text-primary" aria-hidden="true" />
              <div>
                <strong className="block">Office hours (WAT)</strong>
                Mon–Fri 09:00–18:00 · Sat 10:00–16:00
              </div>
            </div>
          </div>
          <Link
            to={LINKS.faq}
            className="flex items-center justify-between gap-3 rounded-3xl border-2 border-line p-5 font-bold text-text no-underline hover:border-brand"
          >
            <span>
              <strong className="block text-lg">Quick answers</strong>
              <span className="font-medium text-muted">Fees, rescheduling, Google Classroom and more</span>
            </span>
            <span className="text-brand dark:text-primary" aria-hidden="true">→</span>
          </Link>
          <div className="flex flex-col gap-3 rounded-3xl bg-secondary p-5 text-ink">
            <strong className="text-lg">Looking to start lessons?</strong>
            <div className="flex flex-wrap gap-2">
              <Link to={LINKS.tutoring} className="rounded-full bg-brand px-4 py-2.5 font-extrabold text-white">
                {BOOKING.label}
              </Link>
              <Link to={LINKS.joinClub} className="rounded-full bg-ink px-4 py-2.5 font-extrabold text-white">
                Join the Science Club
              </Link>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="flex-[1_1_520px] rounded-[28px] border-2 border-line p-6 md:p-8">
          {sent ? (
            <div className="py-12 text-center">
              <h2 className="font-display text-3xl font-extrabold">Message ready</h2>
              <p className="mx-auto mt-2 max-w-md text-muted">
                WhatsApp has opened with your message. <strong className="text-text">Press send</strong> and we'll get
                back to you, usually the same day.
              </p>
              <button onClick={() => setSent(false)} className="mt-4 font-bold text-brand underline dark:text-primary">
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h2 className="mb-5 font-display text-3xl font-extrabold">Send us a message</h2>
              <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
                <FormField id="name" label="Your name" required value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
                <FormField id="email" label="Email" required type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
                <FormField id="topic" label="What's it about?" as="select" value={form.topic} onChange={set('topic')} className="sm:col-span-2">
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </FormField>
                <FormField id="message" label="Message" required as="textarea" rows={5} value={form.message} onChange={set('message')} error={errors.message} className="sm:col-span-2" />
                <button type="submit" className="rounded-full bg-brand py-3.5 text-lg font-extrabold text-white transition hover:opacity-90 sm:col-span-2">
                  Send message
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ContactPage;

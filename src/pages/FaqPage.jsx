// src/pages/FaqPage.jsx
// All frequently asked questions (route: /faq). Questions live in src/data/faqs.js.

import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import FaqList from '../components/FaqList';
import { FAQ_GROUPS } from '../data/faqs';
import { LINKS } from '../data/siteLinks';

const FaqPage = () => {
  const { hash } = useLocation();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
  }, [hash]);

  // Live search across questions and answers
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_GROUPS;
    return FAQ_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((i) => `${i.q} ${i.a}`.toLowerCase().includes(q)),
    })).filter((g) => g.items.length);
  }, [query]);

  const waHref = `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent('Hello CuriousLab! I have a question.')}`;

  return (
    <div className="bg-[#F6F9FD] font-sans text-text dark:bg-bg">
      {/* HERO */}
      <section className="bg-soft px-6 pt-14 pb-12 dark:bg-deep">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">HELP CENTRE</span>
          <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
            Questions parents <span className="text-brand dark:text-primary">ask us</span>
          </h1>
          <p className="text-lg text-muted">
            Lessons, fees, the Science Club and more. Can't find your answer? Message us on WhatsApp.
          </p>
          <label className="relative w-full max-w-xl">
            <span className="sr-only">Search questions</span>
            <Search size={20} className="absolute top-1/2 left-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search questions, e.g. "reschedule"'
              className="w-full rounded-full border-2 border-line bg-white py-3.5 pr-5 pl-12 text-ink outline-none focus:border-brand"
            />
          </label>
          {!query && (
            <nav aria-label="Question groups" className="flex flex-wrap justify-center gap-2">
              {FAQ_GROUPS.map((g) => (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  className="rounded-full border-2 border-line bg-white px-3.5 py-2 font-bold text-ink no-underline hover:border-brand"
                >
                  <span aria-hidden="true">{g.icon}</span> {g.title}
                </a>
              ))}
            </nav>
          )}
        </div>
      </section>

      {/* GROUPS */}
      <section className="mx-auto flex max-w-3xl flex-col gap-5 px-6 py-10">
        {groups.length === 0 && (
          <p className="rounded-3xl bg-card-bg p-8 text-center text-lg text-muted">
            No questions match "{query}". Try another word, or ask us on WhatsApp.
          </p>
        )}
        {groups.map((g) => (
          <div key={g.id} id={g.id} className="scroll-mt-24 rounded-[28px] bg-card-bg px-6 pt-6 pb-2 md:px-8">
            <h2 className="font-display text-3xl font-extrabold">
              <span aria-hidden="true">{g.icon}</span> {g.title}
            </h2>
            {/* key includes the query so open answers reset when searching */}
            <FaqList key={`${g.id}-${query}`} items={g.items} idPrefix={g.id} defaultOpen={query ? 0 : null} />
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="flex flex-col items-center gap-3 rounded-[32px] bg-brand p-10 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Still have a question?</h2>
          <p className="text-[#DCE9F8]">We usually reply the same day.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="rounded-full bg-secondary px-6 py-3.5 font-extrabold text-ink no-underline">
              Chat on WhatsApp
            </a>
            <Link to={LINKS.contact} className="rounded-full border-2 border-white px-6 py-3.5 font-extrabold text-white no-underline">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaqPage;

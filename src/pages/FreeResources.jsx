// src/pages/FreeResources.jsx
// Free printable worksheets + online abacus practice (route: /free-resources).
// Worksheets live in src/data/resources.js: add new ones there.

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Search, X, Play, Printer, CheckCircle2, ArrowRight, FileText, MessageCircle } from 'lucide-react';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import resources, { RESOURCE_CATEGORIES, ABACUS_LEVELS } from '../data/resources';
import { thumbnailFor } from '../data/youtubeVideos';
import msAbacusImg from '../assets/images/characters/ms-abacus.webp';

const TINTS = { math: 'bg-[#FFF4B8]', abacus: 'bg-[#FFD3DF]', science: 'bg-[#C9EEDB]' };
const categoryLabel = (id) => RESOURCE_CATEGORIES.find((c) => c.id === id)?.label || '';
const normalise = (t = '') => t.toLowerCase().replace(/[^a-z0-9+\s]/g, ' ');

const STEPS = [
  { icon: Play, text: '1. Watch the cartoon', bg: 'bg-[#DCE9F8]', color: 'text-[#E0332E]' },
  { icon: Printer, text: '2. Print the worksheet', bg: 'bg-[#FFF4B8]', color: 'text-ink' },
  { icon: CheckCircle2, text: '3. Practise and check', bg: 'bg-[#C9EEDB]', color: 'text-ink' },
];

const ResourceCard = ({ r }) => (
  <div className="flex flex-col overflow-hidden rounded-3xl border-2 border-line bg-bg">
    <div className="flex h-44">
      {/* Worksheet "page" */}
      <div className={`flex flex-1 items-center justify-center p-4 ${TINTS[r.category] || 'bg-soft'}`}>
        <div className="flex h-32 w-24 -rotate-3 flex-col items-center justify-center gap-1.5 rounded-md bg-white p-2 text-center text-ink shadow-md">
          <FileText size={30} className="text-brand" aria-hidden="true" />
          <span className="text-[10px] font-extrabold tracking-wide text-brand">CURIOUSLAB</span>
          <span className="text-[11px] leading-tight font-bold">{r.subtitle}</span>
        </div>
      </div>
      {/* Matching video */}
      {r.videoUrl && (
        <Link to={LINKS.youtube} className="group relative flex-1 overflow-hidden bg-[#14213D]">
          <img src={thumbnailFor(r.videoUrl)} alt="" loading="lazy" className="h-full w-full object-cover opacity-80" />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-black/35 p-2 text-center text-xs text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E0332E] transition group-hover:scale-110">
              <Play size={18} fill="currentColor" aria-hidden="true" />
            </span>
            <span>
              Goes with
              <br />
              <strong>{r.videoLabel}</strong>
            </span>
          </span>
        </Link>
      )}
    </div>
    <div className="flex flex-grow flex-col gap-2 p-5">
      <span className="self-start rounded-full bg-soft px-2.5 py-1 text-xs font-extrabold text-brand dark:text-primary">
        {categoryLabel(r.category)}
      </span>
      <strong className="font-display text-xl leading-tight">{r.title}</strong>
      <span className="text-sm leading-relaxed text-muted">{r.description}</span>
      <span className="text-xs font-semibold text-muted">Ages {r.ages} · Printable PDF</span>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
        <a
          href={r.downloadLink}
          download
          className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-extrabold text-white transition hover:opacity-90"
        >
          <Download size={18} aria-hidden="true" /> Download PDF
        </a>
        {r.videoUrl && (
          <Link to={LINKS.youtube} className="font-bold text-brand hover:underline dark:text-primary">
            Watch the video
          </Link>
        )}
        {r.practiseOnline && (
          <a href="#abacus-online" className="font-bold text-brand hover:underline dark:text-primary">
            Practise online →
          </a>
        )}
      </div>
    </div>
  </div>
);

const FreeResourcesPage = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const counts = useMemo(
    () => Object.fromEntries(RESOURCE_CATEGORIES.map((c) => [c.id, resources.filter((r) => r.category === c.id).length])),
    []
  );

  const results = useMemo(() => {
    const words = normalise(query).split(/\s+/).filter(Boolean);
    return resources.filter((r) => {
      if (category !== 'all' && r.category !== category) return false;
      const hay = normalise([r.title, r.subtitle, r.description, r.keywords, categoryLabel(r.category)].join(' '));
      return words.every((w) => hay.includes(w));
    });
  }, [query, category]);

  const tabClass = (on) =>
    `rounded-full border-2 px-4 py-2.5 font-bold transition ${on ? 'border-text bg-text text-bg' : 'border-line bg-bg hover:border-text'}`;

  const whatsappHref = `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(
    "Hello CuriousLab, please send me new free worksheets when they're ready."
  )}`;

  return (
    <div className="bg-bg font-sans text-text">
      {/* HERO */}
      <section className="bg-[#FFF4B8] px-6 py-14 text-ink dark:bg-[#3A3518] dark:text-text">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10">
          <div className="flex flex-[1_1_460px] flex-col gap-4">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">
              FREE · NO SIGN-UP
            </span>
            <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
              Watch. Practise. <span className="text-brand dark:text-primary">Print.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed opacity-85">
              Free printable worksheets that go with our CuriousLab TV math cartoons, plus abacus practice from our summer
              class. For ages 5–8.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#list" className="rounded-full bg-brand px-6 py-3.5 font-extrabold text-white transition hover:opacity-90">
                See the worksheets ↓
              </a>
              <Link
                to={LINKS.youtube}
                className="rounded-full border-2 border-ink bg-white px-6 py-3.5 font-extrabold text-ink transition hover:bg-white/80"
              >
                Watch the videos
              </Link>
            </div>
          </div>
          <div className="flex flex-[1_1_360px] items-end justify-center">
            <img
              src={msAbacusImg}
              alt="Ms. Abacus"
              className="relative z-10 h-48 w-48 rounded-full border-[6px] border-white bg-[#DCE9F8] object-cover md:h-52 md:w-52"
            />
            <ul className="-ml-5 flex flex-col gap-2.5">
              {STEPS.map(({ icon: Icon, text, bg, color }, i) => (
                <li
                  key={text}
                  className={`flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 font-bold text-ink shadow-md ${i === 1 ? 'ml-6' : ''}`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg}`}>
                    <Icon size={20} className={color} aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <main id="list" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-6 px-6 pt-10 pb-20">
        {/* Search + filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search size={20} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <label htmlFor="resource-search" className="sr-only">
              Search worksheets
            </label>
            <input
              id="resource-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search worksheets, e.g. number bonds"
              className="w-full rounded-full border-2 border-line bg-bg py-3.5 pr-11 pl-12 outline-none focus:border-brand dark:focus:border-primary [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-2 hover:bg-soft"
              >
                <X size={18} />
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button onClick={() => setCategory('all')} aria-pressed={category === 'all'} className={tabClass(category === 'all')}>
              All
            </button>
            {RESOURCE_CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => setCategory(c.id)} aria-pressed={category === c.id} className={tabClass(category === c.id)}>
                {c.label}
                {counts[c.id] === 0 && ' · Soon'}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? 'worksheet' : 'worksheets'}
          {query && ` for "${query}"`}
        </p>

        {category !== 'all' && counts[category] === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-line px-6 py-12 text-center">
            <strong className="block font-display text-2xl">{categoryLabel(category)} worksheets are coming soon</strong>
            <span className="text-muted">Message us on WhatsApp and we'll send them when they're ready.</span>
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-line px-6 py-12 text-center">
            <strong className="block font-display text-2xl">No worksheets match "{query}"</strong>
            <span className="text-muted">Try another word, or </span>
            <button onClick={() => setQuery('')} className="font-bold text-brand underline dark:text-primary">
              clear the search
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {results.map((r) => (
              <ResourceCard key={r.id} r={r} />
            ))}
          </div>
        )}

        {/* PRACTISE ONLINE: Abacus Learning Dashboard */}
        <section id="abacus-online" className="mt-4 flex scroll-mt-24 flex-col gap-5 rounded-[32px] bg-soft p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-5">
            <img src={msAbacusImg} alt="Ms. Abacus" className="h-24 w-24 rounded-full border-4 border-brand bg-white object-cover" />
            <div className="flex-[1_1_380px]">
              <span className="text-xs font-extrabold tracking-[0.15em] text-brand dark:text-primary">PRACTISE ONLINE</span>
              <strong className="block font-display text-3xl leading-tight">Try it on our interactive abacus</strong>
              <p className="mt-1.5 leading-relaxed text-muted">
                Move the beads yourself on the Abacus Learning Dashboard, with Ms. Abacus and RoboBuddy guiding you, one bead
                at a time.
              </p>
            </div>
            <SmartLink
              to={LINKS.msAbacus}
              className="rounded-full bg-ink px-6 py-3.5 font-extrabold text-white transition hover:opacity-90 dark:bg-primary"
            >
              Open the dashboard →
            </SmartLink>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {ABACUS_LEVELS.map((lvl) => (
              <div
                key={lvl.title}
                className={`flex flex-col gap-2 rounded-3xl border-2 bg-bg p-5 ${lvl.path ? 'border-primary' : 'border-dashed border-line'}`}
              >
                <span className="self-start rounded-full bg-soft px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-brand uppercase dark:text-primary">
                  {lvl.label}
                </span>
                <strong className="text-xl">{lvl.title}</strong>
                <span className="text-sm leading-relaxed text-muted">{lvl.text}</span>
                {lvl.path ? (
                  <Link
                    to={lvl.path}
                    className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full bg-brand px-5 py-2.5 font-extrabold text-white transition hover:opacity-90"
                  >
                    Start practising <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="mt-auto self-start rounded-full bg-card-bg px-5 py-2.5 font-bold text-muted">Coming soon</span>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted">
            Want a teacher too?{' '}
            <SmartLink to={LINKS.msAbacus} className="font-bold text-brand dark:text-primary">
              Abacus classes with Ms. Abacus
            </SmartLink>{' '}
            · Ages 5+ · ₦20,000 a month
          </p>
        </section>

        {/* WhatsApp + next step */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-2.5 rounded-3xl border-2 border-line p-6">
            <strong className="font-display text-2xl">Want new worksheets?</strong>
            <span className="leading-relaxed text-muted">Message us on WhatsApp and we'll send new worksheets when they're ready.</span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#25D366] px-5 py-3 font-extrabold text-white transition hover:opacity-90"
            >
              <MessageCircle size={18} aria-hidden="true" /> Message us on WhatsApp
            </a>
          </div>
          <div className="flex flex-col gap-2.5 rounded-3xl bg-secondary p-6 text-ink">
            <strong className="font-display text-2xl">Ready for live lessons?</strong>
            <span className="leading-relaxed">
              Join the Science Club free in March, or book one-on-one Math lessons built around your child's curriculum.
            </span>
            <div className="flex flex-wrap gap-2.5">
              <SmartLink to={LINKS.joinClub} className="rounded-full bg-ink px-5 py-3 font-extrabold text-white transition hover:opacity-90">
                Join free in March
              </SmartLink>
              <SmartLink to={LINKS.mathTutoring} className="rounded-full bg-white px-5 py-3 font-extrabold text-ink transition hover:opacity-90">
                Book one-on-one Math
              </SmartLink>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FreeResourcesPage;

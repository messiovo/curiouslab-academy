// src/pages/VideosPage.jsx
// CuriousLab YouTube Learning Hub (route: /videos)
// Videos come from src/data/youtubeVideos.js: add new videos there.

import React, { useMemo, useRef, useState } from 'react';
import { Search, X, Play, Youtube, ArrowRight } from 'lucide-react';
import SmartLink from '../components/SmartLink';
import { LINKS } from '../data/siteLinks';
import {
  VIDEOS,
  CATEGORIES,
  CHANNEL_URL,
  FEATURED_URL,
  thumbnailFor,
  embedFor,
  watchUrlFor,
} from '../data/youtubeVideos';
import { CHARACTERS } from '../data/scienceClubContent';
import msAbacusImg from '../assets/images/characters/ms-abacus.webp';

const ALL_CHARACTERS = [
  {
    name: 'Ms. Abacus',
    img: msAbacusImg,
    ring: 'border-brand',
    badge: 'Your math teacher',
    text: 'A warm, patient teacher who makes place value, counting and calculation easy to follow, one bead at a time.',
  },
  ...CHARACTERS,
];

const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label || '';

// Lower-case and drop punctuation so "Tens & Ones" matches "tens ones"
const normalise = (text = '') => text.toLowerCase().replace(/[^a-z0-9+\s]/g, ' ');

const VideosPage = () => {
  const featuredStart = VIDEOS.find((v) => v.url === FEATURED_URL) || VIDEOS[0];
  const [playing, setPlaying] = useState(featuredStart);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const playerRef = useRef(null);

  // Filter on every keystroke: every word typed must appear somewhere
  const results = useMemo(() => {
    const words = normalise(query).split(/\s+/).filter(Boolean);
    return VIDEOS.filter((v) => {
      if (category !== 'all' && v.category !== category) return false;
      if (words.length === 0) return true;
      const haystack = normalise(
        [v.title, v.episode, v.description, v.keywords, categoryLabel(v.category)].join(' ')
      );
      return words.every((w) => haystack.includes(w));
    });
  }, [query, category]);

  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c.id, VIDEOS.filter((v) => v.category === c.id).length])),
    []
  );

  const playVideo = (video) => {
    setPlaying(video);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tabClass = (on) =>
    `rounded-full border-2 px-5 py-3 font-bold transition ${
      on ? 'border-text bg-text text-bg' : 'border-line bg-bg hover:border-text'
    }`;

  const emptyCategory = category !== 'all' && counts[category] === 0;

  return (
    <div className="min-h-screen bg-bg font-sans text-text">
      {/* 1. HERO */}
      <section className="bg-soft px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <span className="self-start rounded-full bg-bg px-4 py-2 text-xs font-extrabold tracking-widest text-brand dark:text-primary">
              CURIOUSLAB ON YOUTUBE · FREE
            </span>
            <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight md:text-7xl">
              Watch. Learn. <span className="text-brand dark:text-primary">Discover!</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              Fun cartoons and short lessons with Ms. Abacus, Maya, Isio and RoboBuddy, to help curious children
              learn something new every day.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#library"
                className="rounded-full bg-brand px-7 py-4 text-lg font-bold text-white transition hover:opacity-90"
              >
                Explore our videos ↓
              </a>
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border-2 border-text bg-bg px-7 py-4 text-lg font-bold transition hover:bg-text/5"
              >
                <Youtube size={22} className="text-[#E0332E]" aria-hidden="true" /> Subscribe
              </a>
            </div>
          </div>

          {/* CuriousLab TV */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-lg rounded-[36px] bg-[#14213D] p-4">
              <div className="flex aspect-[16/10] items-end justify-center gap-[3%] overflow-hidden rounded-[22px] bg-primary px-[4%]">
                {ALL_CHARACTERS.map((c) => (
                  <img
                    key={c.name}
                    src={c.img}
                    alt={c.name}
                    className="w-[22%] rounded-t-full border-4 border-b-0 border-secondary"
                  />
                ))}
              </div>
              <div className="flex items-center justify-between px-2 pt-3">
                <span className="font-display text-xl font-extrabold text-secondary">CuriousLab TV</span>
                <span className="flex gap-2" aria-hidden="true">
                  <span className="h-3.5 w-3.5 rounded-full bg-secondary" />
                  <span className="h-3.5 w-3.5 rounded-full bg-primary" />
                </span>
              </div>
            </div>
            <div className="h-4 w-36 rounded-b-2xl bg-[#14213D]" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 2. PLAYER (featured, or whichever video was clicked) */}
      {playing && (
        <section ref={playerRef} className="mx-auto max-w-6xl scroll-mt-28 px-6 pt-20 pb-10">
          <span className="mb-4 inline-block rounded-full bg-secondary px-3 py-1.5 text-xs font-extrabold tracking-widest text-ink">
            {playing === featuredStart ? 'FEATURED VIDEO' : 'NOW PLAYING'}
          </span>
          <div className="grid items-center gap-9 lg:grid-cols-[1.6fr_1fr]">
            <div className="aspect-video overflow-hidden rounded-3xl bg-[#0F1A30]">
              <iframe
                key={playing.url}
                src={embedFor(playing.url)}
                title={playing.title}
                className="h-full w-full"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="flex flex-col gap-3.5">
              <span className="self-start rounded-full bg-soft px-3 py-1 text-sm font-bold text-brand dark:text-primary">
                {categoryLabel(playing.category)}
                {playing.episode && ` · ${playing.episode}`} · {playing.duration}
              </span>
              <h2 className="font-display text-3xl leading-tight font-extrabold md:text-4xl">{playing.title}</h2>
              <p className="text-lg leading-relaxed text-muted">{playing.description}</p>
              {playing.category === 'math' && (
                <div className="flex flex-col gap-1.5 rounded-2xl bg-[#FFF9D6] p-5 text-ink dark:bg-[#3A3518] dark:text-text">
                  <strong>After watching: try the challenge</strong>
                  <span className="text-sm">Free math questions that go with our videos.</span>
                  <SmartLink to={LINKS.mathChallenges} className="font-bold text-brand dark:text-primary">
                    Start the Math Challenge →
                  </SmartLink>
                </div>
              )}
              <a
                href={watchUrlFor(playing.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-brand dark:text-primary"
              >
                Watch on YouTube ↗
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 3. LIBRARY: search + filters + grid */}
      <section id="library" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-10 pb-20">
        <h2 className="mb-6 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Explore our video library
        </h2>

        {/* Search */}
        <div className="relative mb-5 max-w-xl">
          <Search size={20} className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <label htmlFor="video-search" className="sr-only">
            Search videos
          </label>
          <input
            id="video-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos, e.g. place value"
            className="w-full rounded-full border-2 border-line bg-bg py-4 pr-12 text-lg outline-none focus:border-brand dark:focus:border-primary [&::-webkit-search-cancel-button]:hidden"
            style={{ paddingLeft: '3.25rem' }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-2 hover:bg-soft"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter by category">
          <button onClick={() => setCategory('all')} aria-pressed={category === 'all'} className={tabClass(category === 'all')}>
            All videos
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={tabClass(category === c.id)}
            >
              {c.label}
              {counts[c.id] === 0 && ' · Soon'}
            </button>
          ))}
        </div>

        <p className="mb-5 text-sm text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? 'video' : 'videos'}
          {query && ` for "${query}"`}
        </p>

        {/* Results */}
        {emptyCategory ? (
          <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-line px-6 py-12 text-center">
            <strong className="font-display text-2xl">{categoryLabel(category)} episodes are coming soon</strong>
            <span className="max-w-md text-muted">
              Subscribe on YouTube to see them first. Until then, your child can explore science live in the Science Club.
            </span>
            <div className="flex flex-wrap justify-center gap-2.5">
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#E0332E] px-6 py-3 font-bold text-white"
              >
                Subscribe
              </a>
              <SmartLink to={LINKS.scienceClub} className="rounded-full border-2 border-text px-6 py-3 font-bold">
                See the Science Club
              </SmartLink>
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-line px-6 py-12 text-center">
            <strong className="block font-display text-2xl">No videos match "{query}"</strong>
            <span className="text-muted">Try another word, or </span>
            <button onClick={() => setQuery('')} className="font-bold text-brand underline dark:text-primary">
              clear the search
            </button>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((v) => (
              <li key={v.url}>
                <button onClick={() => playVideo(v)} className="group flex w-full flex-col gap-3 text-left">
                  <span className="relative block aspect-video overflow-hidden rounded-2xl bg-soft">
                    <img
                      src={thumbnailFor(v.url)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/25">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E0332E] opacity-0 transition group-hover:opacity-100">
                        <Play size={24} fill="white" className="text-white" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="absolute right-2.5 bottom-2.5 rounded-md bg-[#14213D] px-2 py-0.5 text-xs font-bold text-white">
                      {v.duration}
                    </span>
                  </span>
                  <span className="self-start rounded-full bg-soft px-2.5 py-1 text-xs font-bold text-brand dark:text-primary">
                    {categoryLabel(v.category)}
                    {v.episode && ` · ${v.episode}`}
                  </span>
                  <strong className="text-lg leading-snug group-hover:underline">{v.title}</strong>
                  <span className="text-sm leading-relaxed text-muted">{v.description}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 4. CHARACTERS */}
      <section className="bg-card-bg px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Meet the characters
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_CHARACTERS.map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2.5 rounded-3xl border-2 border-line bg-bg p-7 text-center">
                <img src={c.img} alt={c.name} className={`h-28 w-28 rounded-full border-4 object-cover ${c.ring}`} />
                <strong className="font-display text-2xl">{c.name}</strong>
                {c.badge && (
                  <span className="rounded-full bg-soft px-2.5 py-1 text-xs font-bold text-brand dark:text-primary">
                    {c.badge}
                  </span>
                )}
                <span className="text-sm leading-relaxed text-muted">{c.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SUBSCRIBE + NEXT STEP */}
      <section className="px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 rounded-[36px] bg-secondary p-8 text-ink md:p-12">
          <div className="flex flex-[1_1_420px] flex-col gap-2.5">
            <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight">
              Loved the videos? Learn live with us.
            </h2>
            <p className="text-lg leading-relaxed">
             Subscribe for new episodes, join the Science Club for live Saturday classes (free in March), or book one-on-one lessons built around your child's school curriculum.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#E0332E] px-6 py-4 text-lg font-extrabold text-white transition hover:opacity-90"
            >
              Subscribe on YouTube
            </a>
            <SmartLink
              to={LINKS.joinClub}
              className="flex items-center gap-2 rounded-full bg-ink px-6 py-4 text-lg font-extrabold text-white transition hover:opacity-90"
            >
              Join free in March <ArrowRight size={20} aria-hidden="true" />
            </SmartLink>
                        <SmartLink
              to={LINKS.tutoring}
              className="rounded-full border-2 border-ink bg-white px-6 py-4 text-lg font-extrabold text-ink transition hover:bg-ink/5"
            >
              Book one-on-one lessons
            </SmartLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VideosPage;

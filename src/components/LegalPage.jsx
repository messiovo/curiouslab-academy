// src/components/LegalPage.jsx
// Shared layout for the Privacy Policy and Terms of Service pages.
// Blocks: 'a paragraph' | { list: [...] } | { heading: '...' }

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Block = ({ block }) => {
  if (typeof block === 'string') return <p className="leading-relaxed text-muted">{block}</p>;
  if (block.heading) return <h3 className="mt-2 text-lg font-extrabold">{block.heading}</h3>;
  if (block.list)
    return (
      <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-brand">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  return null;
};

const LegalPage = ({ title, lastUpdated, intro = [], sections, closing }) => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
  }, [hash]);

  return (
    <div className="bg-bg font-sans text-text">
      {/* HERO */}
      <section className="bg-soft px-6 py-12 md:py-14 dark:bg-deep">
        <div className="mx-auto flex max-w-6xl flex-col gap-3">
          <span className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-brand">LEGAL</span>
          <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-6xl">{title}</h1>
          <p className="font-bold text-muted">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12 pb-24 lg:flex-row">
        {/* CONTENTS */}
        <nav aria-label="Contents" className="lg:w-64 lg:flex-shrink-0">
          <div className="rounded-3xl border-2 border-line p-5 lg:sticky lg:top-24">
            <strong className="mb-2 block text-xs font-extrabold tracking-[0.12em] text-brand dark:text-primary">CONTENTS</strong>
            <ol className="space-y-1.5 text-[15px]">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-text no-underline hover:text-brand dark:hover:text-primary">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        {/* TEXT */}
        <article className="flex max-w-3xl flex-1 flex-col gap-10">
          {intro.length > 0 && (
            <div className="flex flex-col gap-4 text-lg">
              {intro.map((p) => (
                <p key={p} className="leading-relaxed text-muted">{p}</p>
              ))}
            </div>
          )}

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-3.5">
              <h2 className="font-display text-3xl font-extrabold">{s.title}</h2>
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}

          {closing && <p className="rounded-3xl bg-secondary p-7 font-display text-xl leading-snug font-extrabold text-ink">{closing}</p>}
        </article>
      </div>
    </div>
  );
};

export default LegalPage;

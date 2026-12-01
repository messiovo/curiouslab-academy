// src/components/home/HomeFaq.jsx
// The short FAQ on the homepage. Questions marked home: true in src/data/faqs.js.

import React from 'react';
import { Link } from 'react-router-dom';
import FaqList from '../FaqList';
import { HOME_FAQS } from '../../data/faqs';
import { LINKS } from '../../data/siteLinks';

const HomeFaq = () => (
  <section id="faq" className="scroll-mt-24 px-6 py-20">
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-2 text-center font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
        Questions parents ask
      </h2>
      <p className="mb-8 text-center text-lg text-muted">The quick answers. There's more on our FAQ page.</p>
      <div className="rounded-[28px] bg-card-bg px-6 py-2 md:px-8">
        <FaqList items={HOME_FAQS} idPrefix="home-faq" />
      </div>
      <div className="mt-6 text-center">
        <Link to={LINKS.faq} className="font-extrabold text-brand underline dark:text-primary">
          See all questions →
        </Link>
      </div>
    </div>
  </section>
);

export default HomeFaq;

// src/components/home/TeachersSection.jsx

import React from 'react';
import PhotoSlot from './PhotoSlot';
import { TEACHERS, TEACHER_VETTING } from '../../data/homeContent';

const TeachersSection = () => (
  <section id="teachers" className="scroll-mt-24 bg-card-bg px-6 py-24">
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
      <h2 className="text-center font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
        Real teachers, Personal attention

      </h2>
      <p className="mb-8 max-w-2xl text-center text-lg leading-relaxed text-muted">{TEACHER_VETTING}</p>
      <div className="grid w-full gap-10 md:grid-cols-3">
        {TEACHERS.map((t) => (
          <div key={t.name} className="flex flex-col items-center gap-2 text-center">
            <PhotoSlot
              image={t.photo}
              label="Teacher photo"
              alt={t.name}
              className="h-48 w-48 rounded-full border-8 border-primary"
            />
            <h3 className="mt-2 font-display text-2xl font-extrabold">{t.name}</h3>
            <span className="font-bold text-brand dark:text-primary">{t.role}</span>
            {t.bio && <p className="text-sm leading-relaxed text-muted">{t.bio}</p>}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TeachersSection;

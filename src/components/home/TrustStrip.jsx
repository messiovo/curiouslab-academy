// src/components/home/TrustStrip.jsx

import React from 'react';
import { Check } from 'lucide-react';

const items = [
  'One-on-one live classes',
  "Built around your child's school curriculum",
  'Families in Nigeria, across Africa, the UK, the US & Canada',
  'Science, Math, English & General Knowledge',
];

const TrustStrip = () => (
  <div className="bg-soft px-6 py-4">
    <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-10 gap-y-3 font-bold">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <Check size={18} className="text-brand dark:text-primary" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default TrustStrip;

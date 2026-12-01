// src/components/FaqList.jsx
// A list of questions that open and close. Used on the FAQ page and the homepage.
// items: [{ q, a }]. One answer is open at a time.

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FaqList = ({ items, idPrefix = 'faq', defaultOpen = null }) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="divide-y-2 divide-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${idPrefix}-${i}`;
        return (
          <div key={item.q} className="py-1">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold"
              >
                {item.q}
                <span
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition ${
                    isOpen ? 'bg-brand text-white' : 'bg-soft text-brand dark:bg-deep dark:text-primary'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
                </span>
              </button>
            </h3>
            <div id={panelId} hidden={!isOpen} className="pb-5 leading-relaxed text-muted">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FaqList;

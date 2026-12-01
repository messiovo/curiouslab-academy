// src/components/FormField.jsx
// Label + input/select/textarea + error message, shared by all forms.

import React from 'react';

export const inputClass =
  'w-full rounded-xl border-2 border-line bg-bg px-4 py-3 text-text outline-none focus:border-brand dark:focus:border-primary';

const FormField = ({ id, label, required, optional, error, hint, as = 'input', children, className = '', ...props }) => {
  const Tag = as;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {label}
        {required && ' *'}
        {optional && <span className="font-medium text-muted"> (optional)</span>}
      </label>
      <Tag id={id} name={id} className={inputClass} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props}>
        {children}
      </Tag>
      {hint && !error && <p className="mt-1.5 text-sm text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-[#C0392B] dark:text-[#FF8A80]">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;

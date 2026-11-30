// src/components/home/PhotoSlot.jsx
//
// Shows a photo if you pass one; otherwise a labelled placeholder box,
// so it's easy to see where real photos still need to go.

import React from 'react';
import { ImageIcon } from 'lucide-react';

const PhotoSlot = ({ image, alt, label, className = '', tint = 'bg-[#DCE9F8]' }) => {
  if (image) {
    return <img src={image} alt={alt || label} className={`object-cover ${className}`} />;
  }
  return (
    <div
      className={`${tint} flex flex-col items-center justify-center gap-2 p-5 text-center text-sm text-ink/70 ${className}`}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <ImageIcon size={22} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
};

export default PhotoSlot;

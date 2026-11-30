// src/components/SmartLink.jsx
//
// Uses React Router's <Link> for pages inside the site, and a normal <a>
// for outside links (YouTube, social media) and placeholder "#" links.

import React from 'react';
import { Link } from 'react-router-dom';

const SmartLink = ({ to, children, ...props }) => {
  const isExternal = /^https?:\/\//.test(to);

  if (isExternal) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  if (!to || to.startsWith('#')) {
    return (
      <a href={to || '#'} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  );
};

export default SmartLink;

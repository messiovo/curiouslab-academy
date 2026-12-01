// src/pages/TermsOfServicePage.jsx
// Terms of Service (route: /terms-of-service). All text lives in src/data/terms.js.

import React from 'react';
import LegalPage from '../components/LegalPage';
import { LAST_UPDATED, INTRO, SECTIONS, CLOSING } from '../data/terms';

const TermsOfServicePage = () => (
  <LegalPage title="Terms of Service" lastUpdated={LAST_UPDATED} intro={INTRO} sections={SECTIONS} closing={CLOSING} />
);

export default TermsOfServicePage;

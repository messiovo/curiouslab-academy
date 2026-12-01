// src/pages/PrivacyPolicyPage.jsx
// Privacy Policy (route: /privacy-policy). All text lives in src/data/privacyPolicy.js.

import React from 'react';
import LegalPage from '../components/LegalPage';
import { LAST_UPDATED, INTRO, SECTIONS, CLOSING } from '../data/privacyPolicy';

const PrivacyPolicyPage = () => (
  <LegalPage title="Privacy Policy" lastUpdated={LAST_UPDATED} intro={INTRO} sections={SECTIONS} closing={CLOSING} />
);

export default PrivacyPolicyPage;

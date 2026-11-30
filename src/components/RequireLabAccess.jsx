// src/components/RequireLabAccess.jsx
//
// Wrap a members-only lab route with this, so typing the address directly
// doesn't skip the lock. Non-members are sent back to the Virtual Lab page.
// (Real protection comes from Firestore rules once Firebase is connected.)

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { unitForPath, canOpenLab, getLabMembership } from '../data/labUnits';

const RequireLabAccess = ({ children }) => {
  const { pathname } = useLocation();
  const unit = unitForPath(pathname);
  if (unit && !canOpenLab(unit, getLabMembership())) {
    return <Navigate to={`/virtual-science-lab?locked=${unit.n}`} replace />;
  }
  return children;
};

export default RequireLabAccess;

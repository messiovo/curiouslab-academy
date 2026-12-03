// src/components/RequireLabAccess.jsx
//
// Wrap a members-only lab route with this, so typing the address directly
// doesn't skip the lock. Non-members are sent back to the Virtual Lab page.

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { unitForPath, canOpenLab } from '../data/labUnits';
import { useMembership } from '../context/MembershipContext';

const RequireLabAccess = ({ children }) => {
  const { pathname } = useLocation();
  const { access, loading } = useMembership();
  const unit = unitForPath(pathname);

  if (loading) return <div className="min-h-[60vh]" />; // wait for the account check
  if (unit && !canOpenLab(unit, access)) {
    return <Navigate to={`/virtual-science-lab?locked=${unit.n}`} replace />;
  }
  return children;
};

export default RequireLabAccess;

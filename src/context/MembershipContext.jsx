// src/context/MembershipContext.jsx
// Knows who is logged in and whether their family can use the members-only units.
// Use it anywhere with:  const { user, profile, access, loading } = useMembership();
//   access: 'visitor' (not logged in) | 'none' (logged in, no access) | 'active'

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/firebase';
import { describeMembership } from '../utils/membership';

const MembershipContext = createContext({ user: null, profile: null, access: 'visitor', loading: true });

export const MembershipProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stopRecord = () => {};
    const stopAuth = onAuthStateChanged(auth, (u) => {
      stopRecord();
      setUser(u);
      setRecord(null);
      if (!u) {
        setLoading(false);
        return;
      }
      setLoading(true);
      const ref = doc(db, 'users', u.uid);
      stopRecord = onSnapshot(
        ref,
        (snap) => {
          const data = snap.exists() ? snap.data() : null;
          setRecord(data);
          setLoading(false);
          // Make sure Mercy can see who this account belongs to in the Members tab
          if (!data?.profile?.email && u.email) {
            setDoc(
              ref,
              {
                profile: { email: u.email, name: data?.profile?.name || u.displayName || '' },
                ...(data?.createdAt ? {} : { createdAt: serverTimestamp() }),
              },
              { merge: true }
            ).catch((err) => console.error('Saving profile failed:', err));
          }
        },
        (err) => {
          console.error('Reading membership failed:', err);
          setLoading(false);
        }
      );
    });
    return () => {
      stopRecord();
      stopAuth();
    };
  }, []);

  const info = describeMembership(record?.membership);
  const value = {
    user,
    record,
    profile: record?.profile || null,
    children: record?.children || [],
    membership: info,
    access: !user ? 'visitor' : info.access,
    loading,
  };
  return <MembershipContext.Provider value={value}>{children}</MembershipContext.Provider>;
};

export const useMembership = () => useContext(MembershipContext);

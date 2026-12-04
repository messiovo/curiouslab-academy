// src/utils/membership.js
//
// Who can use the members-only Science Playground units and Virtual Lab experiments.
// A parent's record is users/{uid}. Only Mercy (admin) and the server can change "membership":
//   membership.freeUntil       – founding Science Club members: free live classes until this date
//                                (online units: only the free taster until they pay)
//   membership.paidUntil       – set by Mercy with "Mark as paid" (+1 month each time)
//   membership.tutoringAccess  – true for one-on-one students Mercy gives access to
//   membership.awaitingPayment – joined after the free period; must pay first
//   membership.spaces          – set by Mercy: ['playground'], ['lab'] or both (otherwise worked out from the children)

// Founding members (joined before this moment) get access free until it.
export const CLUB_FREE_UNTIL = new Date('2027-04-01T00:00:00+01:00'); // midnight Lagos time, end of 31 March 2027

// The monthly price shown on the account page
export const CLUB_PRICE = '₦15,000 a month';

export const toDate = (t) => (t?.toDate ? t.toDate() : t ? new Date(t) : null);

/**
 * Work out a family's access from their membership record.
 * Returns { access: 'active' | 'none', kind, until }
 *   kind: 'tutoring' | 'free' | 'paid' | 'awaiting-payment' | 'expired' | 'none'
 */
export const describeMembership = (m) => {
  if (!m) return { access: 'none', kind: 'none', until: null };
  const now = Date.now();
  if (m.tutoringAccess) return { access: 'active', kind: 'tutoring', until: null };

  const paid = toDate(m.paidUntil);
  const free = toDate(m.freeUntil);
  if (paid && paid.getTime() > now) return { access: 'active', kind: 'paid', until: paid };
  // Founding members: live classes free in March, but the online units stay the free taster
  // (Playground Unit 1 + Virtual Microscope) until they pay.
  if (free && free.getTime() > now) return { access: 'none', kind: 'free', until: free };
  if (m.awaitingPayment && !paid) return { access: 'none', kind: 'awaiting-payment', until: null };
  if (paid || free) return { access: 'none', kind: 'expired', until: paid || free };
  return { access: 'none', kind: 'none', until: null };
};

export const KIND_LABELS = {
  tutoring: 'One-on-one student access',
  free: 'Free founding member',
  paid: 'Paid member',
  'awaiting-payment': 'Waiting for payment',
  expired: 'Membership ended',
  none: 'No membership yet',
};

// Which online space each level uses. A family only unlocks the space(s) their children's levels need.
// If no child has a level yet (e.g. a 1:1 student), both spaces are allowed.
export const spacesForChildren = (children = []) => {
  const spaces = new Set();
  children.forEach((c) => {
    const level = String(c?.level || '').toLowerCase();
    if (level.startsWith('explorer')) spaces.add('playground');
    if (level.startsWith('discoverer')) spaces.add('lab');
  });
  if (!spaces.size) return ['playground', 'lab'];
  return [...spaces];
};

// The family's spaces: Mercy's choice in /admin (membership.spaces) wins; otherwise from the children's levels.
export const spacesFor = (record) => {
  const chosen = record?.membership?.spaces;
  if (Array.isArray(chosen) && chosen.length) return chosen;
  return spacesForChildren(record?.children);
};

export const formatDay = (d) =>
  d ? d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : '';

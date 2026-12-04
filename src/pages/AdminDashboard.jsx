// src/pages/AdminDashboard.jsx
// Owner-only dashboard (route: /admin). Tabs for every form on the site.
// Each entry: search, status (New → Contacted → …), WhatsApp / email buttons, delete.
// Applicants: filters by role, subject, age group and curriculum, Download CV, Invite / Shortlist / Decline.
//
// Statuses are saved in a field called "followUp" (forms) or "decision" (applicants),
// so they never clash with the forms' own fields.

import React, { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, doc, updateDoc, deleteDoc, serverTimestamp, Timestamp, arrayUnion } from 'firebase/firestore';
import { ref, deleteObject } from 'firebase/storage';
import { Search, MessageCircle, Mail, Trash2, Download, ChevronDown, Loader, Inbox } from 'lucide-react';
import { db, storage } from '../firebase/firebase';
import { getResumeLink } from '../firebase/application';
import { ROLES, SUBJECTS, AGES, CURRICULA } from '../data/careers';
import { describeMembership, KIND_LABELS, formatDay, CLUB_FREE_UNTIL, spacesFor } from '../utils/membership';
import { useMembership } from '../context/MembershipContext';

const APPLICANTS = 'artifacts/curiouslab-academy/public/data/applicants';

// ---------- Tab set-up ----------
const FORM_STATUSES = [
  { id: 'new', label: 'New', tone: 'bg-[#FFF4B8] text-ink' },
  { id: 'contacted', label: 'Contacted', tone: 'bg-soft text-brand' },
  { id: 'enrolled', label: 'Enrolled', tone: 'bg-[#E8F6EE] text-[#1E8A4C]' },
  { id: 'closed', label: 'Closed', tone: 'bg-line text-muted' },
];
const MESSAGE_STATUSES = [
  { id: 'new', label: 'New', tone: 'bg-[#FFF4B8] text-ink' },
  { id: 'replied', label: 'Replied', tone: 'bg-[#E8F6EE] text-[#1E8A4C]' },
  { id: 'closed', label: 'Closed', tone: 'bg-line text-muted' },
];
const DECISIONS = [
  { id: 'new', label: 'New', tone: 'bg-[#FFF4B8] text-ink' },
  { id: 'shortlisted', label: 'Shortlisted', tone: 'bg-soft text-brand' },
  { id: 'invite-pending', label: 'Invite pending', tone: 'bg-[#E8F6EE] text-[#1E8A4C]' },
  { id: 'invited', label: 'Invited', tone: 'bg-[#E8F6EE] text-[#1E8A4C]' },
  { id: 'not-a-fit', label: 'Not a fit', tone: 'bg-[#FDECEA] text-[#C0392B]' },
  { id: 'declined', label: 'Declined', tone: 'bg-line text-muted' },
];

const MEMBER_KINDS = [
  { id: 'awaiting-payment', label: 'Waiting for payment', tone: 'bg-[#FFF4B8] text-ink' },
  { id: 'free', label: 'Free founding member', tone: 'bg-[#E8F6EE] text-[#1E8A4C]' },
  { id: 'paid', label: 'Paid', tone: 'bg-[#E8F6EE] text-[#1E8A4C]' },
  { id: 'tutoring', label: '1:1 student access', tone: 'bg-soft text-brand' },
  { id: 'expired', label: 'Ended', tone: 'bg-[#FDECEA] text-[#C0392B]' },
  { id: 'none', label: 'No membership', tone: 'bg-line text-muted' },
];

const TABS = [
  {
    id: 'bookings',
    label: 'Bookings',
    path: 'bookings',
    dateField: 'createdAt',
    statusField: 'followUp',
    statuses: FORM_STATUSES,
    title: (d) => `${d.childName || 'Child'} · ${d.subjectLabel || d.subject || ''}`,
    subtitle: (d) => [d.gradeOrAge && `Grade/age ${d.gradeOrAge}`, d.country, d.parentName && `Parent: ${d.parentName}`].filter(Boolean).join(' · '),
    phone: (d) => d.whatsapp,
    email: (d) => d.email,
    details: [
      ['Child', 'childName'], ['Grade or age', 'gradeOrAge'], ['Subject', 'subjectLabel'], ['Goal', 'goal'],
      ['Parent', 'parentName'], ['WhatsApp', 'whatsapp'], ['Email', 'email'], ['Country', 'country'], ['Message', 'message'],
      ['Lab and Playground access', 'labAccess'],
    ],
    note: 'Marking a booking Enrolled gives the family 1:1 student access to the Lab and Playground (matched by email).',
  },
  {
    id: 'club',
    label: 'Science Club',
    path: 'clubMembers',
    dateField: 'createdAt',
    statusField: 'followUp',
    statuses: FORM_STATUSES,
    title: (d) => `${d.childName || 'Child'} · age ${d.age || '?'}`,
    subtitle: (d) => [d.level, d.country, d.status === 'waitlist' ? 'Waitlist' : 'Free in March', d.parentName && `Parent: ${d.parentName}`].filter(Boolean).join(' · '),
    phone: (d) => d.whatsapp,
    email: (d) => d.email,
    details: [
      ['Child', 'childName'], ['Age', 'age'], ['Level', 'level'], ['Sign-up type', 'status'], ['Parent', 'parentName'],
      ['WhatsApp', 'whatsapp'], ['Email', 'email'], ['Country', 'country'], ['Agreed to terms', 'agreeTerms'], ['Adult nearby', 'adultNearby'],
    ],
  },
  {
    id: 'messages',
    label: 'Messages',
    path: 'messages',
    dateField: 'createdAt',
    statusField: 'followUp',
    statuses: MESSAGE_STATUSES,
    title: (d) => `${d.name || 'Someone'} · ${d.topic || 'Message'}`,
    subtitle: (d) => (d.message || '').slice(0, 120),
    phone: () => null,
    email: (d) => d.email,
    details: [['Name', 'name'], ['Email', 'email'], ['Topic', 'topic'], ['Message', 'message']],
  },
  {
    id: 'schools',
    label: 'Schools',
    path: 'schoolEnquiries',
    dateField: 'createdAt',
    statusField: 'followUp',
    statuses: FORM_STATUSES,
    title: (d) => d.school || 'School',
    subtitle: (d) => [d.name, d.role, d.location, d.students && `${d.students} pupils`].filter(Boolean).join(' · '),
    phone: (d) => d.phone,
    email: (d) => d.email,
    details: [
      ['School', 'school'], ['Contact', 'name'], ['Role', 'role'], ['Email', 'email'], ['Phone', 'phone'],
      ['Location', 'location'], ['Pupils', 'students'], ['Interested in', 'interests'], ['Message', 'message'],
    ],
  },
  {
    id: 'members',
    label: 'Members',
    path: 'users',
    dateField: 'createdAt',
    custom: 'members',
    statuses: MEMBER_KINDS,
    newStatus: 'awaiting-payment', // the yellow badge counts families waiting for you to confirm payment
    title: (d) => d.profile?.name || d.profile?.email || 'Account without a name',
    subtitle: (d) =>
      [d.profile?.email, (d.children || []).map((c) => `${c.name}${c.age ? ` (${c.age})` : ''}`).join(', '), d.profile?.country]
        .filter(Boolean)
        .join(' · '),
    phone: (d) => d.profile?.whatsapp,
    email: (d) => d.profile?.email,
    details: [],
  },
  {
    id: 'applicants',
    label: 'Applicants',
    path: APPLICANTS,
    dateField: 'appliedAt',
    statusField: 'decision',
    statuses: DECISIONS,
    title: (d) => `${d.evaluation?.fit_score !== undefined ? `${d.evaluation.fit_score}/100 · ` : ''}${d.fullName || 'Applicant'} · ${d.position || d.roleTitle || ''}`,
    subtitle: (d) => [d.location, d.experience && `${d.experience} experience`, (d.subjects || []).join(', ')].filter(Boolean).join(' · '),
    phone: (d) => d.phone,
    email: (d) => d.email,
    details: [
      ['Role', 'position'], ['Email', 'email'], ['Phone', 'phone'], ['Location', 'location'], ['Experience', 'experience'],
      ['Subjects', 'subjects'], ['Ages', 'ages'], ['Curricula', 'curricula'], ['Availability', 'availability'],
      ['Intro video', 'introVideo'], ['Platforms', 'platforms'], ['Tools', 'tools'], ['Portfolio', 'portfolio'],
      ['LinkedIn', 'linkedIn'], ['Why CuriousLab', 'coverLetter'],
    ],
  },
];

// ---------- Helpers ----------
const toDate = (t) => (t?.toDate ? t.toDate() : t ? new Date(t) : null);
const formatDate = (t) => {
  const d = toDate(t);
  return d ? d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }) : '';
};

// "0706 648 9259" (Nigeria) → "2347066489259"; "+44 7700…" → "447700…"
const waNumber = (phone) => {
  if (!phone) return null;
  let digits = String(phone).replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('0')) digits = `234${digits.slice(1)}`;
  return digits.length >= 8 ? digits : null;
};

const showValue = (v) => {
  if (v === true) return 'Yes';
  if (v === false) return 'No';
  if (Array.isArray(v)) return v.join(', ');
  return String(v);
};

const statusOf = (tab, item) =>
  tab.custom === 'members' ? describeMembership(item.membership).kind : item[tab.statusField] || 'new';

// ---------- Members: one family's account ----------
const addMonth = (d) => {
  const n = new Date(d);
  n.setMonth(n.getMonth() + 1);
  return n;
};

const MemberCard = ({ tab, item }) => {
  const { user: me } = useMembership();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [customDate, setCustomDate] = useState('');
  const info = describeMembership(item.membership);
  const kind = MEMBER_KINDS.find((k) => k.id === info.kind) || MEMBER_KINDS[MEMBER_KINDS.length - 1];
  const m = item.membership || {};
  const wa = waNumber(item.profile?.whatsapp);
  const email = item.profile?.email;

  const save = async (fields, confirmText) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    try {
      await updateDoc(doc(db, 'users', item.id), { ...fields, 'membership.updatedAt': serverTimestamp() });
    } catch (err) {
      alert(`Couldn't update: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  // +1 month from whichever is later: today, the end of what they've paid, or the end of the free period
  const markPaidMonth = () => {
    const latest = Math.max(Date.now(), toDate(m.paidUntil)?.getTime() || 0, toDate(m.freeUntil)?.getTime() || 0);
    const until = addMonth(latest);
    save(
      {
        'membership.paidUntil': Timestamp.fromDate(until),
        'membership.awaitingPayment': false,
        'membership.payments': arrayUnion({ at: Timestamp.now(), until: Timestamp.fromDate(until) }),
      },
      `Mark as paid until ${formatDay(until)}?`
    );
  };

  const setPaidUntil = () => {
    if (!customDate) return;
    const until = new Date(`${customDate}T23:59:00`);
    save(
      {
        'membership.paidUntil': Timestamp.fromDate(until),
        'membership.awaitingPayment': false,
        'membership.payments': arrayUnion({ at: Timestamp.now(), until: Timestamp.fromDate(until) }),
      },
      `Set paid until ${formatDay(until)}?`
    );
  };

  return (
    <li className="rounded-2xl border-2 border-line bg-card-bg">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-start gap-3 p-4 text-left">
        <span className={`mt-0.5 flex-shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${kind.tone}`}>{kind.label}</span>
        <span className="min-w-0 flex-1">
          <strong className="block truncate">{tab.title(item)}</strong>
          <span className="block truncate text-sm text-muted">{tab.subtitle(item)}</span>
        </span>
        {info.until && (
          <span className="hidden flex-shrink-0 text-sm text-muted sm:block">
            {info.access === 'active' || info.kind === 'free' ? 'until' : 'ended'} {formatDay(info.kind === 'free' ? new Date(info.until.getTime() - 1) : info.until)}
          </span>
        )}
        <ChevronDown size={20} className={`flex-shrink-0 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="flex flex-col gap-4 border-t-2 border-line p-4 text-sm">
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            <div><dt className="font-bold">Status</dt><dd className="text-muted">{KIND_LABELS[info.kind]}</dd></div>
            {m.freeUntil && <div><dt className="font-bold">Free until</dt><dd className="text-muted">{formatDay(new Date(toDate(m.freeUntil).getTime() - 1))}</dd></div>}
            {m.paidUntil && <div><dt className="font-bold">Paid until</dt><dd className="text-muted">{formatDay(toDate(m.paidUntil))}</dd></div>}
            {item.profile?.whatsapp && <div><dt className="font-bold">WhatsApp</dt><dd className="text-muted">{item.profile.whatsapp}</dd></div>}
            {(item.children || []).length > 0 && (
              <div className="sm:col-span-2">
                <dt className="font-bold">Children</dt>
                <dd className="text-muted">{item.children.map((c) => `${c.name}${c.age ? `, ${c.age}` : ''}${c.level ? ` (${c.level})` : ''}`).join(' · ')}</dd>
              </div>
            )}
            {(m.payments || []).length > 0 && (
              <div className="sm:col-span-2">
                <dt className="font-bold">Payments recorded</dt>
                <dd className="text-muted">
                  {m.payments.map((p) => `${formatDay(toDate(p.at))} → until ${formatDay(toDate(p.until))}`).join(' · ')}
                </dd>
              </div>
            )}
          </dl>

          {/* Which online space this family uses */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold">Online space:</span>
            {[
              { id: 'auto', label: 'Auto (from ages)', value: [] },
              { id: 'playground', label: 'Explorers: Playground', value: ['playground'] },
              { id: 'lab', label: 'Discoverers: Lab', value: ['lab'] },
              { id: 'both', label: 'Both', value: ['playground', 'lab'] },
            ].map((opt) => {
              const chosen = Array.isArray(m.spaces) && m.spaces.length ? [...m.spaces].sort().join(',') : '';
              const selected = opt.id === 'auto' ? !chosen : chosen === [...opt.value].sort().join(',');
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={busy || selected}
                  onClick={() => save({ 'membership.spaces': opt.value })}
                  className={`rounded-full px-3 py-1.5 font-bold ${selected ? 'bg-brand text-white' : 'border-2 border-line hover:border-brand'}`}
                >
                  {opt.label}
                </button>
              );
            })}
            <span className="text-muted">
              Now: {spacesFor(item).map((sp) => (sp === 'playground' ? 'Science Playground' : 'Virtual Lab')).join(' + ')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" disabled={busy} onClick={markPaidMonth} className="rounded-full bg-[#1E8A4C] px-4 py-2 font-bold text-white">
              Mark as paid: +1 month
            </button>
            <span className="flex items-center gap-2">
              <input
                type="date"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                aria-label="Paid until date"
                className="rounded-xl border-2 border-line bg-bg px-3 py-1.5"
              />
              <button type="button" disabled={busy || !customDate} onClick={setPaidUntil} className="rounded-full border-2 border-line px-3 py-1.5 font-bold">
                Set paid until
              </button>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!m.freeUntil && Date.now() < CLUB_FREE_UNTIL.getTime() && (
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  save(
                    { 'membership.club': true, 'membership.freeUntil': Timestamp.fromDate(CLUB_FREE_UNTIL), 'membership.awaitingPayment': false },
                    'Give this family free founding membership until 31 March?'
                  )
                }
                className="rounded-full bg-secondary px-4 py-2 font-bold text-ink"
              >
                Give free founding membership
              </button>
            )}
            {m.tutoringAccess ? (
              <button type="button" disabled={busy} onClick={() => save({ 'membership.tutoringAccess': false }, 'Remove one-on-one student access?')} className="rounded-full border-2 border-line px-4 py-2 font-bold">
                Remove 1:1 student access
              </button>
            ) : (
              <button type="button" disabled={busy} onClick={() => save({ 'membership.tutoringAccess': true })} className="rounded-full bg-brand px-4 py-2 font-bold text-white">
                Give 1:1 student access
              </button>
            )}
            {(info.access === 'active' || info.kind === 'free') && !m.tutoringAccess && (
              <button
                type="button"
                disabled={busy}
                onClick={() => save({ 'membership.paidUntil': null, 'membership.freeUntil': null }, 'End this membership now? Their locked units will close.')}
                className="rounded-full border-2 border-line px-4 py-2 font-bold text-[#C0392B]"
              >
                End membership
              </button>
            )}
            {wa && (
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 font-bold text-white no-underline">
                <MessageCircle size={16} aria-hidden="true" /> WhatsApp
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="flex items-center gap-1.5 rounded-full border-2 border-line px-4 py-2 font-bold text-text no-underline">
                <Mail size={16} aria-hidden="true" /> Email
              </a>
            )}
            {me?.uid !== item.id && (
              <button
                type="button"
                disabled={busy}
                aria-label="Delete this account"
                onClick={async () => {
                  if (!window.confirm(`Delete ${tab.title(item)}'s account for good? Their login, membership and saved progress will be removed. This cannot be undone.`)) return;
                  setBusy(true);
                  try {
                    await deleteDoc(doc(db, 'users', item.id));
                  } catch (err) {
                    alert(`Couldn't delete: ${err.message}`);
                    setBusy(false);
                  }
                }}
                className="ml-auto flex items-center gap-1.5 rounded-full px-3 py-2 font-bold text-[#C0392B] hover:bg-[#FDECEA]"
              >
                <Trash2 size={18} aria-hidden="true" /> Delete account
              </button>
            )}
          </div>
        </div>
      )}
    </li>
  );
};

// ---------- Small pieces ----------
const Select = ({ label, value, onChange, options }) => (
  <label className="flex flex-col gap-1 text-sm font-bold">
    {label}
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-xl border-2 border-line bg-bg px-3 py-2 font-medium text-text outline-none focus:border-brand"
    >
      <option value="">All</option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  </label>
);

const ItemCard = ({ tab, item }) => {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const status = statusOf(tab, item);
  const statusInfo = tab.statuses.find((s) => s.id === status) || tab.statuses[0];
  const wa = waNumber(tab.phone(item));
  const email = tab.email(item);
  const firstName = (item.parentName || item.name || item.fullName || '').split(' ')[0];

  const setStatus = async (value) => {
    setBusy(true);
    try {
      const extra = {};
      // Applicants: choosing these schedules the email (sent within 30 minutes by the server)
      if (tab.id === 'applicants' && value === 'invite-pending' && !item.inviteSentAt) extra.inviteDueAt = Timestamp.now();
      if (tab.id === 'applicants' && value === 'not-a-fit' && !item.declineSentAt) extra.declineDueAt = Timestamp.now();
      await updateDoc(doc(db, tab.path, item.id), { [tab.statusField]: value, ...extra, updatedAt: serverTimestamp() });
    } catch (err) {
      alert(`Couldn't update: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  // Pending invite: move its send time to now; the hourly job sends it within 30 minutes
  const sendInviteNow = async () => {
    setBusy(true);
    try {
      await updateDoc(doc(db, tab.path, item.id), { inviteDueAt: Timestamp.now(), updatedAt: serverTimestamp() });
    } catch (err) {
      alert(`Couldn't update: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm('Delete this entry for good? This cannot be undone.')) return;
    setBusy(true);
    try {
      if (item.resumePath) await deleteObject(ref(storage, item.resumePath)).catch(() => {});
      await deleteDoc(doc(db, tab.path, item.id));
    } catch (err) {
      alert(`Couldn't delete: ${err.message}`);
      setBusy(false);
    }
  };

  const openCv = async () => {
    try {
      const url = await getResumeLink(item);
      if (url) window.open(url, '_blank', 'noopener');
      else alert('No CV was attached to this application.');
    } catch (err) {
      alert(`Couldn't open the CV: ${err.message}`);
    }
  };

  return (
    <li className="rounded-2xl border-2 border-line bg-card-bg">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <span className={`mt-0.5 flex-shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${statusInfo.tone}`}>
          {statusInfo.label}
        </span>
        <span className="min-w-0 flex-1">
          <strong className="block truncate">{tab.title(item)}</strong>
          <span className="block truncate text-sm text-muted">{tab.subtitle(item)}</span>
        </span>
        <span className="hidden flex-shrink-0 text-sm text-muted sm:block">{formatDate(item[tab.dateField])}</span>
        <ChevronDown size={20} className={`flex-shrink-0 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="flex flex-col gap-4 border-t-2 border-line p-4">
          <p className="text-sm text-muted sm:hidden">{formatDate(item[tab.dateField])}</p>

          {/* Details */}
          <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {tab.details
              .filter(([, key]) => item[key] !== undefined && item[key] !== '' && !(Array.isArray(item[key]) && !item[key].length))
              .map(([label, key]) => (
                <div key={key} className={key === 'message' || key === 'coverLetter' ? 'sm:col-span-2' : ''}>
                  <dt className="font-bold">{label}</dt>
                  <dd className="whitespace-pre-line text-muted">
                    {String(item[key]).startsWith('http') ? (
                      <a href={item[key]} target="_blank" rel="noopener noreferrer" className="break-all text-brand underline dark:text-primary">
                        {item[key]}
                      </a>
                    ) : (
                      showValue(item[key])
                    )}
                  </dd>
                </div>
              ))}
          </dl>

          {tab.note && <p className="text-xs text-muted">{tab.note}</p>}

          {/* Screening */}
          {item.status === 'processing' && (
            <p className="rounded-xl bg-soft p-3 text-sm dark:bg-deep">⏳ The AI is screening this application…</p>
          )}
          {item.status === 'error' && (
            <p className="rounded-xl bg-[#FDECEA] p-3 text-sm text-[#C0392B]">
              ⚠️ Couldn't be screened automatically{item.error ? ` (${item.error})` : ''}. Please review this one by hand.
            </p>
          )}
          {item.evaluation?.fit_score !== undefined && (
            <div className="flex flex-col gap-2 rounded-xl bg-soft p-4 text-sm dark:bg-deep">
              <strong className="text-base">AI suggestion: {item.evaluation.fit_score}/100</strong>
              {item.evaluation.summary && <p className="text-muted">{item.evaluation.summary}</p>}
              {[
                ['Strengths', item.evaluation.strengths],
                ['Concerns', item.evaluation.concerns || item.evaluation.weaknesses],
                ['Ask about in the interview', item.evaluation.interview_focus],
              ]
                .filter(([, list]) => list && list.length)
                .map(([label, list]) => (
                  <div key={label}>
                    <strong>{label}</strong>
                    <ul className="list-disc pl-5 text-muted">
                      {list.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  </div>
                ))}
            </div>
          )}
          {status === 'not-a-fit' && item.declineDueAt && !item.declineSentAt && (
            <p className="rounded-xl bg-[#FFF4B8] p-3 text-sm text-ink">
              A polite decline email will be sent on <strong>{formatDate(item.declineDueAt)}</strong>. To stop it, mark this
              applicant as Shortlisted or Invited before then.
            </p>
          )}
          {status === 'invite-pending' && item.inviteDueAt && !item.inviteSentAt && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl bg-[#E8F6EE] p-3 text-sm text-ink">
              <span>
                The interview invite will be sent on <strong>{formatDate(item.inviteDueAt)}</strong>. To cancel it, mark this
                applicant as Shortlisted or Not a fit.
              </span>
              <button
                type="button"
                onClick={sendInviteNow}
                disabled={busy}
                className="rounded-full bg-[#1E8A4C] px-4 py-1.5 font-bold text-white"
              >
                Send now
              </button>
            </div>
          )}
          {item.inviteSentAt && <p className="text-sm text-[#1E8A4C]">✉️ Interview invite sent {formatDate(item.inviteSentAt)}</p>}
          {item.declineSentAt && <p className="text-sm text-muted">✉️ Decline email sent {formatDate(item.declineSentAt)}</p>}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {wa && (
              <a
                href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hello${firstName ? ` ${firstName}` : ''}, this is CuriousLab Academy. `)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white no-underline"
              >
                <MessageCircle size={16} aria-hidden="true" /> WhatsApp
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="flex items-center gap-1.5 rounded-full border-2 border-line px-4 py-2 text-sm font-bold text-text no-underline">
                <Mail size={16} aria-hidden="true" /> Email
              </a>
            )}
            {(item.resumePath || item.resumeURL) && (
              <button type="button" onClick={openCv} className="flex items-center gap-1.5 rounded-full border-2 border-line px-4 py-2 text-sm font-bold">
                <Download size={16} aria-hidden="true" /> Download CV
              </button>
            )}

            <span className="ml-auto flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold" title="Invite pending and Not a fit send an email within 30 minutes. Invited and Declined are labels only.">
                Mark as:
              </span>
              {tab.statuses.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  disabled={busy || s.id === status}
                  onClick={() => setStatus(s.id)}
                  className={`rounded-full px-3 py-1.5 text-sm font-bold transition disabled:cursor-default ${
                    s.id === status ? `${s.tone} ring-2 ring-brand` : 'border-2 border-line hover:border-brand'
                  }`}
                >
                  {s.label}
                </button>
              ))}
              <button
                type="button"
                onClick={remove}
                disabled={busy}
                aria-label="Delete"
                className="rounded-full p-2 text-[#C0392B] hover:bg-[#FDECEA]"
              >
                <Trash2 size={18} aria-hidden="true" />
              </button>
            </span>
          </div>
        </div>
      )}
    </li>
  );
};

// ---------- Page ----------
const AdminDashboard = () => {
  const [data, setData] = useState({}); // { tabId: [items] }
  const [errors, setErrors] = useState({});
  const [active, setActive] = useState('bookings');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [appFilters, setAppFilters] = useState({ role: '', subject: '', age: '', curriculum: '' });
  const [sortBy, setSortBy] = useState('newest'); // applicants: 'newest' | 'score'

  // Live updates for every collection
  useEffect(() => {
    const unsubs = TABS.map((tab) =>
      onSnapshot(
        collection(db, tab.path),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          items.sort((a, b) => (toDate(b[tab.dateField])?.getTime() || 0) - (toDate(a[tab.dateField])?.getTime() || 0));
          setData((prev) => ({ ...prev, [tab.id]: items }));
          setErrors((prev) => ({ ...prev, [tab.id]: '' }));
        },
        (err) => {
          console.error(`Loading ${tab.label} failed:`, err);
          setErrors((prev) => ({
            ...prev,
            [tab.id]: err.code === 'permission-denied' ? "You don't have permission to see these. Log in with the owner account." : err.message,
          }));
          setData((prev) => ({ ...prev, [tab.id]: [] }));
        }
      )
    );
    return () => unsubs.forEach((u) => u());
  }, []);

  const tab = TABS.find((t) => t.id === active);
  const items = data[active];
  const loading = items === undefined;

  const shown = useMemo(() => {
    if (!items) return [];
    const q = search.trim().toLowerCase();
    const list = items.filter((item) => {
      if (statusFilter && statusOf(tab, item) !== statusFilter) return false;
      if (q && !JSON.stringify(item).toLowerCase().includes(q)) return false;
      if (tab.id === 'applicants') {
        if (appFilters.role && (item.position || item.roleTitle) !== appFilters.role) return false;
        if (appFilters.subject && !(item.subjects || []).includes(appFilters.subject)) return false;
        if (appFilters.age && !(item.ages || []).includes(appFilters.age)) return false;
        if (appFilters.curriculum && !(item.curricula || []).includes(appFilters.curriculum)) return false;
      }
      return true;
    });
    if (tab.id === 'applicants' && sortBy === 'score') {
      return [...list].sort((a, b) => (b.evaluation?.fit_score ?? -1) - (a.evaluation?.fit_score ?? -1));
    }
    return list;
  }, [items, search, statusFilter, appFilters, tab, sortBy]);

  const switchTab = (id) => {
    setActive(id);
    setSearch('');
    setStatusFilter('');
  };

  return (
    <div className="min-h-screen bg-[#F6F9FD] px-4 py-10 font-sans text-text sm:px-6 dark:bg-bg">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-4xl font-extrabold">Admin dashboard</h1>
        <p className="mb-6 text-muted">Everything families, schools and applicants send through the website.</p>

        {/* Tabs */}
        <div role="tablist" className="mb-5 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const newCount = (data[t.id] || []).filter((i) => statusOf(t, i) === (t.newStatus || 'new')).length;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active === t.id}
                onClick={() => switchTab(t.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 font-bold transition ${
                  active === t.id ? 'bg-brand text-white' : 'border-2 border-line bg-card-bg hover:border-brand'
                }`}
              >
                {t.label}
                {newCount > 0 && (
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-extrabold text-ink">
                    {newCount} {t.custom === 'members' ? 'to confirm' : 'new'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search and filters */}
        <div className="mb-5 flex flex-col gap-4 rounded-2xl bg-card-bg p-4">
          <label className="relative block">
            <span className="sr-only">Search {tab.label}</span>
            <Search size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${tab.label.toLowerCase()} by name, email, phone, subject…`}
              className="w-full rounded-full border-2 border-line bg-bg py-3 pr-4 pl-11 outline-none focus:border-brand"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold">Status:</span>
            {[{ id: '', label: 'All' }, ...tab.statuses].map((s) => (
              <button
                key={s.id || 'all'}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`rounded-full px-3 py-1.5 text-sm font-bold ${
                  statusFilter === s.id ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'border-2 border-line'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {tab.id === 'applicants' && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <label className="flex flex-col gap-1 text-sm font-bold">
                Sort by
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border-2 border-line bg-bg px-3 py-2 font-medium text-text outline-none focus:border-brand"
                >
                  <option value="newest">Newest first</option>
                  <option value="score">Highest score</option>
                </select>
              </label>
              <Select label="Role" value={appFilters.role} onChange={(v) => setAppFilters((f) => ({ ...f, role: v }))} options={ROLES.map((r) => r.title)} />
              <Select label="Subject" value={appFilters.subject} onChange={(v) => setAppFilters((f) => ({ ...f, subject: v }))} options={SUBJECTS} />
              <Select label="Age group" value={appFilters.age} onChange={(v) => setAppFilters((f) => ({ ...f, age: v }))} options={AGES} />
              <Select label="Curriculum" value={appFilters.curriculum} onChange={(v) => setAppFilters((f) => ({ ...f, curriculum: v }))} options={CURRICULA} />
            </div>
          )}
        </div>

        {/* List */}
        {errors[active] && (
          <p role="alert" className="mb-4 rounded-xl bg-[#FDECEA] p-4 font-semibold text-[#C0392B]">
            {errors[active]}
          </p>
        )}

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-muted">
            <Loader className="animate-spin" size={20} aria-hidden="true" /> Loading…
          </div>
        ) : shown.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-card-bg py-16 text-muted">
            <Inbox size={36} aria-hidden="true" />
            {items.length === 0 ? `No ${tab.label.toLowerCase()} yet.` : 'Nothing matches your search or filters.'}
          </div>
        ) : (
          <>
            <p className="mb-2 text-sm text-muted">
              Showing {shown.length} of {items.length}
            </p>
            <ul className="flex flex-col gap-3">
              {shown.map((item) =>
                tab.custom === 'members' ? (
                  <MemberCard key={item.id} tab={tab} item={item} />
                ) : (
                  <ItemCard key={item.id} tab={tab} item={item} />
                )
              )}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

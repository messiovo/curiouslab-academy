// src/pages/AccountPage.jsx
// A parent's account (route: /account): membership status, children, links to the Playground and Lab,
// and how to pay. Payment happens outside the site (Paystack link or transfer); Mercy then marks it paid.

import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { CheckCircle2, Clock, Lock, MessageCircle, CreditCard } from 'lucide-react';
import { useMembership } from '../context/MembershipContext';
import { logout } from '../auth/authService';
import { LINKS } from '../data/siteLinks';
import { CLUB_PRICE, KIND_LABELS, formatDay } from '../utils/membership';

const AccountPage = () => {
  const { user, profile, children, membership, loading } = useMembership();

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center text-muted">Loading your account…</div>;
  if (!user) return <Navigate to="/login?next=/account" replace />;

  const active = membership.access === 'active';
  const name = profile?.name || user.displayName || '';
  const kidsLine = children.map((c) => c.name).filter(Boolean).join(' and ') || 'your child';

  const waText = encodeURIComponent(
    `Hello CuriousLab! I'd like to pay for Science Club membership. My account email is ${user.email}.`
  );
  const waHref = `https://wa.me/${LINKS.whatsappNumber}?text=${waText}`;

  // Membership card content
  let icon = <Lock size={28} aria-hidden="true" />;
  let tone = 'bg-line text-text';
  let message = 'Your account is ready. Join the Science Club to unlock every Science Playground and Virtual Lab unit.';
  if (membership.kind === 'tutoring') {
    icon = <CheckCircle2 size={28} aria-hidden="true" />;
    tone = 'bg-[#E8F6EE] text-[#1E8A4C]';
    message = `As a one-on-one student, ${kidsLine} can use every unit in the Science Playground and Virtual Lab.`;
  } else if (membership.kind === 'free') {
    icon = <CheckCircle2 size={28} aria-hidden="true" />;
    tone = 'bg-[#E8F6EE] text-[#1E8A4C]';
    message = `Live Saturday classes are free until ${formatDay(new Date(membership.until.getTime() - 1))}. Playground Unit 1 and the Virtual Microscope are free to explore now. Pay ${CLUB_PRICE} to unlock every unit and keep your place after March.`;
  } else if (membership.kind === 'paid') {
    icon = <CheckCircle2 size={28} aria-hidden="true" />;
    tone = 'bg-[#E8F6EE] text-[#1E8A4C]';
    message = `Paid until ${formatDay(membership.until)}. Thank you!`;
  } else if (membership.kind === 'awaiting-payment') {
    icon = <Clock size={28} aria-hidden="true" />;
    tone = 'bg-[#FFF4B8] text-ink';
    message = `Your place is saved. Pay for the first month (${CLUB_PRICE}) and we'll unlock everything as soon as it's confirmed, usually within a day.`;
  } else if (membership.kind === 'expired') {
    icon = <Clock size={28} aria-hidden="true" />;
    tone = 'bg-[#FDECEA] text-[#C0392B]';
    message = `Your membership ended on ${formatDay(membership.until)}. Pay ${CLUB_PRICE} to continue and we'll unlock everything again.`;
  }

  const showPay = ['free', 'paid', 'awaiting-payment', 'expired'].includes(membership.kind);

  return (
    <div className="bg-soft px-6 py-12 font-sans text-text md:py-16 dark:bg-deep">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <div>
          <span className="text-xs font-extrabold tracking-[0.12em] text-brand dark:text-primary">MY ACCOUNT</span>
          <h1 className="mt-1 font-display text-4xl font-extrabold">Hello{name ? `, ${name.split(' ')[0]}` : ''}!</h1>
          <p className="text-muted">Signed in as {user.email}</p>
        </div>

        {/* Membership */}
        <section className="flex flex-col gap-4 rounded-[28px] bg-card-bg p-6 md:p-8">
          <h2 className="font-display text-2xl font-extrabold">Membership</h2>
          <div className={`flex items-start gap-3 rounded-2xl p-4 ${tone}`}>
            {icon}
            <div>
              <strong className="block text-lg">{KIND_LABELS[membership.kind]}</strong>
              <p className="leading-relaxed">{message}</p>
            </div>
          </div>

          {showPay && (
            <div className="flex flex-wrap gap-3">
              {LINKS.clubPayment ? (
                <a
                  href={LINKS.clubPayment}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-extrabold text-ink no-underline"
                >
                  <CreditCard size={18} aria-hidden="true" /> Pay {CLUB_PRICE}
                </a>
              ) : null}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border-2 border-line px-6 py-3 font-bold text-text no-underline"
              >
                <MessageCircle size={18} aria-hidden="true" /> {LINKS.clubPayment ? 'Questions? WhatsApp us' : 'Pay by transfer: WhatsApp us'}
              </a>
            </div>
          )}
          {showPay && (
            <p className="text-sm text-muted">
              After paying, your membership is updated here within a day. Use the same email as this account ({user.email}).
            </p>
          )}
        </section>

        {/* Learning */}
        <section className="flex flex-col gap-4 rounded-[28px] bg-card-bg p-6 md:p-8">
          <h2 className="font-display text-2xl font-extrabold">Learning</h2>
          {children.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {children.map((c) => (
                <li key={`${c.name}-${c.age}`} className="rounded-full bg-soft px-4 py-2 font-bold dark:bg-deep">
                  {c.name}{c.age ? `, ${c.age}` : ''}{c.level ? ` · ${c.level}` : ''}
                </li>
              ))}
            </ul>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <Link to="/science-playground" className="rounded-2xl border-2 border-line p-5 font-bold text-text no-underline hover:border-brand">
              🎮 Science Playground <span className="block text-sm font-medium text-muted">Ages 6–8</span>
            </Link>
            <Link to="/virtual-science-lab" className="rounded-2xl border-2 border-line p-5 font-bold text-text no-underline hover:border-brand">
              🔬 Virtual Science Lab <span className="block text-sm font-medium text-muted">Ages 9–11</span>
            </Link>
          </div>
          {!active && <p className="text-sm text-muted">Playground Unit 1 and the Virtual Microscope are free for everyone. The rest unlock with a paid membership.</p>}
          {membership.kind === 'none' && (
            <Link to={LINKS.joinClub} className="self-start rounded-full bg-brand px-6 py-3 font-bold text-white no-underline">
              Join the Science Club
            </Link>
          )}
        </section>

        <button type="button" onClick={logout} className="self-start font-bold text-brand underline dark:text-primary">
          Log out
        </button>
      </div>
    </div>
  );
};

export default AccountPage;

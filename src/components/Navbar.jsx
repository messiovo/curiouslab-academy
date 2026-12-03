// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import SmartLink from './SmartLink';
import { LINKS } from '../data/siteLinks';
import { logout } from '../auth/authService';
import { useMembership } from '../context/MembershipContext';

import logoLight from '../assets/images/logo-light.svg';
import logoDark from '../assets/images/logo-dark.svg';

// ---- Menu data -------------------------------------------------------------

const hubLinks = [
  { title: 'Science Club', desc: 'Live classes, investigations and community', href: LINKS.scienceClub },
  { title: 'Free Virtual Microscope', desc: 'Explore specimens. No sign-up.', href: LINKS.microscope },
  { title: 'For Schools', desc: 'STEM programmes and partnerships', href: LINKS.schools },
];

const freeLinks = [
  { title: 'Math Challenges', desc: 'Practice that goes with our YouTube math cartoons', href: LINKS.mathChallenges },
  { title: 'Watch on YouTube', desc: 'Place value, hundreds, tens and ones', href: LINKS.youtube },
];

const subjectGroups = [
  {
    heading: 'Tutoring (1:1)',
    links: [
      { title: 'Math', href: LINKS.mathTutoring },
      { title: 'Science', href: LINKS.science },
      { title: 'General Knowledge', href: LINKS.generalKnowledge },
      { title: 'English Express', href: LINKS.englishExpress },
    ],
  },
  {
    heading: 'Skills',
    links: [
      { title: 'Coding: Scratch', href: LINKS.coding },
      { title: 'Ms. Abacus', href: LINKS.msAbacus },
      { title: 'Other classes', href: LINKS.otherClasses },
    ],
  },
  {
    heading: 'Exam prep',
    links: [
      { title: 'SAT Math', href: `${LINKS.examPrep}#sat-math` },
      { title: 'GCSE Science', href: LINKS.gcseScience },
      { title: 'Canada & US tests', href: LINKS.examPrep },
      { title: 'Nigerian exams', href: `${LINKS.examPrep}#ng-exams` },
    ],
  },
];

const plainLinks = [
  { title: 'Curriculum', href: LINKS.curriculum },
  { title: 'About', href: LINKS.about },
  { title: 'Contact', href: LINKS.contact },
];

const mobileMenuVariants = {
  open: { opacity: 1, y: 0, transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
  closed: { opacity: 0, y: '-20px', transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const menuItemVariants = {
  open: { y: 0, opacity: 1, transition: { ease: 'easeOut' } },
  closed: { y: 20, opacity: 0, transition: { ease: 'easeIn' } },
};

// ---- Dark mode that remembers the choice -----------------------------------

const getInitialDark = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
  } catch (e) {
    /* storage blocked: fall through */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
};

// ---- Component -------------------------------------------------------------

const navLinkClass =
  'rounded-md px-3 py-2 font-semibold text-text transition-colors hover:text-brand dark:hover:text-secondary';

const Navbar = ({ user }) => {
  // Families who have joined (or 1:1 students with access) don't need the Join button
  const { membership } = useMembership();
  const joined = Boolean(user) && membership.kind !== 'none';

  const handleLogout = async () => {
    await logout();
    setIsMobileMenuOpen(false);
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(getInitialDark);
  const [openMenu, setOpenMenu] = useState(null); // 'hub' | 'free' | 'subjects' | null
  const menusRef = useRef(null);
  const location = useLocation();

  // Apply and remember the theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    try {
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    } catch (e) {
      /* ignore */
    }
  }, [isDarkMode]);

  // Close menus when clicking outside or pressing Escape
  useEffect(() => {
    const onClick = (e) => {
      if (menusRef.current && !menusRef.current.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Close everything when the page changes
  useEffect(() => {
    setOpenMenu(null);
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const toggleMenu = (name) => setOpenMenu((current) => (current === name ? null : name));

  const dropdownMotion = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
    transition: { duration: 0.18 },
  };

  return (
    <header className="sticky top-0 z-50 bg-bg font-sans text-text shadow-md">
      {/* Announcement bar */}
      <div className="bg-secondary px-6 py-2.5 text-center text-sm font-semibold text-ink md:text-base">
        The CuriousLab Science Club opens in March 2027. Join free for the whole of March. Families in
        Nigeria &amp; the UK.{' '}
        <SmartLink to="/#club" className="underline">
          See the offer
        </SmartLink>
      </div>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src={logoLight} alt="CuriousLab Academy" className="block h-8 dark:hidden" />
          <img src={logoDark} alt="CuriousLab Academy" className="hidden h-8 dark:block" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden flex-grow lg:block" aria-label="Main">
          <ul className="flex items-center gap-1" ref={menusRef}>
            {/* Science Hub dropdown */}
            <li className="relative">
              <button
                onClick={() => toggleMenu('hub')}
                aria-expanded={openMenu === 'hub'}
                className={`${navLinkClass} flex items-center gap-1`}
              >
                Science Hub
                <ChevronDown size={16} className={`transition-transform ${openMenu === 'hub' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openMenu === 'hub' && (
                  <motion.div
                    {...dropdownMotion}
                    className="absolute left-0 mt-3 w-96 rounded-2xl border border-line bg-bg p-2 shadow-xl"
                  >
                    {hubLinks.map((link) => (
                      <SmartLink
                        key={link.title}
                        to={link.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-4 py-3 transition-colors hover:bg-soft"
                      >
                        <strong className="flex items-center gap-2">
                          {link.title}
                          {link.soon && (
                            <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold text-ink">
                              Coming soon
                            </span>
                          )}
                        </strong>
                        <span className="text-sm text-muted">{link.desc}</span>
                      </SmartLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Free dropdown */}
            <li className="relative">
              <button
                onClick={() => toggleMenu('free')}
                aria-expanded={openMenu === 'free'}
                className={`${navLinkClass} flex items-center gap-1`}
              >
                Free
                <ChevronDown size={16} className={`transition-transform ${openMenu === 'free' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openMenu === 'free' && (
                  <motion.div
                    {...dropdownMotion}
                    className="absolute left-0 mt-3 w-80 rounded-2xl border border-line bg-bg p-2 shadow-xl"
                  >
                    {freeLinks.map((link) => (
                      <SmartLink
                        key={link.title}
                        to={link.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-4 py-3 transition-colors hover:bg-soft"
                      >
                        <strong className="block">{link.title}</strong>
                        <span className="text-sm text-muted">{link.desc}</span>
                      </SmartLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Subjects dropdown */}
            <li className="relative">
              <button
                onClick={() => toggleMenu('subjects')}
                aria-expanded={openMenu === 'subjects'}
                className={`${navLinkClass} flex items-center gap-1`}
              >
                Subjects
                <ChevronDown size={16} className={`transition-transform ${openMenu === 'subjects' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openMenu === 'subjects' && (
                  <motion.div
                    {...dropdownMotion}
                    className="absolute left-0 mt-3 grid w-[720px] grid-cols-3 gap-4 rounded-2xl border border-line bg-bg p-5 shadow-xl"
                  >
                    {subjectGroups.map((group) => (
                      <div key={group.heading} className="flex flex-col gap-1">
                        <span className="px-3 pb-1 text-xs font-bold tracking-wider text-brand uppercase dark:text-primary">
                          {group.heading}
                        </span>
                        {group.links.map((link) => (
                          <SmartLink
                            key={link.title}
                            to={link.href}
                            onClick={() => setOpenMenu(null)}
                            className="rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-soft"
                          >
                            {link.title}
                          </SmartLink>
                        ))}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {plainLinks.map((link) => (
              <li key={link.title}>
                <SmartLink to={link.href} className={navLinkClass}>
                  {link.title}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDarkMode((d) => !d)}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full p-2.5 hover:bg-black/10 dark:hover:bg-white/10"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {user ? (
            <SmartLink to={LINKS.account} className={`${navLinkClass} hidden lg:block`}>
              My account
            </SmartLink>
          ) : (
            <SmartLink to={LINKS.login} className={`${navLinkClass} hidden lg:block`}>
              Log in
            </SmartLink>
          )}
          {!joined && (
            <SmartLink
              to={LINKS.joinClub}
              className="hidden rounded-full bg-brand px-5 py-2.5 font-bold text-white transition hover:opacity-90 sm:block"
            >
              Join free in March
            </SmartLink>
          )}
          <button
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="p-2 lg:hidden"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            className="absolute top-full left-0 max-h-[80vh] w-full overflow-y-auto border-t border-line bg-bg shadow-lg lg:hidden"
          >
            <nav className="p-6" aria-label="Mobile">
              <ul className="flex flex-col gap-5">
                <motion.li variants={menuItemVariants}>
                  <span className="text-xs font-bold tracking-wider text-muted uppercase">Science Hub</span>
                  <ul className="mt-3 flex flex-col gap-3 border-l-2 border-line pl-4">
                    {hubLinks.map((link) => (
                      <li key={link.title}>
                        <SmartLink to={link.href} className="flex items-center gap-2 font-semibold">
                          {link.title}
                          {link.soon && (
                            <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold text-ink">
                              Coming soon
                            </span>
                          )}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </motion.li>

                <motion.li variants={menuItemVariants}>
                  <span className="text-xs font-bold tracking-wider text-muted uppercase">Free</span>
                  <ul className="mt-3 flex flex-col gap-3 border-l-2 border-line pl-4">
                    {freeLinks.map((link) => (
                      <li key={link.title}>
                        <SmartLink to={link.href} className="block font-semibold">
                          {link.title}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </motion.li>

                {subjectGroups.map((group) => (
                  <motion.li key={group.heading} variants={menuItemVariants}>
                    <span className="text-xs font-bold tracking-wider text-muted uppercase">{group.heading}</span>
                    <ul className="mt-3 flex flex-col gap-3 border-l-2 border-line pl-4">
                      {group.links.map((link) => (
                        <li key={link.title}>
                          <SmartLink to={link.href} className="block font-semibold">
                            {link.title}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                ))}

                {plainLinks.map((link) => (
                  <motion.li key={link.title} variants={menuItemVariants}>
                    <SmartLink to={link.href} className="block text-lg font-bold">
                      {link.title}
                    </SmartLink>
                  </motion.li>
                ))}

                <motion.li variants={menuItemVariants} className="flex flex-col gap-3 pt-2">
                  {!joined && (
                    <SmartLink
                      to={LINKS.joinClub}
                      className="block rounded-full bg-brand py-3 text-center font-bold text-white"
                    >
                      Join free in March
                    </SmartLink>
                  )}
                  {user ? (
                    <>
                      <SmartLink to={LINKS.account} className="block py-2 text-center font-semibold">
                        My account
                      </SmartLink>
                      <button type="button" onClick={handleLogout} className="block w-full py-2 text-center font-semibold">
                        Log out
                      </button>
                    </>
                  ) : (
                    <SmartLink to={LINKS.login} className="block py-2 text-center font-semibold">
                      Log in
                    </SmartLink>
                  )}
                </motion.li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

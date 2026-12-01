// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone } from 'lucide-react';
import SmartLink from './SmartLink';
import { LINKS } from '../data/siteLinks';

// The footer background is always navy, so it always uses the light-on-dark logo.
import logoDark from '../assets/images/logo-dark.svg';

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TiktokIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.528V6.79a4.831 4.831 0 0 1-3.77-1.104l.001.003z" />
  </svg>
);

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61576976462758', icon: <Facebook size={20} /> },
  { label: 'X (Twitter)', href: 'https://x.com/curiousLabKids', icon: <XIcon /> },
  { label: 'Instagram', href: 'https://www.instagram.com/curiouslab_academy/', icon: <Instagram size={20} /> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@curiouslabacademy', icon: <TiktokIcon /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/107929771/', icon: <Linkedin size={20} /> },
  { label: 'YouTube', href: LINKS.youtube, icon: <Youtube size={20} /> },
];

const columns = [
  {
    heading: 'About',
    links: [
      { title: 'Our story', href: LINKS.about },
      { title: 'Our teachers', href: LINKS.teachers },
      { title: 'Careers', href: LINKS.careers },
      { title: 'Contact us', href: LINKS.contact },
      { title: 'FAQ', href: LINKS.faq },
    ],
  },
  {
    heading: 'Learn',
    links: [
      { title: 'Science Club', href: LINKS.scienceClub },
      { title: 'One-on-one tutoring', href: LINKS.tutoring },
      { title: 'GCSE Science', href: LINKS.gcseScience },
      { title: 'English Express', href: LINKS.englishExpress },
      { title: 'Ms. Abacus', href: LINKS.msAbacus },
      { title: 'Other classes (Bible & more)', href: LINKS.otherClasses },
    ],
  },
  {
    heading: 'Free',
    links: [
      { title: 'Virtual microscope', href: LINKS.microscope },
      { title: 'Math challenges', href: LINKS.mathChallenges },
      { title: 'Watch on YouTube', href: LINKS.youtube },
      { title: 'For Schools', href: LINKS.schools },
    ],
  },
  {
    heading: 'Support',
    links: [
      { title: 'Child safety', href: LINKS.childSafety },
      { title: 'Privacy policy', href: LINKS.privacy },
      { title: 'Terms of service', href: LINKS.terms },
    ],
  },
];

const Footer = () => (
  <footer className="bg-deep px-6 pt-16 pb-8 font-sans text-white">
    <div className="mx-auto flex max-w-7xl flex-col gap-12">
      <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        {/* Brand + contact */}
        <div className="flex flex-col gap-4 md:col-span-3 lg:col-span-1">
          <Link to="/">
            <img src={logoDark} alt="CuriousLab Academy" className="h-8" />
          </Link>
          <p className="text-sm leading-relaxed text-white/80">
            Real science, live teachers and lessons built around your child's curriculum.
          </p>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <SmartLink
                key={s.label}
                to={s.href}
                aria-label={s.label}
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-white/20 hover:text-secondary"
              >
                {s.icon}
              </SmartLink>
            ))}
          </div>
          <div className="space-y-2 text-sm text-white/80">
            <a href="mailto:mercy@curiouslabacademy.com" className="flex items-center gap-2 hover:text-secondary">
              <Mail size={16} aria-hidden="true" /> mercy@curiouslabacademy.com
            </a>
            <a href="tel:+2348153010297" className="flex items-center gap-2 hover:text-secondary">
              <Phone size={16} aria-hidden="true" /> +234 815-301-0297
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <h3 className="mb-4 text-lg font-bold">{col.heading}</h3>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.title}>
                  <SmartLink to={link.href} className="text-white/80 transition-colors hover:text-secondary">
                    {link.title}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/70">
        <p>&copy; {new Date().getFullYear()} CuriousLab Ltd. All rights reserved.</p>
        <p>Every class is led by an interviewed, reference-checked CuriousLab teacher.</p>
      </div>
    </div>
  </footer>
);

export default Footer;

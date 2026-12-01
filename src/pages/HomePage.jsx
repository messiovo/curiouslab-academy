// src/pages/HomePage.jsx

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import HomeHero from '../components/home/HomeHero';
import TrustStrip from '../components/home/TrustStrip';
import PathChooser from '../components/home/PathChooser';
import WhyChoose from '../components/home/WhyChoose';
import ScienceClubSection from '../components/home/ScienceClubSection';
import MicroscopeTeaser from '../components/home/MicroscopeTeaser';
import ProgramCards from '../components/home/ProgramCards';
import TeachersSection from '../components/home/TeachersSection';
import ReviewsSlider from '../components/home/ReviewsSlider';
import CurriculumSection from '../components/home/CurriculumSection';
import HomeFaq from '../components/home/HomeFaq';
import FinalCta from '../components/home/FinalCta';

const HomePage = () => {
  const { hash } = useLocation();

  // Scroll to a section when the URL has a hash, e.g. /#curriculum or /#club
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <div className="bg-bg font-sans text-text">
      <HomeHero />
      <TrustStrip />
      <PathChooser />
      <WhyChoose />
      <ScienceClubSection />
      <MicroscopeTeaser />
      <ProgramCards />
      <TeachersSection />
      <ReviewsSlider />
      <CurriculumSection />
      <HomeFaq />
      <FinalCta />
    </div>
  );
};

export default HomePage;

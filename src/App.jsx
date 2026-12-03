import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useNavigate, Navigate, useParams } from 'react-router-dom';
import { db } from './firebase/firebase';
import { onAuthStateChange } from './auth/authService';
import { getUserProgress } from './auth/userProgress';
import { doc, getDoc } from 'firebase/firestore';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FreeResourcesPage from './pages/FreeResources';
import CareerPage from './pages/CareerPage';
import AbacusPage from './pages/AbacusPage';
import FaqPage from './pages/FaqPage';
import SciencePlaygroundPage from './pages/SciencePlaygroundPage';
import AbacusDashboard from './pages/AbacusDashboard';
import OneColumnNoFriends from './pages/OneColumnNoFriends';
import ComingSoon from './pages/ComingSoon';
import SubjectPage from './pages/SubjectPage';
import ExamPrepPage from './pages/ExamPrepPage';
import NotFoundPage from './pages/NotFoundPage';
import CurriculumPage from './pages/CurriculumPage';
import AdminDashboard from './pages/AdminDashboard';
import ScienceHub from './pages/ScienceHub';
import VirtualScienceLab from './pages/VirtualScienceLab';
import VirtualMicroscopePage from './pages/VirtualMicroscopePage';
import VirtualHeartRatePage from './pages/VirtualHeartRatePage';
import BookPage from './pages/BookPage';
import JoinClubPage from './pages/JoinClubPage';
import VirtualFoodWebPage from './pages/VirtualFoodWebPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import WhatsAppButton from './components/WhatsAppButton';
import OtherClassesPage from './pages/OtherClassesPage';
import VideosPage from './pages/VideosPage';
import ForSchoolsPage from './pages/ForSchoolsPage';
import RouteSeo from './components/RouteSeo';
import LoginPage from './pages/LoginPage';
import AccountPage from './pages/AccountPage';
import RequireLabAccess from './components/RequireLabAccess';
import { MembershipProvider } from './context/MembershipContext';

// Define the App ID (must match the ID used in your Firestore rules)
const APP_ID = 'curiouslab-academy';

// Small spinner, used only on pages that need the login check (admin, abacus progress)
const Loader = ({ text = 'Loading…' }) => (
  <div className="flex min-h-[60vh] items-center justify-center bg-bg">
    <div className="text-center">
      <div
        className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"
        style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
      />
      <p className="text-text/60">{text}</p>
    </div>
  </div>
);

// Waits for the login check before showing a page that needs to know who is signed in
const WaitForAuth = ({ loading, children }) => (loading ? <Loader /> : children);

// Old /courses/... addresses (still in Google from the old site) → the new pages
const OLD_COURSE_PAGES = {
  'science-explorers': '/science-hub',
  'math-wizards': '/subjects/math',
  'english-express': '/subjects/english',
  'abacus-math': '/abacus-learning',
  'coding-for-kids': '/subjects/coding',
  'ai-innovators': '/subjects/coding',
};
const OldCourseRedirect = () => {
  const { courseId } = useParams();
  return <Navigate to={OLD_COURSE_PAGES[courseId] || '/curriculum'} replace />;
};

// --- ProtectedRoute Component ---
const ProtectedRoute = ({ children, user, appOwnerId, loading, redirectPath = '/' }) => {
  const navigate = useNavigate();

  const isOwner = useMemo(() => {
    if (!user) return false;
    const signedInUid = user.uid ? user.uid.trim() : '';
    const ownerId = appOwnerId ? appOwnerId.trim() : '';
    return signedInUid === ownerId && ownerId !== 'ERROR' && ownerId !== 'OWNER_NOT_CONFIGURED';
  }, [user, appOwnerId]);

  useEffect(() => {
    // Only check once the login and owner checks have finished
    if (loading) return;
    if (!user) {
      // Not logged in: go to the login page, then come back here
      navigate('/login?next=/admin', { replace: true });
    } else if (!isOwner) {
      console.warn('Access Denied: signed in as', user.email, '(uid', user.uid + ') but the owner ID is', appOwnerId);
      navigate(redirectPath, { replace: true });
    }
  }, [loading, user, isOwner, appOwnerId, navigate, redirectPath]);

  if (loading) return <Loader text="Checking access…" />;
  return isOwner ? children : null;
};
// --- End ProtectedRoute Component ---

function App() {
  const [user, setUser] = useState(null);
  const [userProgress, setUserProgress] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Admin state
  const [appOwnerId, setAppOwnerId] = useState(null);
  const [ownerLoading, setOwnerLoading] = useState(true);

  // Login listener and owner ID run in the background.
  // Public pages show straight away (important for Google and for slow connections).
  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (signedInUser) => {
      setUser(signedInUser);

      if (signedInUser) {
        try {
          const progress = await getUserProgress(signedInUser.uid);
          setUserProgress(progress);
        } catch (error) {
          console.error('Failed to load user progress:', error);
          setUserProgress(null);
        }
      } else {
        setUserProgress(null);
      }

      setAuthLoading(false);
    });

    const fetchAppOwner = async () => {
      try {
        const ownerRef = doc(db, 'artifacts', APP_ID, 'metadata', 'owner');
        const ownerSnap = await getDoc(ownerRef);
        if (ownerSnap.exists()) {
          setAppOwnerId(ownerSnap.data().userId);
        } else {
          setAppOwnerId('OWNER_NOT_CONFIGURED');
          console.error('Owner metadata document does not exist! Admin access will be denied.');
        }
      } catch (error) {
        console.error('Error fetching app owner ID:', error);
        setAppOwnerId('ERROR');
      } finally {
        setOwnerLoading(false);
      }
    };

    fetchAppOwner();
    return () => unsubscribe();
  }, []);

  const refreshUserProgress = async () => {
    if (user) {
      try {
        const updatedProgress = await getUserProgress(user.uid);
        setUserProgress(updatedProgress);
      } catch (error) {
        console.error('Failed to refresh user progress:', error);
      }
    }
  };

  return (
    <MembershipProvider>
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar user={user} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/science-hub" element={<ScienceHub />} />
          <Route path="/science-playground" element={<SciencePlaygroundPage />} />
          <Route path="/virtual-science-lab" element={<VirtualScienceLab />} />
          <Route path="/virtual-science-lab/microscope" element={<VirtualMicroscopePage />} />
          <Route path="/virtual-science-lab/heart-rate" element={<RequireLabAccess><VirtualHeartRatePage /></RequireLabAccess>} />
          <Route path="/virtual-science-lab/food-web" element={<RequireLabAccess><VirtualFoodWebPage /></RequireLabAccess>} />
          <Route path="/free-resources" element={<FreeResourcesPage />} />
          <Route path="/subjects/:subjectId" element={<SubjectPage />} />
          <Route path="/exam-prep" element={<ExamPrepPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/join-science-club" element={<JoinClubPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/for-schools" element={<ForSchoolsPage />} />
          <Route path="/other-classes" element={<OtherClassesPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/careers" element={<CareerPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/login" element={<LoginPage user={user} />} />
          <Route path="/account" element={<AccountPage />} />

          {/* PROTECTED ADMIN ROUTE */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute user={user} appOwnerId={appOwnerId} loading={authLoading || ownerLoading}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* ABACUS LEARNING ROUTES */}
          <Route path="/abacus-learning" element={<AbacusDashboard />} />
          <Route
            path="/abacus/place-value"
            element={
              <WaitForAuth loading={authLoading}>
                <AbacusPage user={user} userProgress={userProgress} onProgressUpdate={refreshUserProgress} />
              </WaitForAuth>
            }
          />
          <Route
            path="/abacus/1-column-no-friends"
            element={
              <WaitForAuth loading={authLoading}>
                <OneColumnNoFriends user={user} userProgress={userProgress} onProgressUpdate={refreshUserProgress} />
              </WaitForAuth>
            }
          />
          <Route path="/abacus/mind-abacus" element={<ComingSoon title="Mind Abacus" />} />

          {/* Old addresses → new pages */}
          <Route path="/enroll" element={<Navigate to="/join-science-club" replace />} />
          <Route path="/courses" element={<Navigate to="/curriculum" replace />} />
          <Route path="/courses/:courseId" element={<OldCourseRedirect />} />

          {/* 404 Catch-all route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <RouteSeo />
    </div>
    </MembershipProvider>
  );
}

export default App;

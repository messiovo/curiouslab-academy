import {
  collection,
  doc,
  setDoc,
  serverTimestamp,
  query,
  where,
  onSnapshot,
  updateDoc,
  getDoc,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/firebase';

const APP_ID = 'curiouslab-academy';
const APPLICANTS = `artifacts/${APP_ID}/public/data/applicants`;

// Keep file names safe: letters, numbers, dots, dashes and underscores only
const safeName = (name) => name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80);

/**
 * Submit a new job application.
 * 1. Pick the new application's ID.
 * 2. Upload the CV as "<id>_<file name>" (anyone may upload; only the owner may read).
 * 3. Save the application with the CV's location (resumePath).
 * The owner's admin page turns resumePath into a download link when needed.
 */
export const submitApplication = async (formData, resumeFile) => {
  try {
    const docRef = doc(collection(db, APPLICANTS)); // new ID, nothing saved yet
    const applicantId = docRef.id;

    const fileName = `${applicantId}_${safeName(resumeFile.name)}`;
    const resumePath = `artifacts/${APP_ID}/resumes/${fileName}`;
    await uploadBytes(ref(storage, resumePath), resumeFile, { contentType: resumeFile.type });

    await setDoc(docRef, {
      ...formData,
      position: formData.roleTitle || formData.role || 'Not specified',
      status: 'pending',
      appliedAt: serverTimestamp(),
      resumeURL: null, // no public link: the owner opens CVs from the admin page
      resumeName: fileName,
      resumePath,
    });

    return { success: true, applicantId };
  } catch (error) {
    console.error('Application submission error:', error);
    throw new Error(`Failed to submit application: ${error.message}`);
  }
};

/**
 * Get a download link for an applicant's CV (owner only).
 * Works for new applications (resumePath) and old ones (resumeURL).
 */
export const getResumeLink = async (applicant) => {
  if (applicant.resumeURL) return applicant.resumeURL;
  if (!applicant.resumePath) return null;
  return getDownloadURL(ref(storage, applicant.resumePath));
};

/**
 * Subscribe to applicants (real-time updates). onError is called if reading fails.
 */
export const subscribeToApplicants = (callback, filters = {}, onError) => {
  let q = collection(db, APPLICANTS);
  if (filters.position) q = query(q, where('position', '==', filters.position));
  if (filters.status) q = query(q, where('status', '==', filters.status));

  return onSnapshot(
    q,
    (snapshot) => {
      const applicants = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      applicants.sort((a, b) => (b.appliedAt?.toMillis?.() || 0) - (a.appliedAt?.toMillis?.() || 0));
      callback(applicants);
    },
    (error) => {
      console.error('Error subscribing to applicants:', error);
      if (onError) onError(error);
    }
  );
};

/** Get a single applicant by ID */
export const getApplicant = async (applicantId) => {
  const snap = await getDoc(doc(db, APPLICANTS, applicantId));
  if (!snap.exists()) throw new Error('Applicant not found');
  return { id: snap.id, ...snap.data() };
};

/** Update applicant status (owner only) */
export const updateApplicantStatus = async (applicantId, newStatus) => {
  await updateDoc(doc(db, APPLICANTS, applicantId), { status: newStatus, updatedAt: serverTimestamp() });
  return { success: true };
};

/** Subscribe to a single applicant */
export const subscribeToApplicant = (applicantId, callback) =>
  onSnapshot(
    doc(db, APPLICANTS, applicantId),
    (d) => d.exists() && callback({ id: d.id, ...d.data() }),
    (error) => console.error('Error subscribing to applicant:', error)
  );

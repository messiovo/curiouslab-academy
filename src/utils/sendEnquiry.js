// src/utils/sendEnquiry.js
//
// Every form (Book, Join the Club, Contact) sends through here.
//
// 1. WhatsApp (works now): opens WhatsApp with the parent's details typed in.
//    The parent presses Send, and it arrives on your phone.
// 2. Firebase (later): when SAVE_TO_FIREBASE is true, each form is also saved
//    in Firestore (collections: bookings, clubMembers, messages).
//    Add the Firestore rules first, or saving will fail (WhatsApp still works).

import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { LINKS } from '../data/siteLinks';

export const SAVE_TO_FIREBASE = false; // ← set to true on Firebase day

// Turn { 'Child': 'Ada', 'Age': 9 } into "Child: Ada\nAge: 9"
const toLines = (fields) =>
  Object.entries(fields)
    .filter(([, v]) => v !== '' && v !== undefined && v !== null)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');

/**
 * title:      first line of the WhatsApp message, e.g. "New lesson booking"
 * fields:     what the parent filled in, as { Label: value }
 * collection: Firestore collection name, used when SAVE_TO_FIREBASE is true
 * data:       the raw form data to save in Firestore
 */
export const sendEnquiry = ({ title, fields, collection: col, data }) => {
  // Open WhatsApp straight away (must happen during the click, or phones block it)
  const text = `Hello CuriousLab! ${title}\n\n${toLines(fields)}`;
  window.open(`https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');

  // Save a copy in Firebase (when switched on). Failure here doesn't stop WhatsApp.
  if (SAVE_TO_FIREBASE && col) {
    addDoc(collection(db, col), { ...data, createdAt: serverTimestamp() }).catch((err) =>
      console.error(`Saving to ${col} failed:`, err)
    );
  }
};

// functions/index.js
// CuriousLab Academy: automatic applicant screening (2nd gen Cloud Functions).
//
// When someone applies on /careers:
//   1. They get a "we've received your application" email straight away.
//   2. Gemini reads their CV + form answers and scores them against THE ROLE THEY CHOSE.
//   3. Score 80+  → interview invite email goes out 24 HOURS later (decision: "invite-pending" → "invited")
//      Score 60–79 → marked "shortlisted" for Mercy to review       (no email)
//      Score < 60 → marked "not-a-fit"; a polite decline email goes out 2 DAYS later,
//                   unless Mercy changes the decision in /admin before then.
//   4. Applicants never see their score.
//
// Emails are sent through the installed "Trigger Email" extension (the "mail" collection).
//
// SETUP (once):
//   firebase functions:secrets:set GEMINI_API_KEY      ← paste your Gemini API key
// DEPLOY:
//   firebase deploy --only functions

const { onDocumentCreated, onDocumentUpdated, onDocumentWritten, onDocumentDeleted } = require('firebase-functions/v2/firestore');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { defineSecret } = require('firebase-functions/params');
const logger = require('firebase-functions/logger');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue, Timestamp } = require('firebase-admin/firestore');
const { getStorage } = require('firebase-admin/storage');
const { getAuth } = require('firebase-admin/auth');
const PDFParser = require('pdf2json');
const mammoth = require('mammoth');

initializeApp();
const db = getFirestore();

// ---------------------------------------------------------------------------
// SETTINGS: change these if needed
// ---------------------------------------------------------------------------

// Must match your Firestore database location: nam5 (US) → 'us-central1', eur3 (Europe) → 'europe-west1'.
// Check in Firebase Console → Firestore Database → the (default) database's "Location".
const REGION = 'europe-west1';

const INTERVIEW_LINK = 'https://calendly.com/messiovo/30min';
const ADMIN_EMAIL = 'mercy@curiouslabacademy.com'; // the daily summary goes here
const REPLY_TO = 'mercy@curiouslabacademy.com'; // where applicants' replies go

const INVITE_SCORE = 80; // 80+ → automatic interview invite
const SHORTLIST_SCORE = 60; // 60–79 → Mercy reviews; below 60 → decline after the delay
// Founding Science Club members (joining before this moment) get access free until it.
// Keep in step with CLUB_FREE_UNTIL in src/utils/membership.js
const CLUB_FREE_UNTIL = new Date('2027-04-01T00:00:00+01:00');

const INVITE_DELAY_HOURS = 24; // strong applicants get the invite this long after applying (time for Mercy to look)
const DECLINE_DELAY_HOURS = 48;

// Tried in order; if one isn't available for your key, the next is used.
const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.5-flash'];
const GEMINI_API_KEY = defineSecret('GEMINI_API_KEY');

const APP_ID = 'curiouslab-academy';
const APPLICANTS = `artifacts/${APP_ID}/public/data/applicants`;

const COMPANY = 'CuriousLab Academy';
const WEBSITE = 'https://curiouslabacademy.com';
const LOGO = `${WEBSITE}/logo.png`;
const BRAND = '#1E5BB0';

// ---------------------------------------------------------------------------
// What each role needs (used by the AI). Keep in step with src/data/careers.js
// ---------------------------------------------------------------------------
const JOBS = {
  teacher: {
    title: 'Online Teacher',
    description:
      'Part-time, remote teacher for children aged 5–16. Teaches live one-on-one and small-group lessons online ' +
      "(Google Classroom / Google Meet), following each child's school curriculum (UK, Nigerian, Canadian or US) " +
      'or CuriousLab programmes. Shares short progress updates with parents.',
    requirements: [
      'Strong subject knowledge in the subjects the applicant says they can teach',
      'Experience teaching or tutoring children (online experience is a plus)',
      'Clear, warm and patient communication with children and parents',
      'Familiarity with the UK, Nigerian, Canadian or US curriculum is a plus',
      'Reliable availability for the times they listed (evenings and weekends are valuable)',
      'Comfortable with online teaching tools (Google Classroom, Google Meet, Zoom)',
      'A recognised teaching qualification or relevant degree is a plus, not essential',
    ],
  },
  'admin-social': {
    title: 'Admin & Social Media Assistant',
    description:
      'Part-time, remote/hybrid role. Replies to parent enquiries on WhatsApp and email, helps schedule lessons, ' +
      'and grows CuriousLab on YouTube, TikTok, Instagram, Facebook, X and LinkedIn.',
    requirements: [
      'Experience managing social media accounts for a brand or business',
      'Can create graphics and short videos (Canva, CapCut or similar)',
      'Good written communication and customer service (parents, WhatsApp, email)',
      'Organised: can help with scheduling and simple admin',
      'Can record or edit voice-overs (a plus)',
      'Tracks results and reports what works (a plus)',
    ],
  },
};

// ---------------------------------------------------------------------------
// CV reading
// ---------------------------------------------------------------------------
const pdfText = (buffer) =>
  new Promise((resolve, reject) => {
    const parser = new PDFParser(null, 1);
    parser.on('pdfParser_dataError', (e) => reject(new Error(`PDF parsing failed: ${e.parserError}`)));
    parser.on('pdfParser_dataReady', () => resolve(parser.getRawTextContent().replace(/\s+/g, ' ').trim()));
    parser.parseBuffer(buffer);
  });

const docxText = async (buffer) => (await mammoth.extractRawText({ buffer })).value.replace(/\s+/g, ' ').trim();

const readCv = async (path) => {
  const file = getStorage().bucket().file(path);
  const [meta] = await file.getMetadata();
  const [buffer] = await file.download();
  const type = meta.contentType || '';
  if (type === 'application/pdf' || path.toLowerCase().endsWith('.pdf')) return pdfText(buffer);
  if (type.includes('wordprocessingml') || path.toLowerCase().endsWith('.docx')) return docxText(buffer);
  throw new Error(`Can't read this file type automatically (${type || 'unknown'}). Please review by hand.`);
};

// ---------------------------------------------------------------------------
// AI evaluation
// ---------------------------------------------------------------------------
const listOrNone = (v) => (Array.isArray(v) && v.length ? v.join(', ') : v || 'Not given');

async function evaluate(apiKey, job, applicant, cvText) {
  const system =
    `You are a fair, careful recruiter for ${COMPANY}, an online school for children. ` +
    `Evaluate the applicant ONLY on job-related evidence for the ${job.title} role. ` +
    'Ignore name, age, gender, religion, ethnicity, nationality, marital status, photos and anything not job-related. ' +
    'Do not reward buzzwords; look for concrete evidence. Respond with JSON only.';

  const prompt = `
ROLE: ${job.title}
${job.description}

REQUIREMENTS:
- ${job.requirements.join('\n- ')}

APPLICATION FORM ANSWERS:
Location: ${applicant.location || 'Not given'}
Experience: ${applicant.experience || 'Not given'}
Subjects they can teach: ${listOrNone(applicant.subjects)}
Ages they can teach: ${listOrNone(applicant.ages)}
Curricula they know: ${listOrNone(applicant.curricula)}
Availability: ${applicant.availability || 'Not given'}
Platforms managed: ${listOrNone(applicant.platforms)}
Tools used: ${listOrNone(applicant.tools)}
Portfolio: ${applicant.portfolio || 'Not given'}
Why they want to join: ${applicant.coverLetter || 'Not given'}

CV TEXT:
${cvText.slice(0, 15000)}
`;

  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          summary: { type: 'STRING' },
          strengths: { type: 'ARRAY', items: { type: 'STRING' } },
          concerns: { type: 'ARRAY', items: { type: 'STRING' } },
          fit_score: { type: 'INTEGER' },
          interview_focus: { type: 'ARRAY', items: { type: 'STRING' } },
        },
        required: ['summary', 'fit_score'],
      },
    },
  };

  let lastError;
  const tried = [];
  for (const model of GEMINI_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey.trim() },
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          const err = new Error(`Gemini ${model} ${res.status}: ${(await res.text()).slice(0, 300)}`);
          err.status = res.status;
          throw err;
        }
        const json = await res.json();
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error('Gemini returned no result');
        const result = JSON.parse(text);
        result.fit_score = Math.max(0, Math.min(100, Math.round(Number(result.fit_score) || 0)));
        result.model = model;
        return result;
      } catch (err) {
        lastError = err;
        if (attempt === 0) tried.push(`${model}: ${String(err.message).slice(0, 120)}`);
        // Key or model problem: no point retrying this model, try the next one
        if ([400, 401, 403, 404].includes(err.status)) break;
        await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
      }
    }
  }
  throw new Error(tried.length ? `No AI model worked. ${tried.join(' | ')}` : String(lastError?.message || lastError));
}

// ---------------------------------------------------------------------------
// Emails (sent by the Trigger Email extension via the "mail" collection)
// ---------------------------------------------------------------------------
const wrap = (content) => `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#EEF5FD;font-family:Arial,Helvetica,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0;"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;">
<tr><td style="background:${BRAND};padding:24px;text-align:center;">
<img src="${LOGO}" alt="${COMPANY}" width="56" style="vertical-align:middle;margin-right:8px;" />
<span style="color:#ffffff;font-size:22px;font-weight:bold;vertical-align:middle;">${COMPANY}</span></td></tr>
<tr><td style="padding:32px 28px;color:#14213D;font-size:16px;line-height:1.6;">${content}</td></tr>
<tr><td style="background:#F6F9FD;padding:20px;text-align:center;color:#6b7280;font-size:12px;line-height:1.6;">
${COMPANY} · Lagos, Nigeria · <a href="${WEBSITE}" style="color:${BRAND};">${WEBSITE.replace('https://', '')}</a><br/>
<a href="${WEBSITE}/privacy-policy" style="color:#6b7280;">Privacy Policy</a></td></tr>
</table></td></tr></table></body></html>`;

const button = (href, label) =>
  `<p style="text-align:center;margin:28px 0;"><a href="${href}" style="background:#FFDE21;color:#14213D;padding:14px 28px;border-radius:999px;text-decoration:none;font-weight:bold;display:inline-block;">${label}</a></p>`;

const firstName = (a) => (a.fullName || '').trim().split(/\s+/)[0] || 'there';

// Make anything a visitor typed safe to put inside an email
const esc = (v) =>
  String(Array.isArray(v) ? v.join(', ') : v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const first = (name) => esc((name || '').trim().split(/\s+/)[0] || 'there');

// "0706 648 9259" (Nigeria) → "2347066489259"
const waNumber = (phone) => {
  let d = String(phone || '').replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('0')) d = `234${d.slice(1)}`;
  return d.length >= 8 ? d : null;
};

const EMAILS = {
  received: (a, job) => ({
    subject: `We've received your application – ${COMPANY}`,
    html: wrap(`<h2 style="margin-top:0;color:${BRAND};">Thank you, ${firstName(a)}!</h2>
<p>We've received your application for the <strong>${job.title}</strong> role at ${COMPANY}.</p>
<p>We'll review it carefully and get back to you by email within a few days.</p>
<p>Warm regards,<br/><strong>The ${COMPANY} team</strong></p>`),
  }),
  invite: (a, job) => ({
    subject: `Interview invitation – ${COMPANY}`,
    html: wrap(`<h2 style="margin-top:0;color:${BRAND};">Great news, ${firstName(a)}!</h2>
<p>Thank you for applying for the <strong>${job.title}</strong> role. We'd love to invite you to an interview.</p>
<p>Please choose a time that suits you:</p>
${button(INTERVIEW_LINK, 'Book your interview')}
${a.role === 'teacher' ? '<p>After the interview, shortlisted teachers give a short trial lesson, so have a topic in mind you enjoy teaching.</p>' : '<p>After the interview, we may ask you to complete a short task, such as a sample post.</p>'}
<p>We look forward to meeting you.<br/><strong>The ${COMPANY} team</strong></p>`),
  }),
  decline: (a, job) => ({
    subject: `Your application – ${COMPANY}`,
    html: wrap(`<h2 style="margin-top:0;color:${BRAND};">Thank you, ${firstName(a)}</h2>
<p>Thank you for your interest in the <strong>${job.title}</strong> role at ${COMPANY}, and for the time you put into your application.</p>
<p>After reviewing it, we won't be moving forward with your application at this time. We'll keep your details on file for 12 months in case a more suitable role opens.</p>
<p style="font-size:14px;color:#4A5872;">We use an AI tool to help review applications. If you'd like a member of our team to look at your application again, simply reply to this email.</p>
<p>We wish you every success.<br/><strong>The ${COMPANY} team</strong></p>`),
  }),
};

const queueEmail = (to, { subject, html }, replyTo = REPLY_TO) =>
  to ? db.collection('mail').add({ to, replyTo: replyTo || REPLY_TO, message: { subject, html } }) : Promise.resolve();

// ---------------------------------------------------------------------------
// 1. Screen each new application
// ---------------------------------------------------------------------------
exports.screenApplicant = onDocumentCreated(
  {
    document: `${APPLICANTS}/{applicantId}`,
    region: REGION,
    secrets: [GEMINI_API_KEY],
    timeoutSeconds: 300,
    memory: '512MiB',
  },
  async (event) => {
    const snap = event.data;
    if (!snap) return;
    const ref = snap.ref;
    const a = snap.data();
    const job = JOBS[a.role] || JOBS.teacher;

    // 1. Acknowledge straight away
    await queueEmail(a.email, EMAILS.received(a, job));
    await ref.update({ status: 'processing', receivedEmailSent: true });

    try {
      // 2. Read the CV and evaluate
      const path = a.resumePath || (a.resumeName ? `artifacts/${APP_ID}/resumes/${a.resumeName}` : null);
      if (!path) throw new Error('No CV attached');
      const cvText = await readCv(path);
      if (!cvText) throw new Error('The CV appears to be empty or a scanned image');

      const evaluation = await evaluate(GEMINI_API_KEY.value(), job, a, cvText);
      const score = evaluation.fit_score;

      // 3. Decide
      const update = {
        evaluation,
        status: 'screened',
        screenedAt: FieldValue.serverTimestamp(),
      };

      if (score >= INVITE_SCORE && INVITE_LINK_READY()) {
        update.decision = 'invite-pending';
        update.inviteDueAt = Timestamp.fromMillis(Date.now() + INVITE_DELAY_HOURS * 3600 * 1000);
      } else if (score >= SHORTLIST_SCORE) {
        update.decision = 'shortlisted'; // also used for 80+ while the interview link isn't set yet
      } else {
        update.decision = 'not-a-fit';
        update.declineDueAt = Timestamp.fromMillis(Date.now() + DECLINE_DELAY_HOURS * 3600 * 1000);
      }

      await ref.update(update);
      logger.info(`Screened ${event.params.applicantId}: ${score} → ${update.decision}`);
    } catch (err) {
      logger.error(`Screening failed for ${event.params.applicantId}`, err);
      // Leave it as "new" so Mercy reviews it by hand
      await ref.update({ status: 'error', error: String(err.message || err).slice(0, 500) });
    }
  }
);

function INVITE_LINK_READY() {
  return INTERVIEW_LINK.startsWith('http');
}

// ---------------------------------------------------------------------------
// 2. Send delayed invites and declines (checked every 30 minutes)
//    Invites: applicants still "invite-pending" whose 24 hours have passed (or "Send now" in /admin).
//    Declines: applicants still "not-a-fit" whose 2 days have passed.
//    Change the decision in /admin before then and nothing is sent.
// ---------------------------------------------------------------------------
exports.sendPendingEmails = onSchedule({ schedule: 'every 30 minutes', region: REGION }, async () => {
  const now = Timestamp.now();

  const invites = await db.collection(APPLICANTS).where('inviteDueAt', '<=', now).get();
  for (const docSnap of invites.docs) {
    const a = docSnap.data();
    if (a.decision !== 'invite-pending' || a.inviteSentAt) continue;
    const job = JOBS[a.role] || JOBS.teacher;
    await queueEmail(a.email, EMAILS.invite(a, job));
    await docSnap.ref.update({ decision: 'invited', inviteSentAt: FieldValue.serverTimestamp() });
    logger.info(`Invite sent to ${docSnap.id}`);
  }

  const declines = await db.collection(APPLICANTS).where('declineDueAt', '<=', now).get();
  for (const docSnap of declines.docs) {
    const a = docSnap.data();
    if (a.decision !== 'not-a-fit' || a.declineSentAt) continue;
    const job = JOBS[a.role] || JOBS.teacher;
    await queueEmail(a.email, EMAILS.decline(a, job));
    await docSnap.ref.update({ decision: 'declined', declineSentAt: FieldValue.serverTimestamp() });
    logger.info(`Decline sent to ${docSnap.id}`);
  }
});

// ---------------------------------------------------------------------------
// 3. Confirmation emails: Science Club families and schools
//    (Lesson bookings and contact messages get their reply on WhatsApp instead.)
// ---------------------------------------------------------------------------
const signOff = `<p>Warm regards,<br/><strong>The ${COMPANY} team</strong></p>`;

// Join the Science Club (/join-science-club)
exports.onNewClubMember = onDocumentCreated({ document: 'clubMembers/{id}', region: REGION }, async (event) => {
  const m = event.data?.data();
  if (!m) return;
  const child = esc(m.childName || 'your child');
  const waitlist = m.status === 'waitlist';
  const freePeriod = Date.now() < CLUB_FREE_UNTIL.getTime();

  // Give the family's account its membership (only the server and Mercy can do this)
  if (m.uid && !waitlist) {
    const userRef = db.collection('users').doc(m.uid);
    const current = (await userRef.get()).data()?.membership || {};
    const membership = { club: true, joinedAt: FieldValue.serverTimestamp() };
    if (freePeriod) membership.freeUntil = Timestamp.fromDate(CLUB_FREE_UNTIL);
    else if (!current.paidUntil && !current.tutoringAccess) membership.awaitingPayment = true;
    await userRef.set({ membership }, { merge: true });
  }

  const html = waitlist
    ? `<h2 style="margin-top:0;color:${BRAND};">You're on the waiting list, ${first(m.parentName)}!</h2>
<p>Thank you for your interest in the CuriousLab Science Club for <strong>${child}</strong>.</p>
<p>The club opens first for families in Nigeria and the UK. We'll email you as soon as places open in <strong>${esc(m.country)}</strong>.</p>
<p>In the meantime, ${child} can try our free <a href="${WEBSITE}/virtual-science-lab/microscope" style="color:${BRAND};">virtual microscope</a>, or we can arrange one-on-one science lessons. Just reply to this email.</p>
${signOff}`
    : !freePeriod
    ? `<h2 style="margin-top:0;color:${BRAND};">Welcome to the Science Club, ${first(m.parentName)}!</h2>
<p>We've saved a place for <strong>${child}</strong>${m.level ? ` in ${esc(m.level)}` : ''}.</p>
<p>To start, pay for the first month from your account page. We'll unlock everything as soon as your payment is confirmed, usually within a day.</p>
${button(`${WEBSITE}/account`, 'Go to my account')}
<p>Live classes are every Saturday at 3:00 pm Nigeria time. We'll send the class link on WhatsApp.</p>
${signOff}`
    : `<h2 style="margin-top:0;color:${BRAND};">Welcome to the Science Club, ${first(m.parentName)}!</h2>
<p><strong>${child}</strong> has a place in the CuriousLab Science Club${m.level ? ` (${esc(m.level)})` : ''}.</p>
<ul>
<li><strong>When:</strong> live classes every Saturday, starting in March 2027</li>
<li><strong>Time:</strong> 3:00 pm Nigeria time (2:00 pm UK, or 3:00 pm UK once the clocks change on 28 March)</li>
<li><strong>Cost:</strong> live classes are free for the whole of March. After that, you choose whether to continue. Nothing is charged automatically.</li>
</ul>
<p>While you wait, ${child} can explore <strong>Unit 1 of the Science Playground</strong> and our <strong>Virtual Microscope</strong> for free: just log in on our website. Every other unit unlocks when you become a paying member (${'₦'}15,000 a month).</p>
<p>We'll send the class link and the start date on WhatsApp before the first class.</p>
${button(`${WEBSITE}/account`, 'Go to my account')}
${signOff}`;

  await queueEmail(m.email, {
    subject: waitlist ? `You're on the Science Club waiting list – ${COMPANY}` : 'Welcome to the CuriousLab Science Club!',
    html: wrap(html),
  });
});

// For Schools (/for-schools)
exports.onNewSchoolEnquiry = onDocumentCreated({ document: 'schoolEnquiries/{id}', region: REGION }, async (event) => {
  const q = event.data?.data();
  if (!q) return;
  await queueEmail(q.email, {
    subject: `Thank you for your enquiry – ${COMPANY}`,
    html: wrap(`<h2 style="margin-top:0;color:${BRAND};">Thank you, ${first(q.name)}!</h2>
<p>We've received your enquiry for <strong>${esc(q.school || 'your school')}</strong>.</p>
<p>Our team will contact you within two working days to talk about what would work best for your pupils.</p>
${signOff}`),
  });
});

// ---------------------------------------------------------------------------
// 4. Daily summary to Mercy, 6 pm Lagos time: everything from the last 24 hours.
//    Sent only on days when something came in.
// ---------------------------------------------------------------------------
const since24h = () => Timestamp.fromMillis(Date.now() - 24 * 3600 * 1000);

const recent = async (path, dateField) =>
  (await db.collection(path).where(dateField, '>=', since24h()).get()).docs.map((d) => d.data());

const waLink = (phone, label) => {
  const wa = waNumber(phone);
  return wa ? ` · <a href="https://wa.me/${wa}" style="color:#1E8A4C;font-weight:bold;">${label || 'WhatsApp'}</a>` : '';
};

const section = (title, items, line) =>
  items.length
    ? `<h3 style="color:${BRAND};margin:24px 0 8px;">${title} (${items.length})</h3><ul style="padding-left:18px;margin:0;">${items
        .map((i) => `<li style="margin-bottom:8px;">${line(i)}</li>`)
        .join('')}</ul>`
    : '';

exports.dailySummary = onSchedule({ schedule: '0 18 * * *', timeZone: 'Africa/Lagos', region: REGION }, async () => {
  const [bookings, club, messages, schools, applicants] = await Promise.all([
    recent('bookings', 'createdAt'),
    recent('clubMembers', 'createdAt'),
    recent('messages', 'createdAt'),
    recent('schoolEnquiries', 'createdAt'),
    recent(APPLICANTS, 'appliedAt'),
  ]);

  const total = bookings.length + club.length + messages.length + schools.length + applicants.length;
  if (!total) return;

  const count = { 'invite-pending': 0, invited: 0, shortlisted: 0, 'not-a-fit': 0, error: 0, waiting: 0 };
  applicants.forEach((a) => {
    if (a.status === 'error') count.error += 1;
    else if (count[a.decision] !== undefined) count[a.decision] += 1;
    else count.waiting += 1;
  });

  const html = `<h2 style="margin-top:0;color:${BRAND};">Today at ${COMPANY}: ${total} new</h2>
${section('📚 Lesson bookings', bookings, (b) =>
  `<strong>${esc(b.childName)}</strong> · ${esc(b.subjectLabel || b.subject)} · grade/age ${esc(b.gradeOrAge)} · ${esc(b.country)}<br/>Parent: ${esc(b.parentName)}${waLink(b.whatsapp, 'Reply on WhatsApp')}`)}
${section('🔬 Science Club sign-ups', club, (m) =>
  `<strong>${esc(m.childName)}</strong> (age ${esc(m.age)}${m.level ? `, ${esc(m.level)}` : ''}) · ${esc(m.country)} · ${m.status === 'waitlist' ? 'Waitlist' : 'Free in March'}<br/>Parent: ${esc(m.parentName)}${waLink(m.whatsapp)}`)}
${section('✉️ Messages', messages, (m) =>
  `<strong>${esc(m.name)}</strong> · ${esc(m.topic)} · <a href="mailto:${esc(m.email)}" style="color:${BRAND};">${esc(m.email)}</a><br/><span style="color:#4A5872;">${esc((m.message || '').slice(0, 200))}</span>`)}
${section('🏫 School enquiries', schools, (q) =>
  `<strong>${esc(q.school)}</strong> · ${esc(q.name)}${q.role ? ` (${esc(q.role)})` : ''} · ${esc(q.location)}${waLink(q.phone)}`)}
${applicants.length ? `<h3 style="color:${BRAND};margin:24px 0 8px;">🧑‍🏫 Job applications (${applicants.length})</h3>
<ul style="padding-left:18px;margin:0;">
<li>✅ Strong (80+), invite goes out 24 hours after applying: <strong>${count['invite-pending'] + count.invited}</strong></li>
<li>⭐ Shortlisted for you to review (60–79): <strong>${count.shortlisted}</strong></li>
<li>⏳ Not a fit, decline goes out in 2 days: <strong>${count['not-a-fit']}</strong></li>
<li>⚠️ Couldn't be screened, review by hand: <strong>${count.error}</strong></li>
${count.waiting ? `<li>🔄 Still being screened: <strong>${count.waiting}</strong></li>` : ''}
</ul>` : ''}
${button(`${WEBSITE}/admin`, 'Open the dashboard')}`;

  await queueEmail(ADMIN_EMAIL, { subject: `Daily summary: ${total} new – ${COMPANY}`, html: wrap(html) });
});


// ---------------------------------------------------------------------------
// 5. One-on-one students: marking a booking "Enrolled" gives the family Lab/Playground access
//    - If an account with the booking's email exists → access straight away.
//    - If not → saved in "pendingAccess" and applied when they sign up with that email.
// ---------------------------------------------------------------------------
const normEmail = (e) => String(e || '').trim().toLowerCase();

const findUserByEmail = async (email) => {
  const wanted = normEmail(email);
  if (!wanted) return null;
  // Try the email as typed and in lower case (Firestore matching is exact)
  for (const candidate of [...new Set([String(email).trim(), wanted])]) {
    const snap = await db.collection('users').where('profile.email', '==', candidate).limit(1).get();
    if (!snap.empty) return snap.docs[0];
  }
  return null;
};

exports.onBookingEnrolled = onDocumentUpdated({ document: 'bookings/{id}', region: REGION }, async (event) => {
  const before = event.data?.before?.data() || {};
  const after = event.data?.after?.data() || {};
  if (before.followUp === 'enrolled' || after.followUp !== 'enrolled') return; // only when it changes to Enrolled
  const email = normEmail(after.email);
  if (!email) {
    await event.data.after.ref.update({ labAccess: 'No email on this booking: give access from the Members tab' });
    return;
  }

  const userDoc = await findUserByEmail(after.email);
  if (userDoc) {
    await userDoc.ref.set({ membership: { tutoringAccess: true, tutoringSince: FieldValue.serverTimestamp() } }, { merge: true });
    await event.data.after.ref.update({ labAccess: `Given to the account ${email}` });
  } else {
    await db.collection('pendingAccess').doc(email).set({
      tutoringAccess: true,
      child: after.childName || '',
      bookingId: event.params.id,
      createdAt: FieldValue.serverTimestamp(),
    });
    await event.data.after.ref.update({ labAccess: `Waiting: unlocks when they create an account with ${email}` });
  }
  logger.info(`Booking ${event.params.id} enrolled → access for ${email}`);
});

// When an account gets its email (on sign-up), apply any waiting access
exports.applyPendingAccess = onDocumentWritten({ document: 'users/{uid}', region: REGION }, async (event) => {
  const after = event.data?.after?.data();
  if (!after) return; // account deleted
  const email = normEmail(after.profile?.email);
  if (!email || after.membership?.tutoringAccess) return;

  const pendingRef = db.collection('pendingAccess').doc(email);
  const pending = await pendingRef.get();
  if (!pending.exists) return;

  const bookingId = pending.data()?.bookingId;
  await event.data.after.ref.set({ membership: { tutoringAccess: true, tutoringSince: FieldValue.serverTimestamp() } }, { merge: true });
  await pendingRef.delete();
  if (bookingId) {
    await db.collection('bookings').doc(bookingId).update({ labAccess: `Given to the account ${email}` }).catch(() => {});
  }
  logger.info(`Pending 1:1 access applied to ${event.params.uid}`);
});

// ---------------------------------------------------------------------------
// 6. Deleting a family in /admin → Members also deletes their login
// ---------------------------------------------------------------------------
exports.onAccountDeleted = onDocumentDeleted({ document: 'users/{uid}', region: REGION }, async (event) => {
  const uid = event.params.uid;
  try {
    await getAuth().deleteUser(uid);
    logger.info(`Deleted login for ${uid}`);
  } catch (err) {
    if (err.code !== 'auth/user-not-found') logger.error(`Couldn't delete login for ${uid}`, err);
  }
  // Remove their saved abacus progress too
  await db.collection('userProgress').doc(uid).delete().catch(() => {});
});

/**
 * Bangle backend client (Phase 3): shared Steady Hand ID sign-in + Bangle data.
 *
 * - Accounts: the SHARED Steady Hand ID Firebase project (steady-hand-id). Never a separate project.
 * - Bangle data: the free (default) Firestore database in that same project, under strictly isolated
 *   bangle_* collections (Dec 20 2026, Ian OK to stay $0). The Steady Hand ID rules there are unchanged;
 *   Bangle rules were appended with bangle*-prefixed helpers. (A separate "bangle" database needs billing.)
 * - Demo fallback: if Firebase can't be reached or isn't set up for this site yet, every call
 *   returns { ok:false, demo:true, ... } instead of throwing, so the test build keeps working
 *   in its current demo mode.
 *
 * Browser use (no bundler): add an import map, then
 *   <script type="module">
 *     import { BangleBackend } from "./bangle-firebase.js";
 *     await BangleBackend.init();
 *   <\/script>
 * Import map entries needed: "firebase/app", "firebase/auth", "firebase/firestore"
 *   -> https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js (etc.)
 */

import { initializeApp, getApps } from "firebase/app";
import {
  getAuth, onAuthStateChanged, signInAnonymously, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signInWithPopup, linkWithPopup, linkWithCredential, signInWithCredential,
  EmailAuthProvider, GoogleAuthProvider, OAuthProvider, reauthenticateWithCredential, reauthenticateWithPopup,
  signOut as fbSignOut, deleteUser, sendPasswordResetEmail,
  RecaptchaVerifier, signInWithPhoneNumber, linkWithPhoneNumber, PhoneAuthProvider, linkWithCredential as linkPhoneCredential,
} from "firebase/auth";
import {
  getFirestore, doc, getDoc, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp,
  collection, query, where, orderBy, limit, getDocs, onSnapshot, addDoc, Timestamp, deleteField,
  connectFirestoreEmulator, runTransaction,
} from "firebase/firestore";
import { connectAuthEmulator } from "firebase/auth";

// Public client config (safe to ship; security lives in the rules). From steady-hand-id/firebase/web-config.json.
export const STEADY_HAND_CONFIG = {
  apiKey: "AIzaSyBq-OCtYV7gLPMRx17tFkaoK3uXGNzpU_U",
  authDomain: "steady-hand-id.firebaseapp.com",
  projectId: "steady-hand-id",
  storageBucket: "steady-hand-id.firebasestorage.app",
  messagingSenderId: "469939755100",
  appId: "1:469939755100:web:f75fcf5eea20d5c3946e99",
};
export const BANGLE_DATABASE_ID = "(default)";
export const APP_ID = "bangle";

let app, auth, sharedDb, db;
let mode = "uninitialized";      // "live" | "demo"
let demoReason = "";
const listeners = new Set();

const state = () => {
  const u = auth && auth.currentUser;
  return {
    mode, demoReason,
    uid: u ? u.uid : null,
    email: u ? u.email : null,
    isGuest: u ? u.isAnonymous : true,
    provider: u ? (u.isAnonymous ? "guest" : (u.providerData[0] && u.providerData[0].providerId) || "password") : null,
  };
};
function emit() { const s = state(); listeners.forEach((f) => { try { f(s); } catch (e) {} }); }
function subscribe(fn) { listeners.add(fn); fn(state()); return () => listeners.delete(fn); }

const demo = (reason, extra = {}) => ({ ok: false, demo: true, reason: reason || demoReason || "demo mode", ...extra });
const live = () => mode === "live" && auth && auth.currentUser;

function friendly(e) {
  const c = (e && e.code) || "";
  const map = {
    "auth/invalid-credential": "That email or password doesn't match.",
    "auth/wrong-password": "That email or password doesn't match.",
    "auth/user-not-found": "That email or password doesn't match.",
    "auth/invalid-email": "Please enter a valid email.",
    "auth/email-already-in-use": "That email already has an account. Try signing in instead.",
    "auth/credential-already-in-use": "That sign-in already has an account.",
    "auth/weak-password": "Please use a password with at least 6 characters.",
    "auth/popup-closed-by-user": "Sign-in was closed before it finished.",
    "auth/cancelled-popup-request": "Sign-in was closed before it finished.",
    "auth/operation-not-allowed": "This sign-in option isn't turned on yet.",
    "auth/unauthorized-domain": "This website isn't approved for sign-in yet.",
    "auth/requires-recent-login": "For safety, please sign in again, then retry.",
    "auth/network-request-failed": "No connection. Please try again.",
    "auth/invalid-phone-number": "Please enter a valid phone number.",
    "auth/missing-phone-number": "Please enter your phone number.",
    "auth/invalid-verification-code": "That code doesn't match. Check the text and try again.",
    "auth/captcha-check-failed": "The safety check didn't pass. Please try again.",
    "auth/quota-exceeded": "Text codes are busy right now. Try another sign-in option.",
    "auth/too-many-requests": "Too many tries. Please wait a bit and try again.",
    "permission-denied": "That isn't allowed.",
  };
  return { code: c, message: map[c] || "Something went wrong. Please try again." };
}
const fail = (e) => ({ ok: false, demo: false, ...friendly(e) });

function withTimeout(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

/**
 * Start the backend. Reuses a saved session, or starts a silent guest.
 * Never throws: falls back to demo mode.
 */
async function init(opts = {}) {
  if (opts.forceDemo) { mode = "demo"; demoReason = "demo mode requested"; return state(); }
  // Live switch: ON since Dec 20 2026 (v=25). Bangle data is in the (default) database under bangle_* collections.
  // While off, no network calls are made at all, so the test build stays quiet and in demo mode.
  const flag = (typeof globalThis !== "undefined" && globalThis.BANGLE_LIVE_BACKEND);
  if (!opts.emulators && !(opts.live === true || flag === true)) { mode = "demo"; demoReason = "live backend not switched on yet"; return state(); }
  try {
    app = getApps().find((a) => a.name === "steady-hand-id") || initializeApp(STEADY_HAND_CONFIG, "steady-hand-id");
    auth = getAuth(app);
    sharedDb = getFirestore(app);                          // shared Steady Hand ID data (users/{uid}, playerNumbers)
    { const dbId = opts.databaseId || BANGLE_DATABASE_ID;
      db = dbId === "(default)" ? getFirestore(app) : getFirestore(app, dbId); } // Bangle data (bangle_* collections)
    if (opts.emulators) {                                  // local testing only
      connectAuthEmulator(auth, opts.emulators.auth, { disableWarnings: true });
      connectFirestoreEmulator(sharedDb, opts.emulators.host, opts.emulators.port);
      connectFirestoreEmulator(db, opts.emulators.host, opts.emulators.port);
    }
    onAuthStateChanged(auth, emit);
    await withTimeout(auth.authStateReady(), opts.timeoutMs || 8000);
    if (!auth.currentUser && opts.autoGuest !== false) await withTimeout(signInAnonymously(auth), opts.timeoutMs || 8000);
    if (auth.currentUser) await withTimeout(ensureSharedProfile(auth.currentUser), opts.timeoutMs || 8000);
    // Probe the Bangle database with one plain REST request (no SDK streams, so no aborted-request noise).
    // A missing database answers 404 -> demo mode. An existing database answers 403/200 -> live.
    // The (default) database always exists, and a signed-out probe there is refused (403), which the browser logs as an error.
    // So only probe when a separate named database is used.
    if (!opts.emulators && typeof fetch === "function" && (opts.databaseId || BANGLE_DATABASE_ID) !== "(default)") {
      const dbId = opts.databaseId || BANGLE_DATABASE_ID;
      try {
        const res = await withTimeout(fetch("https://firestore.googleapis.com/v1/projects/" + STEADY_HAND_CONFIG.projectId + "/databases/" + dbId + "/documents/bangle_profiles/probe"), opts.timeoutMs || 8000);
        if (res.status === 404) { mode = "demo"; demoReason = "Bangle database not set up yet"; return state(); }
      } catch (e) {
        mode = "demo"; demoReason = "Could not reach the Bangle database"; return state();
      }
    }
    if (auth.currentUser) {
      try { await withTimeout(getDoc(doc(db, "bangle_profiles", auth.currentUser.uid)), opts.timeoutMs || 8000); }
      catch (e) {
        if (e && (e.code === "permission-denied" || e.code === "unavailable" || e.code === "not-found" || e.message === "timeout")) {
          mode = "demo"; demoReason = "Bangle database not set up yet (" + (e.code || e.message) + ")";
          return state();
        }
      }
    }
    mode = "live"; demoReason = "";
  } catch (e) {
    mode = "demo"; demoReason = friendly(e).message + ((e && e.code) ? " [" + e.code + "]" : "");
  }
  emit();
  return state();
}

// ---- shared Steady Hand ID profile (ID #) on the default database, same as the kit ----
// Sequential 9-digit IDs (Dec 26 2026 spec). Turned on with window.BANGLE_SEQUENTIAL_IDS = true once the shared
// rules allow meta/playerNumberCounter. Until then the existing unique claim is used and shown zero-padded.
export const formatIdNumber = (n) => { const d = String(n == null ? "" : n).replace(/\D/g, ""); return d ? d.padStart(9, "0") : ""; };
async function claimSequentialId(u, ref) {
  const counter = doc(sharedDb, "meta", "playerNumberCounter");
  return runTransaction(sharedDb, async (tx) => {
    const c = await tx.get(counter);
    const next = (c.exists() ? Number(c.data().last || 0) : 0) + 1;
    const n = String(next);
    tx.set(counter, { last: next });
    tx.set(doc(sharedDb, "playerNumbers", n), { uid: u.uid, createdAt: serverTimestamp() });
    const p = { playerNumber: n, createdAt: serverTimestamp() };
    if (u.email) p.email = u.email;
    tx.set(ref, p);
    return n;
  });
}
async function ensureSharedProfile(u) {
  const ref = doc(sharedDb, "users", u.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data().playerNumber;
  if (typeof globalThis !== "undefined" && globalThis.BANGLE_SEQUENTIAL_IDS === true) {
    try { return await claimSequentialId(u, ref); } catch (e) { /* fall back to the unique claim below */ }
  }
  for (let attempt = 0; attempt < 24; attempt++) {
    const digits = attempt < 8 ? 6 : attempt < 16 ? 7 : 8;
    const n = String(Math.floor(Math.pow(10, digits - 1) + Math.random() * 9 * Math.pow(10, digits - 1)));
    const batch = writeBatch(sharedDb);
    batch.set(doc(sharedDb, "playerNumbers", n), { uid: u.uid, createdAt: serverTimestamp() });
    const p = { playerNumber: n, createdAt: serverTimestamp() };
    if (u.email) p.email = u.email;
    batch.set(ref, p);
    try { await batch.commit(); return n; }
    catch (e) { if (!e || e.code !== "permission-denied") throw e; }
  }
  throw new Error("could not claim an ID number");
}
async function getIdNumber() {
  if (!live()) return null;
  const s = await getDoc(doc(sharedDb, "users", auth.currentUser.uid));
  return s.exists() ? s.data().playerNumber : null;
}

// ---- sign-in ----
// Guests are upgraded in place (same uid, profile kept). If that sign-in already has an account,
// we return { ok:false, existingAccount:true } so the app can ask before switching.
async function linkOrSignIn(providerObj, credential) {
  const u = auth.currentUser;
  try {
    let res;
    if (u && u.isAnonymous) {
      res = credential ? await linkWithCredential(u, credential) : await linkWithPopup(u, providerObj);
    } else {
      res = credential ? await signInWithCredential(auth, credential) : await signInWithPopup(auth, providerObj);
    }
    if (res.user.email) { try { await updateDoc(doc(sharedDb, "users", res.user.uid), { email: res.user.email }); } catch (e) {} }
    await ensureSharedProfile(res.user);
    emit();
    return { ok: true, uid: res.user.uid };
  } catch (e) {
    const c = e && e.code;
    if (c === "auth/credential-already-in-use" || c === "auth/email-already-in-use") {
      let cred = e.credential || credential || null;
      if (!cred) { try { cred = (providerObj && providerObj.providerId === "google.com") ? GoogleAuthProvider.credentialFromError(e) : OAuthProvider.credentialFromError(e); } catch (_) {} }
      return { ok: false, existingAccount: true, credential: cred, ...friendly(e) };
    }
    const setup = signInSetupMessage(c, providerObj && providerObj.providerId);
    if (setup) return { ok: false, demo: false, code: c, message: setup };
    if (c === "auth/operation-not-allowed" || c === "auth/unauthorized-domain") return demo(friendly(e).message, { code: c });
    return fail(e);
  }
}

// Plain-English notes when a sign-in option isn't switched on for this site yet (Dec 20 2026).
const EMAIL_WORKS = "Steady Hand ID email/password works right now!";
function signInSetupMessage(code, providerId) {
  const who = providerId === "apple.com" ? "Apple" : providerId === "google.com" ? "Google" : providerId === "twitter.com" ? "X" : providerId === "phone" ? "Phone" : "This";
  if (code === "auth/unauthorized-domain") return who + " sign-in isn't switched on for this test link yet. " + EMAIL_WORKS;
  if (code === "auth/operation-not-allowed") return who + " sign-in isn't switched on yet. " + EMAIL_WORKS;
  if (providerId === "twitter.com" && ["auth/invalid-oauth-client-id", "auth/internal-error", "auth/configuration-not-found", "auth/invalid-credential", "auth/popup-blocked", "auth/operation-not-supported-in-this-environment"].includes(code)) {
    return "X sign-in isn't available here yet. " + EMAIL_WORKS;
  }
  return null;
}
async function signInWithGoogle() {
  if (mode !== "live") return demo();
  return linkOrSignIn(new GoogleAuthProvider(), null);
}
async function signInWithApple() {
  if (mode !== "live") return demo();
  const p = new OAuthProvider("apple.com");
  p.addScope("email"); p.addScope("name");
  return linkOrSignIn(p, null);
}
/** Connect another sign-in method to the account that is already signed in. */
async function connectProvider(name) {
  if (mode !== "live" || !auth.currentUser) return demo();
  const p = name === "Apple" ? new OAuthProvider("apple.com") : name === "X" ? new OAuthProvider("twitter.com") : new GoogleAuthProvider();
  try { await linkWithPopup(auth.currentUser, p); emit(); return { ok: true, uid: auth.currentUser.uid }; }
  catch (e) {
    const setup = signInSetupMessage(e && e.code, p.providerId);
    if (setup) return { ok: false, demo: false, code: e.code, message: setup };
    if (e && e.code === "auth/provider-already-linked") return { ok: true, uid: auth.currentUser.uid };
    return fail(e);
  }
}
async function signInWithX() {
  if (mode !== "live") return demo();
  const p = new OAuthProvider("twitter.com");
  return linkOrSignIn(p, null);
}
/** Native apps (Capacitor) pass tokens from a native sign-in plugin. */
async function signInWithGoogleToken(idToken, accessToken) {
  if (mode !== "live") return demo();
  return linkOrSignIn(null, GoogleAuthProvider.credential(idToken, accessToken));
}
async function signInWithAppleToken(idToken, rawNonce) {
  if (mode !== "live") return demo();
  return linkOrSignIn(null, new OAuthProvider("apple.com").credential({ idToken, rawNonce }));
}
/** Switch to an existing account after the person agrees (guest progress on this device is replaced). */
async function switchToExistingAccount(credential) {
  if (mode !== "live") return demo();
  try { const r = await signInWithCredential(auth, credential); await ensureSharedProfile(r.user); emit(); return { ok: true, uid: r.user.uid }; }
  catch (e) { return fail(e); }
}

/** "Sign in with Steady Hand ID" = email + password on the shared project. Links a guest in place. */
async function signInWithSteadyHandEmail(email, password) {
  if (mode !== "live") return demo();
  const u = auth.currentUser;
  try {
    let res;
    if (u && u.isAnonymous) res = await linkWithCredential(u, EmailAuthProvider.credential(email, password));
    else res = await signInWithEmailAndPassword(auth, email, password);
    await ensureSharedProfile(res.user);
    emit();
    return { ok: true, uid: res.user.uid };
  } catch (e) {
    const c = e && e.code;
    // A guest linking to an email that already exists: sign in to that account instead? Ask first.
    if (c === "auth/email-already-in-use" || c === "auth/credential-already-in-use") {
      return { ok: false, existingAccount: true, email, ...friendly(e) };
    }
    return fail(e);
  }
}
async function signInExistingEmail(email, password) {
  if (mode !== "live") return demo();
  try { const r = await signInWithEmailAndPassword(auth, email, password); await ensureSharedProfile(r.user); emit(); return { ok: true, uid: r.user.uid }; }
  catch (e) { return fail(e); }
}
async function createSteadyHandAccount(email, password) {
  if (mode !== "live") return demo();
  const u = auth.currentUser;
  try {
    let res;
    if (u && u.isAnonymous) res = await linkWithCredential(u, EmailAuthProvider.credential(email, password));
    else res = await createUserWithEmailAndPassword(auth, email, password);
    try { await updateDoc(doc(sharedDb, "users", res.user.uid), { email }); } catch (e) {}
    await ensureSharedProfile(res.user);
    emit();
    return { ok: true, uid: res.user.uid };
  } catch (e) {
    if (e && (e.code === "auth/email-already-in-use" || e.code === "auth/credential-already-in-use")) return { ok: false, existingAccount: true, email, ...friendly(e) };
    return fail(e);
  }
}
async function resetPassword(email) {
  if (mode !== "live") return demo();
  try { await sendPasswordResetEmail(auth, email); return { ok: true }; } catch (e) { return fail(e); }
}
async function continueAsGuest() {
  if (mode !== "live") return demo(null, { guest: true });
  try { if (!auth.currentUser) await signInAnonymously(auth); await ensureSharedProfile(auth.currentUser); emit(); return { ok: true, uid: auth.currentUser.uid, guest: true }; }
  catch (e) { return fail(e); }
}
async function signOut() {
  if (mode !== "live") return demo();
  try { await fbSignOut(auth); emit(); return { ok: true }; }   // no guest account afterwards (front-door sign-in, no guests)
  catch (e) { return fail(e); }
}

// ---- account deletion ----
async function deleteQueryDocs(q) {
  const snap = await getDocs(q);
  for (const d of snap.docs) { try { await deleteDoc(d.ref); } catch (e) {} }
}
/** Removes this person's Bangle data. Other people's copies (their matches) show the profile as gone. */
async function deleteBangleData(uid) {
  const cols = [
    query(collection(db, "bangle_swipes"), where("fromUid", "==", uid)),
    query(collection(db, "bangle_likes"), where("toUid", "==", uid)),
    query(collection(db, "bangle_likes"), where("fromUid", "==", uid)),
    query(collection(db, "bangle_matches"), where("members", "array-contains", uid)),
    query(collection(db, "bangle_promo_redemptions"), where("uid", "==", uid)),
  ];
  for (const q of cols) {
    try {
      const snap = await getDocs(q);
      for (const d of snap.docs) {
        if (d.ref.parent.id === "bangle_matches") {
          try { await deleteQueryDocs(collection(db, "bangle_matches", d.id, "messages")); } catch (e) {}
          // keep the match shell but mark it unmatched so the other person sees it ended
          try { await updateDoc(d.ref, { status: "unmatched", unmatchedBy: uid, unmatchedAt: serverTimestamp() }); } catch (e) {}
          continue;
        }
        try { await deleteDoc(d.ref); } catch (e) {}
      }
    } catch (e) {}
  }
  try { await deleteQueryDocs(collection(db, "bangle_profiles", uid, "media")); } catch (e) {}
  try {
    const pr = await getDoc(doc(db, "bangle_private", uid));
    const st = (pr.exists() && pr.data().settings) || {};
    for (const c of (st.waitlistCities || [])) { try { await setWaitlist(c, false); } catch (e) {} }
    for (const c of (st.notifyKeys || [])) { const [city, f] = String(c).split("__"); try { await setNotifyMe(city, f, false); } catch (e) {} }
  } catch (e) {}
  for (const path of [["bangle_out_tonight", uid], ["bangle_verify_requests", uid], ["bangle_verifications", uid], ["bangle_service_badge_requests", uid], ["bangle_profiles", uid]]) {
    try { await deleteDoc(doc(db, ...path)); } catch (e) {}
  }
  try { await deleteQueryDocs(collection(db, "bangle_private", uid, "blocks")); } catch (e) {}
  try { await deleteDoc(doc(db, "bangle_private", uid)); } catch (e) {}
}

/**
 * Delete my account: Bangle data, the shared Steady Hand ID profile + ID number, then the sign-in.
 * If Firebase asks for a recent login, returns { ok:false, needsReauth:true }; sign in again and retry
 * with reauth = { email, password } or a popup.
 */
async function deleteMyAccount(reauth) {
  if (mode !== "live") return demo();
  const u = auth.currentUser;
  if (!u) return { ok: false, message: "Not signed in." };
  try {
    if (reauth && reauth.email) await reauthenticateWithCredential(u, EmailAuthProvider.credential(reauth.email, reauth.password));
    else if (reauth === "google") await reauthenticateWithPopup(u, new GoogleAuthProvider());
    else if (reauth === "apple") await reauthenticateWithPopup(u, new OAuthProvider("apple.com"));
    else if (reauth === "x") await reauthenticateWithPopup(u, new OAuthProvider("twitter.com"));
    const uid = u.uid;
    await deleteBangleData(uid);
    try {
      const snap = await getDoc(doc(sharedDb, "users", uid));
      if (snap.exists()) {
        const n = snap.data().playerNumber;
        if (n) { try { await deleteDoc(doc(sharedDb, "playerNumbers", n)); } catch (e) {} }
        await deleteDoc(doc(sharedDb, "users", uid));
      }
    } catch (e) {}
    await deleteUser(u);
    emit();   // no new guest account afterwards
    return { ok: true };
  } catch (e) {
    if (e && e.code === "auth/requires-recent-login") return { ok: false, needsReauth: true, ...friendly(e) };
    return fail(e);
  }
}

// ---- profiles ----
const SERVER_ONLY = ["verified", "roleBadges", "band", "memberNumber", "founding", "foundingNumber", "createdAt"];
function cleanProfile(p) {
  const out = { ...p };
  SERVER_ONLY.forEach((k) => delete out[k]);
  // Break/pause changes go through startBreak / endBreak / pauseAccount / unpauseAccount; billing never lives on the profile.
  ["pausePaidBand", "pausePaidBandRequest", "pausePaidBandRequestedAt"].forEach((k) => delete out[k]);
  if (out.showOnlineNow === undefined) out.showOnlineNow = false;
  if (out.discoverable === undefined) out.discoverable = true;
  if (out.incognito === undefined) out.incognito = false;
  if (out.paused === undefined) out.paused = false;
  if (out.politics === "Prefer not to say" || (out.fields && out.fields.politics === "Prefer not to say")) out.politicsVisible = false;
  return out;
}

async function saveProfile(profile) {
  if (!live()) return demo();
  const uid = auth.currentUser.uid;
  if (auth.currentUser.isAnonymous) return { ok: false, message: "Sign in to save your profile online." };
  const data = cleanProfile(profile || {});
  if (!(data.age >= 18) || data.adultConfirmed !== true) return { ok: false, message: "Bangle is 18+. You need to be 18 or older to join." };
  try {
    const ref = doc(db, "bangle_profiles", uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const cur = snap.data();
      // Saving the profile never ends a break or a pause.
      if (cur.paused === true || ["break", "paused"].includes(cur.accountStatus)) data.paused = true;
      const upd = { ...data, updatedAt: serverTimestamp() };
      await setDoc(ref, upd, { mergeFields: Object.keys(upd) });
    }
    else await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    return { ok: true };
  } catch (e) { return fail(e); }
}
async function loadProfile(uid) {
  if (!live()) return demo(null, { profile: null });
  try {
    const s = await getDoc(doc(db, "bangle_profiles", uid || auth.currentUser.uid));
    return { ok: true, profile: s.exists() ? { uid: s.id, ...s.data() } : null };
  } catch (e) { return fail(e); }
}
async function savePrivate(data) {
  if (!live()) return demo();
  try { await setDoc(doc(db, "bangle_private", auth.currentUser.uid), { ...data, updatedAt: serverTimestamp() }, { merge: true }); return { ok: true }; }
  catch (e) { return fail(e); }
}
async function loadPrivate() {
  if (!live()) return demo(null, { data: null });
  try { const s = await getDoc(doc(db, "bangle_private", auth.currentUser.uid)); return { ok: true, data: s.exists() ? s.data() : null }; }
  catch (e) { return fail(e); }
}

/** Discover feed. Blocked people (both directions) are removed before returning. */
async function queryDiscoverFeed(opts = {}) {
  if (!live()) return demo(null, { profiles: [] });
  const uid = auth.currentUser.uid;
  try {
    const q = query(collection(db, "bangle_profiles"),
      where("discoverable", "==", true), where("incognito", "==", false), where("paused", "==", false),
      limit(opts.limit || 50));
    const snap = await getDocs(q);
    const blocked = await blockedSet(uid);
    const seen = await mySwipedSet(uid);
    const profiles = snap.docs.map((d) => ({ uid: d.id, ...d.data() }))
      .filter((p) => p.uid !== uid && !blocked.has(p.uid) && (opts.includeSeen || !seen.has(p.uid)));
    return { ok: true, profiles };
  } catch (e) { return fail(e); }
}
async function blockedSet(uid) {
  const set = new Set();
  try { (await getDocs(collection(db, "bangle_private", uid, "blocks"))).forEach((d) => set.add(d.id)); } catch (e) {}
  return set;
}
async function mySwipedSet(uid) {
  const set = new Set();
  try { (await getDocs(query(collection(db, "bangle_swipes"), where("fromUid", "==", uid)))).forEach((d) => set.add(d.data().toUid)); } catch (e) {}
  return set;
}

// ---- swipes, likes, matches ----
const pairId = (a, b) => (a < b ? a + "_" + b : b + "_" + a);

/** action: "like" | "pass" | "frontRow". Returns { matched, matchId }. */
async function recordSwipeAndCheckMatch(toUid, action = "like", note = "", answers = null) {
  if (!live()) return demo(null, { matched: false });
  const uid = auth.currentUser.uid;
  if (!["like", "pass", "frontRow"].includes(action)) return { ok: false, message: "Unknown swipe." };
  try {
    const swipe = { fromUid: uid, toUid, action, createdAt: serverTimestamp() };
    if (note) swipe.note = String(note).slice(0, 300);
    await setDoc(doc(db, "bangle_swipes", uid + "_" + toUid), swipe);
    if (action === "pass") return { ok: true, matched: false };
    const like = { fromUid: uid, toUid, kind: action, createdAt: serverTimestamp() };
    if (note) like.note = String(note).slice(0, 300);
    if (Array.isArray(answers) && answers.length) {
      like.answers = answers.slice(0, 24).map((a) => ({ k: String((a && a.k) || "").slice(0, 40), t: String((a && a.t) || a || "").slice(0, 200) }));
    }
    const lref = doc(db, "bangle_likes", toUid + "_" + uid);
    try { await setDoc(lref, like); } catch (e) {
      try { await deleteDoc(lref); await setDoc(lref, like); } catch (_) {}
    }
    // Did they already like me?
    let theirs = null;
    try { theirs = await getDoc(doc(db, "bangle_swipes", toUid + "_" + uid)); } catch (e) { theirs = null; }
    if (theirs && theirs.exists() && ["like", "frontRow"].includes(theirs.data().action)) {
      const matchId = pairId(uid, toUid);
      const mref = doc(db, "bangle_matches", matchId);
      const existing = await getDoc(mref);
      if (!existing.exists()) {
        const members = [uid, toUid].sort();
        await setDoc(mref, { members, status: "active", createdAt: serverTimestamp() });
      } else if (existing.data().status !== "active") {
        return { ok: true, matched: false, matchId };
      }
      return { ok: true, matched: true, matchId };
    }
    return { ok: true, matched: false };
  } catch (e) { return fail(e); }
}

/** Live list of my matches. Returns unsubscribe. */
function subscribeMatches(cb) {
  if (!live()) { cb([], demo()); return () => {}; }
  const uid = auth.currentUser.uid;
  const q = query(collection(db, "bangle_matches"), where("members", "array-contains", uid));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((m) => m.status === "active")),
    (e) => cb([], fail(e)));
}
function subscribeMessages(matchId, cb) {
  if (!live()) { cb([], demo()); return () => {}; }
  const q = query(collection(db, "bangle_matches", matchId, "messages"), orderBy("createdAt", "asc"), limit(500));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => cb([], fail(e)));
}
async function sendChatMessage(matchId, text, type = "text") {
  if (!live()) return demo();
  const t = String(text || "").trim();
  if (!t) return { ok: false, message: "Message is empty." };
  try {
    const ref = await addDoc(collection(db, "bangle_matches", matchId, "messages"), { senderUid: auth.currentUser.uid, text: t.slice(0, 2000), type, createdAt: serverTimestamp() });
    try { await updateDoc(doc(db, "bangle_matches", matchId), { lastMessage: t.slice(0, 500), lastMessageAt: serverTimestamp() }); } catch (e) {}
    return { ok: true, id: ref.id };
  } catch (e) { return fail(e); }
}
async function markRead(matchId, messageId) {
  if (!live()) return demo();
  try { await updateDoc(doc(db, "bangle_matches", matchId, "messages", messageId), { readAt: serverTimestamp() }); return { ok: true }; }
  catch (e) { return fail(e); }
}
/** Kind goodbye: sends a polite closing note, then unmatches. */
async function unmatch(matchId, goodbyeText = "") {
  if (!live()) return demo();
  const uid = auth.currentUser.uid;
  try {
    if (goodbyeText) { try { await sendChatMessage(matchId, goodbyeText, "goodbye"); } catch (e) {} }
    await updateDoc(doc(db, "bangle_matches", matchId), { status: "unmatched", unmatchedBy: uid, unmatchedAt: serverTimestamp(), ...(goodbyeText ? { goodbye: String(goodbyeText).slice(0, 500) } : {}) });
    return { ok: true };
  } catch (e) { return fail(e); }
}

// ---- block and report ----
async function blockUser(otherUid) {
  if (!live()) return demo();
  const uid = auth.currentUser.uid;
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, "bangle_private", uid, "blocks", otherUid), { createdAt: serverTimestamp() });
    batch.set(doc(db, "bangle_private", otherUid, "blockedBy", uid), { createdAt: serverTimestamp() });
    await batch.commit();
    return { ok: true };
  } catch (e) { return fail(e); }
}
async function unblockUser(otherUid) {
  if (!live()) return demo();
  const uid = auth.currentUser.uid;
  try {
    await deleteDoc(doc(db, "bangle_private", uid, "blocks", otherUid));
    try { await deleteDoc(doc(db, "bangle_private", otherUid, "blockedBy", uid)); } catch (e) {}
    return { ok: true };
  } catch (e) { return fail(e); }
}
async function submitReport(reportedUid, reason, details = "", matchId = "") {
  if (!live()) return demo();
  try {
    const r = { reporterUid: auth.currentUser.uid, reportedUid, reason: String(reason).slice(0, 60), details: String(details).slice(0, 2000), status: "open", createdAt: serverTimestamp() };
    if (matchId) r.matchId = matchId;
    const ref = await addDoc(collection(db, "bangle_reports"), r);
    return { ok: true, id: ref.id };
  } catch (e) { return fail(e); }
}

// ---- events ----
async function listEvents(city) {
  if (!live()) return demo(null, { events: [] });
  try {
    const base = collection(db, "bangle_events");
    const q = city ? query(base, where("city", "==", city), orderBy("startsAt", "asc"), limit(50)) : query(base, orderBy("startsAt", "asc"), limit(50));
    const snap = await getDocs(q);
    return { ok: true, events: snap.docs.map((d) => ({ id: d.id, ...d.data() })) };
  } catch (e) { return fail(e); }
}
async function rsvpEvent(eventId) {
  if (!live()) return demo();
  try { await setDoc(doc(db, "bangle_events", eventId, "rsvps", auth.currentUser.uid), { visible: true, createdAt: serverTimestamp() }); return { ok: true }; }
  catch (e) { return fail(e); }
}
/** Opt-in venue check-in (manual tap only). */
async function checkInToEvent(eventId) {
  if (!live()) return demo();
  try { await setDoc(doc(db, "bangle_events", eventId, "checkins", auth.currentUser.uid), { visible: true, checkedInAt: serverTimestamp() }); return { ok: true }; }
  catch (e) { return fail(e); }
}
async function setEventVisibility(eventId, visible) {
  if (!live()) return demo();
  try { await updateDoc(doc(db, "bangle_events", eventId, "checkins", auth.currentUser.uid), { visible: !!visible }); return { ok: true }; }
  catch (e) { return fail(e); }
}
async function leaveEventCheckIn(eventId) {
  if (!live()) return demo();
  try { await deleteDoc(doc(db, "bangle_events", eventId, "checkins", auth.currentUser.uid)); return { ok: true }; }
  catch (e) { return fail(e); }
}
async function listEventPeople(eventId, kind = "checkins") {
  if (!live()) return demo(null, { people: [] });
  try {
    const snap = await getDocs(collection(db, "bangle_events", eventId, kind === "rsvps" ? "rsvps" : "checkins"));
    const blocked = await blockedSet(auth.currentUser.uid);
    return { ok: true, people: snap.docs.map((d) => ({ uid: d.id, ...d.data() })).filter((p) => p.visible !== false && !blocked.has(p.uid)) };
  } catch (e) { return fail(e); }
}
async function setInterested(eventId, on = true) {
  if (!live()) return demo();
  try {
    const ref = doc(db, "bangle_events", eventId, "interested", auth.currentUser.uid);
    if (on) await setDoc(ref, { createdAt: serverTimestamp() }); else await deleteDoc(ref);
    return { ok: true };
  } catch (e) { return fail(e); }
}

// ---- Out Tonight ----
async function setOutTonight(venueArea = "", note = "", hours = 6) {
  if (!live()) return demo();
  const h = Math.min(Math.max(hours, 1), 12);
  try {
    await setDoc(doc(db, "bangle_out_tonight", auth.currentUser.uid), {
      venueArea: String(venueArea).slice(0, 80), note: String(note).slice(0, 140),
      expiresAt: Timestamp.fromMillis(Date.now() + h * 3600 * 1000), updatedAt: serverTimestamp(),
    });
    return { ok: true };
  } catch (e) { return fail(e); }
}
async function clearOutTonight() {
  if (!live()) return demo();
  try { await deleteDoc(doc(db, "bangle_out_tonight", auth.currentUser.uid)); return { ok: true }; } catch (e) { return fail(e); }
}

// ---- verification ----
async function requestVerification(method = "selfie", workEmailDomain = "") {
  if (!live()) return demo();
  try {
    const d = { method, status: "pending", createdAt: serverTimestamp() };
    if (workEmailDomain) d.workEmailDomain = workEmailDomain;
    await setDoc(doc(db, "bangle_verify_requests", auth.currentUser.uid), d);
    return { ok: true };
  } catch (e) { return fail(e); }
}

// ---- first-party redeem codes ----
async function redeemPromoCode(rawCode) {
  if (!live()) return demo();
  if (auth.currentUser.isAnonymous) return { ok: false, message: "Sign in to redeem a code." };
  const code = String(rawCode || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
  if (!code) return { ok: false, message: "Enter a code." };
  const uid = auth.currentUser.uid;
  try {
    const c = await getDoc(doc(db, "bangle_promo_codes", code));
    if (!c.exists() || c.data().active !== true) return { ok: false, message: "That code isn't valid." };
    const exp = c.data().expiresAt;
    if (exp && exp.toMillis && exp.toMillis() <= Date.now()) return { ok: false, message: "That code has expired." };
    const ref = doc(db, "bangle_promo_redemptions", uid + "_" + code);
    const prev = await getDoc(ref);
    if (prev.exists()) return { ok: false, message: "You already used that code." };
    await setDoc(ref, { uid, code, status: "pending", createdAt: serverTimestamp() });
    return { ok: true, status: "pending", reward: c.data().reward || null, message: "Code received. Your reward will be added shortly." };
  } catch (e) {
    if (e && e.code === "permission-denied") return { ok: false, message: "That code can't be used on this account." };
    return fail(e);
  }
}

// ---- phone number + 6-digit text code sign-in (Dec 19 2026) ----
// Step 1: startPhoneSignIn(phoneNumber, recaptchaContainerId) sends the text code.
// Step 2: confirmPhoneCode(confirmationResult, code) checks the 6-digit code.
// Pass { link: true } in step 1 to connect a phone number to the account you are already signed in with.
// In demo mode both return { ok:false, demo:true } and make no network calls.
let phoneVerifier = null;
function normalizePhone(raw) {
  const s = String(raw || "").trim();
  const d = s.replace(/\D/g, "");
  if (s.startsWith("+") && d.length >= 8 && d.length <= 15) return "+" + d;
  if (d.length === 10) return "+1" + d;                 // US number without country code
  if (d.length === 11 && d[0] === "1") return "+" + d;
  return null;
}
function clearPhoneVerifier() {
  if (phoneVerifier) { try { phoneVerifier.clear(); } catch (e) {} phoneVerifier = null; }
}
async function startPhoneSignIn(phoneNumber, recaptchaContainerId, opts = {}) {
  if (mode !== "live") return demo("Text-code sign-in switches on once live accounts are connected.", { phone: true });
  const e164 = normalizePhone(phoneNumber);
  if (!e164) return { ok: false, demo: false, message: "Enter a 10-digit phone number." };
  try {
    clearPhoneVerifier();
    const id = recaptchaContainerId || "phoneRecaptcha";
    phoneVerifier = new RecaptchaVerifier(auth, id, { size: "invisible" });
    const u = auth.currentUser;
    const linking = opts.link === true && u && !u.isAnonymous;
    const confirmationResult = (linking || (u && u.isAnonymous))
      ? await linkWithPhoneNumber(u, e164, phoneVerifier)
      : await signInWithPhoneNumber(auth, e164, phoneVerifier);
    return { ok: true, confirmationResult, phoneNumber: e164, linking };
  } catch (e) {
    clearPhoneVerifier();
    const c = e && e.code;
    const setup = signInSetupMessage(c, "phone");
    if (setup) return { ok: false, demo: false, code: c, message: setup };
    if (c === "auth/operation-not-allowed" || c === "auth/unauthorized-domain") return demo(friendly(e).message, { code: c });
    return fail(e);
  }
}
async function confirmPhoneCode(confirmationResult, code, opts = {}) {
  if (mode !== "live") return demo("Text-code sign-in switches on once live accounts are connected.", { phone: true });
  const c = String(code || "").replace(/\D/g, "");
  if (c.length !== 6) return { ok: false, demo: false, message: "Enter the 6-digit code." };
  if (!confirmationResult) return { ok: false, demo: false, message: "Send a new code first." };
  try {
    let user;
    if (typeof confirmationResult.confirm === "function") {
      const res = await confirmationResult.confirm(c);
      user = res.user;
    } else if (confirmationResult.verificationId && auth.currentUser) {
      const cred = PhoneAuthProvider.credential(confirmationResult.verificationId, c);
      const res = await linkPhoneCredential(auth.currentUser, cred);
      user = res.user;
    } else {
      return { ok: false, demo: false, message: "Send a new code first." };
    }
    clearPhoneVerifier();
    await ensureSharedProfile(user);
    emit();
    return { ok: true, uid: user.uid };
  } catch (e) {
    const k = e && e.code;
    if (k === "auth/credential-already-in-use" || k === "auth/provider-already-linked" || k === "auth/account-exists-with-different-credential") {
      if (opts.link) return { ok: false, demo: false, message: "That phone number is already connected to another account.", code: k };
      return { ok: false, existingAccount: true, credential: (e.credential || null), ...friendly(e) };
    }
    if (k === "auth/invalid-verification-code") return { ok: false, demo: false, message: "That code doesn't match. Check the text and try again.", code: k };
    if (k === "auth/code-expired") return { ok: false, demo: false, message: "That code expired. Tap Resend code.", code: k };
    return fail(e);
  }
}
function linkedSignInMethods() {
  const u = auth && auth.currentUser;
  if (mode !== "live" || !u || u.isAnonymous) return [];
  return (u.providerData || []).map((p) => p.providerId);
}

// ---- Take a break / Pause account (Dec 20 2026) ----
// Four separate account actions: Sign out (this phone only), Take a break (timed: 24h / 72h / 1 week, auto-resumes),
// Pause account (indefinite, until you unpause), Delete account.
// accountStatus 'break' and 'paused' both set paused = true on the profile, so Discover (paused == false) hides it.
// Starting one clears the other, so nobody is on a break and paused at the same time.
// pausePaidBand is only a REQUEST (bangle_private/{uid}.pausePaidBandRequest). The server checks the paid band,
// the 30-day limit and the once-every-6-months rule, then freezes billing. Clients can never change entitlements.
export const BREAK_LENGTHS = { "24h": 24 * 3600e3, "72h": 72 * 3600e3, "1w": 7 * 24 * 3600e3 };
export const AWAY_NOTE_MAX = 60;
const DEMO_STATUS_KEY = "bangle_account_status_demo";
const memStatus = { accountStatus: "active" };
const activeStatus = () => ({ accountStatus: "active", paused: false, breakUntil: null, breakAwayNote: "", pausedAt: null, pausePaidBand: false });
function cleanAwayNote(n) { return String(n || "").replace(/\s+/g, " ").trim().slice(0, AWAY_NOTE_MAX); }
function ms(v) { if (v == null) return null; if (typeof v === "number") return v; if (typeof v.toMillis === "function") return v.toMillis(); if (v.seconds != null) return v.seconds * 1000; const t = Date.parse(v); return isNaN(t) ? null : t; }
function readDemoStatus() {
  try { const j = JSON.parse(localStorage.getItem(DEMO_STATUS_KEY) || "null"); return j ? { ...activeStatus(), ...j } : { ...activeStatus(), ...memStatus }; }
  catch (e) { return { ...activeStatus(), ...memStatus }; }
}
function writeDemoStatus(st) {
  Object.assign(memStatus, st);
  try { localStorage.setItem(DEMO_STATUS_KEY, JSON.stringify(st)); } catch (e) {}
}
// A timed break that ran out counts as active again.
function settle(st, now = Date.now()) {
  if (st.accountStatus === "break" && st.breakUntil != null && ms(st.breakUntil) <= now) return { ...activeStatus() };
  return st;
}
async function getAccountStatus() {
  if (!live()) { const st = settle(readDemoStatus()); writeDemoStatus(st); return { ok: true, demo: true, status: st }; }
  try {
    const uid = auth.currentUser.uid;
    const [p, pr] = await Promise.all([getDoc(doc(db, "bangle_profiles", uid)), getDoc(doc(db, "bangle_private", uid))]);
    const d = p.exists() ? p.data() : {};
    let st = { ...activeStatus(), accountStatus: d.accountStatus || (d.paused ? "paused" : "active"), paused: !!d.paused,
      breakUntil: ms(d.breakUntil), breakAwayNote: d.breakAwayNote || "", pausedAt: ms(d.pausedAt),
      pausePaidBand: pr.exists() && pr.data().pausePaidBandRequest === true };
    const settled = settle(st);
    if (settled !== st) { await endBreak(); st = settled; }
    return { ok: true, status: st };
  } catch (e) { return fail(e); }
}
async function writeStatus(profilePatch, privatePatch) {
  const uid = auth.currentUser.uid;
  if (auth.currentUser.isAnonymous) return { ok: false, message: "Sign in first." };
  const ref = doc(db, "bangle_profiles", uid);
  if (!(await getDoc(ref)).exists()) return { ok: false, message: "Save your profile first." };
  await updateDoc(ref, { ...profilePatch, updatedAt: serverTimestamp() });
  if (privatePatch) await setDoc(doc(db, "bangle_private", uid), { ...privatePatch, updatedAt: serverTimestamp() }, { merge: true });
  return { ok: true };
}
const clearBillingRequest = { pausePaidBandRequest: false, pausePaidBandRequestedAt: null };

/** Take a break: length is "24h", "72h" or "1w". awayNote is optional (up to 60 characters), shown to existing matches. */
async function startBreak(length = "24h", awayNote = "") {
  if (!BREAK_LENGTHS[length]) return { ok: false, demo: !live(), message: "Pick 24 hours, 72 hours or 1 week." };
  const until = Date.now() + BREAK_LENGTHS[length];
  const note = cleanAwayNote(awayNote);
  const st = { ...activeStatus(), accountStatus: "break", paused: true, breakUntil: until, breakAwayNote: note };
  if (!live()) { writeDemoStatus(st); return { ok: true, demo: true, status: st }; }
  try {
    const r = await writeStatus({ accountStatus: "break", paused: true, breakUntil: Timestamp.fromMillis(until), breakAwayNote: note, pausedAt: null }, clearBillingRequest);
    return r.ok ? { ok: true, status: st } : r;
  } catch (e) { return fail(e); }
}
/** End a break early, or turn the profile back on after the timer. */
async function endBreak() {
  const st = activeStatus();
  if (!live()) { const was = readDemoStatus().accountStatus; if (was === "break") writeDemoStatus(st); return { ok: true, demo: true, status: was === "break" ? st : readDemoStatus() }; }
  try {
    const cur = await getDoc(doc(db, "bangle_profiles", auth.currentUser.uid));
    if (cur.exists() && cur.data().accountStatus === "paused") return { ok: true, status: { ...st, accountStatus: "paused", paused: true } };
    const r = await writeStatus({ accountStatus: "active", paused: false, breakUntil: null, breakAwayNote: "", pausedAt: null });
    return r.ok ? { ok: true, status: st } : r;
  } catch (e) { return fail(e); }
}
/** Pause account: stays paused until unpauseAccount(). pausePaidBand asks the server to freeze paid-band billing. */
async function pauseAccount(opts = {}) {
  const wantBand = opts.pausePaidBand === true;
  const st = { ...activeStatus(), accountStatus: "paused", paused: true, pausedAt: Date.now(), pausePaidBand: wantBand };
  if (!live()) { writeDemoStatus(st); return { ok: true, demo: true, status: st }; }
  try {
    const r = await writeStatus({ accountStatus: "paused", paused: true, pausedAt: serverTimestamp(), breakUntil: null, breakAwayNote: "" },
      wantBand ? { pausePaidBandRequest: true, pausePaidBandRequestedAt: serverTimestamp() } : clearBillingRequest);
    return r.ok ? { ok: true, status: st } : r;
  } catch (e) { return fail(e); }
}
/** Unpause account: back in Discover; any paid-band billing freeze request is withdrawn (server resumes billing). */
async function unpauseAccount() {
  const st = activeStatus();
  if (!live()) { const was = readDemoStatus().accountStatus; if (was === "paused") writeDemoStatus(st); return { ok: true, demo: true, status: was === "paused" ? st : readDemoStatus() }; }
  try {
    const cur = await getDoc(doc(db, "bangle_profiles", auth.currentUser.uid));
    if (cur.exists() && cur.data().accountStatus === "break" && settle({ accountStatus: "break", breakUntil: ms(cur.data().breakUntil) }).accountStatus === "break") return { ok: true, status: { ...st, accountStatus: "break", paused: true } };
    const r = await writeStatus({ accountStatus: "active", paused: false, pausedAt: null, breakUntil: null, breakAwayNote: "" }, clearBillingRequest);
    return r.ok ? { ok: true, status: st } : r;
  } catch (e) { return fail(e); }
}

// ---- Phase 3 Milestone 1 (Dec 27 2026): media, incoming likes, reactions, waitlist, Coming Soon ----
const MEDIA_MAX = 400000;
async function saveMedia(mediaId, kind, data) {
  if (!live()) return demo();
  if (auth.currentUser.isAnonymous) return { ok: false, message: "Sign in to save your profile online." };
  if (typeof data !== "string" || data.length > MEDIA_MAX) return { ok: false, message: "That file is too big to save." };
  try { await setDoc(doc(db, "bangle_profiles", auth.currentUser.uid, "media", mediaId), { kind, data, updatedAt: serverTimestamp() }); return { ok: true }; }
  catch (e) { return fail(e); }
}
async function deleteMedia(mediaId) {
  if (!live()) return demo();
  try { await deleteDoc(doc(db, "bangle_profiles", auth.currentUser.uid, "media", mediaId)); return { ok: true }; }
  catch (e) { return fail(e); }
}
async function loadMedia(uid) {
  if (!live()) return demo(null, { media: {} });
  try {
    const snap = await getDocs(collection(db, "bangle_profiles", uid || auth.currentUser.uid, "media"));
    const media = {};
    snap.forEach((d) => { media[d.id] = d.data().data; });
    return { ok: true, media };
  } catch (e) { return fail(e); }
}
async function loadMediaItem(uid, mediaId) {
  if (!live()) return demo(null, { data: null });
  try { const s = await getDoc(doc(db, "bangle_profiles", uid, "media", mediaId)); return { ok: true, data: s.exists() ? s.data().data : null }; }
  catch (e) { return fail(e); }
}
async function undoSwipe(toUid) {
  if (!live()) return demo();
  const uid = auth.currentUser.uid;
  try {
    try { await deleteDoc(doc(db, "bangle_likes", toUid + "_" + uid)); } catch (e) {}
    await deleteDoc(doc(db, "bangle_swipes", uid + "_" + toUid));
    return { ok: true };
  } catch (e) { return fail(e); }
}
/** Live list of people who liked me. Returns unsubscribe. */
function subscribeIncomingLikes(cb) {
  if (!live()) { cb([], demo()); return () => {}; }
  const q = query(collection(db, "bangle_likes"), where("toUid", "==", auth.currentUser.uid), limit(200));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => cb([], fail(e)));
}
const REACTIONS = ["❤️", "😂", "😮", "😢", "🔥", "👍"];
async function setReaction(matchId, messageId, emoji) {
  if (!live()) return demo();
  if (emoji && !REACTIONS.includes(emoji)) return { ok: false, message: "Unknown reaction." };
  try {
    await updateDoc(doc(db, "bangle_matches", matchId, "messages", messageId), { ["reactions." + auth.currentUser.uid]: emoji ? emoji : deleteField() });
    return { ok: true };
  } catch (e) { return fail(e); }
}

export const cityId = (c) => String(c || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
export const cityGoal = (c) => (["new-york", "new-york-city", "nyc", "los-angeles", "la"].includes(cityId(c)) ? 1500 : 500);
export const NOTIFY_GOAL = 1000;
const NOTIFY_FEATURES = ["double", "group", "events", "outTonight"];

async function rememberCounter(key, id, on) {
  try {
    const ref = doc(db, "bangle_private", auth.currentUser.uid);
    const s = await getDoc(ref);
    const st = (s.exists() && s.data().settings) || {};
    const list = new Set(Array.isArray(st[key]) ? st[key] : []);
    if (on) list.add(id); else list.delete(id);
    await setDoc(ref, { settings: { [key]: [...list].slice(0, 100) }, updatedAt: serverTimestamp() }, { merge: true });
  } catch (e) {}
}
async function getWaitlist(city) {
  const id = cityId(city);
  const base = { cityId: id, city: String(city || ""), members: 0, verified: 0, goal: cityGoal(id), open: false, joined: false };
  if (!live()) return demo(null, { waitlist: base });
  try {
    const [c, m] = await Promise.all([getDoc(doc(db, "bangle_waitlist", id)), getDoc(doc(db, "bangle_waitlist", id, "members", auth.currentUser.uid))]);
    return { ok: true, waitlist: { ...base, ...(c.exists() ? c.data() : {}), cityId: id, joined: m.exists() } };
  } catch (e) { return fail(e); }
}
async function setWaitlist(city, on = true) {
  if (!live()) return demo();
  const id = cityId(city), uid = auth.currentUser.uid;
  if (id.length < 2) return { ok: false, message: "Pick a city." };
  try {
    const cref = doc(db, "bangle_waitlist", id), mref = doc(db, "bangle_waitlist", id, "members", uid);
    const res = await runTransaction(db, async (tx) => {
      const [c, m, p] = await Promise.all([tx.get(cref), tx.get(mref), tx.get(doc(db, "bangle_profiles", uid))]);
      const cur = c.exists() ? c.data() : { city: String(city).slice(0, 80), members: 0, verified: 0, goal: cityGoal(id), open: false };
      if (on === m.exists()) return { ...cur, joined: on };
      const isV = p.exists() && p.data().verified === true;
      const wasV = m.exists() && m.data().verified === true;
      const members = cur.members + (on ? 1 : -1);
      const verified = cur.verified + (on ? (isV ? 1 : 0) : (wasV ? -1 : 0));
      const goal = cityGoal(id);
      const next = { city: cur.city, members, verified, goal, open: cur.open === true || verified >= goal, updatedAt: serverTimestamp() };
      tx.set(cref, next);
      if (on) tx.set(mref, { verified: isV, createdAt: serverTimestamp() }); else tx.delete(mref);
      return { ...next, joined: on };
    });
    await rememberCounter("waitlistCities", id, on);
    return { ok: true, waitlist: { ...res, cityId: id } };
  } catch (e) { return fail(e); }
}
async function getNotifyMe(city, feature) {
  const c = cityId(city), id = c + "__" + feature;
  const base = { city: c, feature, taps: 0, goal: NOTIFY_GOAL, unlocked: false, on: false };
  if (!live()) return demo(null, { counter: base });
  try {
    const [s, t] = await Promise.all([getDoc(doc(db, "bangle_coming_soon", id)), getDoc(doc(db, "bangle_coming_soon", id, "taps", auth.currentUser.uid))]);
    return { ok: true, counter: { ...base, ...(s.exists() ? s.data() : {}), on: t.exists() } };
  } catch (e) { return fail(e); }
}
async function setNotifyMe(city, feature, on = true) {
  if (!live()) return demo();
  if (!NOTIFY_FEATURES.includes(feature)) return { ok: false, message: "Unknown feature." };
  const c = cityId(city), id = c + "__" + feature, uid = auth.currentUser.uid;
  try {
    const cref = doc(db, "bangle_coming_soon", id), tref = doc(db, "bangle_coming_soon", id, "taps", uid);
    const res = await runTransaction(db, async (tx) => {
      const [s, t] = await Promise.all([tx.get(cref), tx.get(tref)]);
      const cur = s.exists() ? s.data() : { city: c, feature, taps: 0, goal: NOTIFY_GOAL, unlocked: false };
      if (on === t.exists()) return { ...cur, on };
      const taps = cur.taps + (on ? 1 : -1);
      const next = { city: c, feature, taps, goal: NOTIFY_GOAL, unlocked: cur.unlocked === true || taps >= NOTIFY_GOAL, updatedAt: serverTimestamp() };
      tx.set(cref, next);
      if (on) tx.set(tref, { createdAt: serverTimestamp() }); else tx.delete(tref);
      return { ...next, on };
    });
    await rememberCounter("notifyKeys", id, on);
    return { ok: true, counter: res };
  } catch (e) { return fail(e); }
}

// ---- Didit ID verification + Service Badges (Dec 27 2026, v=35) ----
// Live slots (set before the app loads; each is a Bangle backend URL, never a vendor API key):
//   window.BANGLE_DIDIT_ENDPOINT       POST -> { url, sessionId }   (creates a Didit session server-side)
//   window.BANGLE_NPI_PROXY            GET  ?number=... -> CMS NPPES v2.1 JSON (the CMS API blocks browser CORS)
//   window.BANGLE_WORK_EMAIL_ENDPOINT  POST { action:'send'|'confirm', email, role, code }
// Results are written by the server into bangle_verifications/{uid} and bangle_profiles/{uid}.roleBadges.
const slot = (k) => { const v = typeof window !== "undefined" ? window[k] : ""; return typeof v === "string" && /^https:\/\//.test(v) ? v : ""; };
export const SERVICE_BADGE_ROLES = ["firefighter", "police", "emt", "doctor", "nurse", "medical", "teacher", "military"];
async function authedFetch(url, body) {
  if (!live()) throw Object.assign(new Error("signin"), { code: "signin" });
  const token = await auth.currentUser.getIdToken();
  const res = await withTimeout(fetch(url, {
    method: body ? "POST" : "GET",
    headers: { Authorization: "Bearer " + token, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  }), 15000);
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}
const diditLive = () => !!slot("BANGLE_DIDIT_ENDPOINT");
async function startDiditVerification(opts = {}) {
  const url = slot("BANGLE_DIDIT_ENDPOINT");
  if (!url) return { ok: true, sandbox: true, provider: "didit", status: "sandbox" };
  if (!live()) return { ok: false, sandbox: false, message: "Please sign in to your account first." };
  try {
    const { status, data } = await authedFetch(url, { callback: opts.callback || "", consent: opts.consent === true });
    if (status >= 400 || !data.url || !/^https:\/\//.test(data.url)) return { ok: false, sandbox: false, message: "Couldn't start the ID check. Please try again." };
    return { ok: true, sandbox: false, provider: "didit", url: data.url, sessionId: data.sessionId || "", status: "pending" };
  } catch (e) { return { ok: false, sandbox: false, message: "Couldn't reach the ID check. Please try again." }; }
}
function diditStatusOf(d) {
  if (!d) return { status: "none" };
  const raw = String(d.status || "").toLowerCase();
  const status = raw === "approved" || raw === "verified" ? "approved" : raw === "declined" || raw === "rejected" ? "declined" : raw === "in review" || raw === "review" ? "review" : "pending";
  return { status, provider: d.provider || "didit", legalName: d.legalName || null, sessionId: d.sessionId || "" };
}
async function getDiditStatus() {
  if (!live()) return demo(null, { verification: { status: "none" } });
  try { const s = await getDoc(doc(db, "bangle_verifications", auth.currentUser.uid)); return { ok: true, verification: diditStatusOf(s.exists() ? s.data() : null) }; }
  catch (e) { return fail(e); }
}
function subscribeDiditStatus(cb) {
  if (!live()) return () => {};
  return onSnapshot(doc(db, "bangle_verifications", auth.currentUser.uid), (s) => cb(diditStatusOf(s.exists() ? s.data() : null)), () => cb({ status: "error" }));
}
const npiLive = () => !!slot("BANGLE_NPI_PROXY");
async function lookupNpi(number, role = "") {
  const url = slot("BANGLE_NPI_PROXY");
  if (!url) return { ok: false, sandbox: true };
  try {
    const u = url + (url.includes("?") ? "&" : "?") + "number=" + encodeURIComponent(number) + (role ? "&role=" + encodeURIComponent(role) : "");
    const { status, data } = await authedFetch(u);
    if (status >= 400) return { ok: false, message: "Couldn't check that NPI right now. Please try again." };
    return { ok: true, response: data };
  } catch (e) { return { ok: false, message: "Couldn't reach the NPI check. Please try again." }; }
}
const workEmailLive = () => !!slot("BANGLE_WORK_EMAIL_ENDPOINT");
async function sendWorkEmailCode(email, role) {
  const url = slot("BANGLE_WORK_EMAIL_ENDPOINT");
  if (!url) return { ok: false, sandbox: true };
  try { const { status, data } = await authedFetch(url, { action: "send", email, role }); return status < 400 && data.ok !== false ? { ok: true } : { ok: false, message: data.message || "Couldn't send the code. Please try again." }; }
  catch (e) { return { ok: false, message: "Couldn't send the code. Please try again." }; }
}
async function confirmWorkEmailCode(email, code, role) {
  const url = slot("BANGLE_WORK_EMAIL_ENDPOINT");
  if (!url) return { ok: false, sandbox: true };
  try { const { status, data } = await authedFetch(url, { action: "confirm", email, code, role }); return status < 400 && data.ok === true ? { ok: true } : { ok: false, message: data.message || "That code doesn't match." }; }
  catch (e) { return { ok: false, message: "Couldn't check the code. Please try again." }; }
}
async function submitServiceBadgeRequest(role, photo) {
  if (!live()) return demo();
  if (!SERVICE_BADGE_ROLES.includes(role)) return { ok: false, message: "Pick a Service Badge first." };
  if (typeof photo !== "string" || !photo.startsWith("data:image/jpeg;base64,") || photo.length > MEDIA_MAX) return { ok: false, message: "Please pick a photo." };
  try {
    const ref = doc(db, "bangle_service_badge_requests", auth.currentUser.uid);
    const cur = await getDoc(ref);
    if (cur.exists()) await deleteDoc(ref);
    await setDoc(ref, { role, photo, status: "pending", createdAt: serverTimestamp() });
    return { ok: true };
  } catch (e) { return fail(e); }
}
async function getServiceBadgeRequest() {
  if (!live()) return demo(null, { request: null });
  try { const s = await getDoc(doc(db, "bangle_service_badge_requests", auth.currentUser.uid)); return { ok: true, request: s.exists() ? s.data() : null }; }
  catch (e) { return fail(e); }
}
async function deleteServiceBadgeRequest() {
  if (!live()) return demo();
  try { await deleteDoc(doc(db, "bangle_service_badge_requests", auth.currentUser.uid)); return { ok: true }; }
  catch (e) { return fail(e); }
}

export const BangleBackend = {
  diditLive, startDiditVerification, getDiditStatus, subscribeDiditStatus, diditStatusOf,
  npiLive, lookupNpi, workEmailLive, sendWorkEmailCode, confirmWorkEmailCode,
  submitServiceBadgeRequest, getServiceBadgeRequest, deleteServiceBadgeRequest, SERVICE_BADGE_ROLES,
  init, subscribe, get state() { return state(); },
  get auth() { return auth; }, get db() { return db; },
  getIdNumber, formatIdNumber,
  signInWithGoogle, signInWithApple, signInWithX, connectProvider,
  saveMedia, deleteMedia, loadMedia, loadMediaItem, undoSwipe, subscribeIncomingLikes, setReaction,
  getWaitlist, setWaitlist, getNotifyMe, setNotifyMe, cityId, cityGoal, NOTIFY_GOAL, signInWithGoogleToken, signInWithAppleToken, switchToExistingAccount,
  signInWithSteadyHandEmail, signInExistingEmail, createSteadyHandAccount, resetPassword,
  continueAsGuest, signOut, deleteMyAccount,
  startPhoneSignIn, confirmPhoneCode, normalizePhone, linkedSignInMethods,
  saveProfile, loadProfile, savePrivate, loadPrivate, queryDiscoverFeed,
  recordSwipeAndCheckMatch, subscribeMatches, subscribeMessages, sendChatMessage, markRead, unmatch,
  blockUser, unblockUser, submitReport,
  listEvents, rsvpEvent, checkInToEvent, setEventVisibility, leaveEventCheckIn, listEventPeople, setInterested,
  setOutTonight, clearOutTonight, requestVerification, redeemPromoCode,
  getAccountStatus, startBreak, endBreak, pauseAccount, unpauseAccount, BREAK_LENGTHS,
};
export default BangleBackend;

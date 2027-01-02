// Family-side database access for the EOD Decision Day site.
// Families never sign in: knowing a code is what unlocks a placement, and only after release.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore(initializeApp({
  apiKey: "AIzaSyBz7Tjw7siXLx7cnCIZXhLzxy2YNI7ICxY",
  authDomain: "eod-placements.firebaseapp.com",
  projectId: "eod-placements",
  storageBucket: "eod-placements.firebasestorage.app",
  messagingSenderId: "435764044771",
  appId: "1:435764044771:web:909ba9ab04c50c97c6b6d6"
}));

window.EODdb = {
  // Family info: enrolment link and date, training times, key dates, info pack
  async settings() {
    const s = await getDoc(doc(db, "settings", "public"));
    if (!s.exists()) return null;
    const d = s.data();
    return { confirmBy: d.confirmBy || "", enrolUrl: d.enrolUrl || "", enrolBy: d.enrolBy || "", enrolByNew: d.enrolByNew || "", infoUrl: d.infoUrl || "",
      keyDates: d.keyDates || "", training: d.training || {}, division: d.division || {}, classes: d.classes || {} };
  },
  // The countdown. The database won't hand this over until the countdown start time, so nobody can see it early.
  // Returns { releaseAt } once the countdown has started, or null before then.
  async countdown() {
    try {
      const s = await getDoc(doc(db, "settings", "countdown"));
      if (!s.exists()) return null;
      const d = s.data();
      return d.releaseAt ? { releaseAt: d.releaseAt.toDate() } : null;
    } catch (e) {
      if (e && e.code === "permission-denied") return null;
      throw e;
    }
  },
  // { ...placement } if found, null if the code is wrong, { locked: true } if reveals aren't open yet
  async lookup(code) {
    try {
      const s = await getDoc(doc(db, "placements", code));
      return s.exists() ? { code, ...s.data() } : null;
    } catch (e) {
      if (e && e.code === "permission-denied") return { locked: true };
      throw e;
    }
  },
  async seasonOpened(code) {
    try { await updateDoc(doc(db, "placements", code), { seasonOpenedAt: serverTimestamp() }); } catch (e) {}
  },
  async opened(code) {
    try { await updateDoc(doc(db, "placements", code), { openedAt: serverTimestamp() }); } catch (e) {}
  },
  async respond(code, status, choice) {
    // choice: "now" (accept & enrol now) or "later" (accept now, enrol by the due date)
    await updateDoc(doc(db, "placements", code), { status, respondedAt: serverTimestamp(), ...(choice ? { enrolChoice: choice } : {}) });
  },
  // "Need help?" messages from the summary page: families can send one, only staff can read them
  async help(h) {
    await addDoc(collection(db, "help"), { code: h.code, athlete: h.athlete, teams: h.teams, topics: h.topics, note: h.note, email: h.email, status: "new", at: serverTimestamp() });
  },
  async second(code, on) {
    await updateDoc(doc(db, "placements", code), { secondInterest: !!on, secondAt: serverTimestamp() });
  },
  // Extra class and private lesson requests. One per athlete per style: the id is "<code>_cheer", "<code>_dance" or "<code>_extra".
  async lessonsFor(code) {
    const out = {};
    await Promise.all(["cheer", "dance", "extra"].map(async k => { try { const s = await getDoc(doc(db, "lessons", `${code}_${k}`)); out[k] = s.exists(); } catch (e) { out[k] = false; } }));
    return out;
  },
  async lesson(id, l) {
    await setDoc(doc(db, "lessons", id), { forCode: l.forCode, fromCode: l.fromCode, athlete: l.athlete, teams: l.teams, kind: l.kind, style: l.style, type: l.type,
      days: l.days, times: l.times, coaches: l.coaches, classes: l.classes, note: l.note, status: "new", at: serverTimestamp() });
  },
  async requestCode(r) {
    await addDoc(collection(db, "requests"), { first: r.first, last: r.last, dob: r.dob, email: r.email, ...(r.phone ? { phone: r.phone } : {}), status: "new", at: serverTimestamp() });
  }
};
window.dispatchEvent(new Event("eoddb"));

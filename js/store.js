/* طبقة التخزين: Firebase لو الإعدادات موجودة، وإلا وضع تجريبي في المتصفح */
import { firebaseConfig } from './firebase-config.js';
import { DEFAULT_ITEMS, DEFAULT_OFFERS } from './data.js';
import { REST, defaultItems } from './rest.js';

// ?demo في الرابط = وضع تجريبي (للتجربة بس، ما يلمسش قاعدة البيانات)
const DEMO = new URLSearchParams(location.search).has('demo');
export const MODE = firebaseConfig && !DEMO ? 'firebase' : 'local';
const V = '10.12.2';
const LS = 'sw-menu-demo';
let fb = null;

async function firebase() {
  if (fb) return fb;
  const [app, fs, auth] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`)
  ]);
  const a = app.initializeApp(firebaseConfig);
  fb = { fs, au: auth, db: fs.getFirestore(a), auth: auth.getAuth(a) };
  return fb;
}

const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);
const clone = x => JSON.parse(JSON.stringify(x));

/* ---------- القراءة ---------- */
const COLS = ['items', 'offers', 'bm_items', 'bh_items'];
function defaultsFor(col) {
  if (col === 'items') return DEFAULT_ITEMS;
  if (col === 'offers') return DEFAULT_OFFERS;
  if (col === 'bm_items') return defaultItems('bm');
  if (col === 'bh_items') return defaultItems('bh');
  return [];
}
function localData() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(LS)); } catch (e) {}
  if (!d || typeof d !== 'object') d = {};
  for (const c of COLS) if (!Array.isArray(d[c])) d[c] = clone(defaultsFor(c));
  return d;
}

/* يقرا مجموعة وحدة. لو فاضية في قاعدة البيانات يرجّع الأصناف الأساسية و seeded = false */
async function loadCol(col) {
  if (MODE === 'local') return { list: localData()[col].sort(byOrder), seeded: true };
  const { fs, db } = await firebase();
  const snap = await fs.getDocs(fs.collection(db, col));
  const list = snap.docs.map(d => ({ ...d.data(), id: d.id }));
  if (!list.length) return { list: clone(defaultsFor(col)), seeded: false };
  return { list: list.sort(byOrder), seeded: true };
}

export async function loadMenu() {
  const [it, of] = await Promise.all([loadCol('items'), loadCol('offers')]);
  if (!it.seeded) return { items: clone(DEFAULT_ITEMS), offers: clone(DEFAULT_OFFERS), seeded: false };
  return { items: it.list, offers: of.list, seeded: true };
}

/* أصناف بيلاميا (bm) ولا برجر هاوس (bh) */
export async function loadItems(r) {
  const { list, seeded } = await loadCol(REST[r].col);
  return { items: list, seeded };
}

/* ---------- الكتابة (لوحة التحكم) ---------- */
export async function save(col, obj) {
  if (MODE === 'local') {
    const d = localData(); const arr = d[col];
    const k = arr.findIndex(x => x.id === obj.id);
    if (k >= 0) arr[k] = obj; else arr.push(obj);
    try { localStorage.setItem(LS, JSON.stringify(d)); }
    catch (e) { throw new Error('مساحة الوضع التجريبي تعبّت. جرّب صورة أصغر.'); }
    return;
  }
  const { fs, db } = await firebase();
  const { id, ...data } = obj;
  await fs.setDoc(fs.doc(db, col, id), data);
}

export async function remove(col, id) {
  if (MODE === 'local') {
    const d = localData(); d[col] = d[col].filter(x => x.id !== id);
    localStorage.setItem(LS, JSON.stringify(d)); return;
  }
  const { fs, db } = await firebase();
  await fs.deleteDoc(fs.doc(db, col, id));
}

/* أول مرة: ننقلوا المنيو الأساسي لقاعدة البيانات */
export async function seed(r = 'sw') {
  if (MODE === 'local') return;
  const { fs, db } = await firebase();
  const b = fs.writeBatch(db);
  if (r === 'sw') {
    DEFAULT_ITEMS.forEach(({ id, ...x }) => b.set(fs.doc(db, 'items', id), x));
    DEFAULT_OFFERS.forEach(({ id, ...x }) => b.set(fs.doc(db, 'offers', id), x));
  } else {
    defaultItems(r).forEach(({ id, ...x }) => b.set(fs.doc(db, REST[r].col, id), x));
  }
  await b.commit();
}

export function resetDemo() { localStorage.removeItem(LS); }

/* ---------- الدخول ---------- */
export async function onUser(cb) {
  if (MODE === 'local') { cb(sessionStorage.getItem('sw-demo-in') ? { email: 'تجريبي' } : null); return; }
  const { au, auth } = await firebase();
  au.onAuthStateChanged(auth, cb);
}
export async function login(email, pass) {
  if (MODE === 'local') { sessionStorage.setItem('sw-demo-in', '1'); return; }
  const { au, auth } = await firebase();
  await au.signInWithEmailAndPassword(auth, email, pass);
}
export async function resetPassword(email) {
  if (MODE === 'local') return;
  const { au, auth } = await firebase();
  auth.languageCode = 'ar';
  await au.sendPasswordResetEmail(auth, email);
}
export async function logout() {
  if (MODE === 'local') { sessionStorage.removeItem('sw-demo-in'); return; }
  const { au, auth } = await firebase();
  await au.signOut(auth);
}

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* طبقة التخزين: Firebase لو الإعدادات موجودة، وإلا وضع تجريبي في المتصفح */
import { firebaseConfig } from './firebase-config.js';
import { DEFAULT_ITEMS, DEFAULT_OFFERS } from './data.js';

export const MODE = firebaseConfig ? 'firebase' : 'local';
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
function localData() {
  try { const d = JSON.parse(localStorage.getItem(LS)); if (d && d.items) return d; } catch (e) {}
  return { items: clone(DEFAULT_ITEMS), offers: clone(DEFAULT_OFFERS) };
}

export async function loadMenu() {
  if (MODE === 'local') { const d = localData(); return { items: d.items.sort(byOrder), offers: d.offers.sort(byOrder), seeded: true }; }
  const { fs, db } = await firebase();
  const [it, of] = await Promise.all([fs.getDocs(fs.collection(db, 'items')), fs.getDocs(fs.collection(db, 'offers'))]);
  const items = it.docs.map(d => ({ ...d.data(), id: d.id }));
  const offers = of.docs.map(d => ({ ...d.data(), id: d.id }));
  if (!items.length) return { items: clone(DEFAULT_ITEMS), offers: clone(DEFAULT_OFFERS), seeded: false };
  return { items: items.sort(byOrder), offers: offers.sort(byOrder), seeded: true };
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
export async function seed() {
  if (MODE === 'local') return;
  const { fs, db } = await firebase();
  const b = fs.writeBatch(db);
  DEFAULT_ITEMS.forEach(({ id, ...x }) => b.set(fs.doc(db, 'items', id), x));
  DEFAULT_OFFERS.forEach(({ id, ...x }) => b.set(fs.doc(db, 'offers', id), x));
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

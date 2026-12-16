/* =========================================================
   المطاعم الثلاثة: الأقسام متاع كل واحد، والأصناف الأساسية
   (تستعمل أول مرة بس، وبعدها كل شيء يتعدّل من لوحة التحكم).
   ========================================================= */
import { BM_WINTER, BM_SECTIONS } from './bellamia-data.js';
import { BH_SECTIONS } from './burger-data.js';

export const REST = {
  sw: { name: 'Slice & Wing', logo: 'img/logo.webp', page: 'slicewing.html' },
  bm: {
    name: 'بيلاميا', logo: 'img/bm/logo.png', page: 'bellamia.html', col: 'bm_items', withEn: true,
    cats: [{ id: 'winter', title: 'شتاء بيلاميا', icon: 'snow' }, ...BM_SECTIONS.map(s => ({ id: s.id, title: s.title, icon: s.icon }))]
  },
  bh: {
    name: 'برجر هاوس', logo: 'img/bh/logo-round.png', page: 'burger.html', col: 'bh_items', withTag: true,
    cats: BH_SECTIONS.map(s => ({ id: s.id, title: s.name, icon: s.icon }))
  }
};

/* شكل الصنف: price = السعر الأساسي (ممكن فاضي)، vars = أنواع ثانية بأسعارها (مثلاً دبل) */
const item = (id, cat, order, o) => ({ id, cat, order, hidden: false, name: '', en: '', price: null, vars: null, tag: '', icon: '', note: '', img: null, ...o });

export function defaultItems(r) {
  if (r === 'bm') {
    const out = BM_WINTER.map((w, n) => item('bm-' + w.id, 'winter', n + 1, { name: w.name, en: w.en, price: w.p, img: w.img, note: w.note || '' }));
    for (const s of BM_SECTIONS) s.items.forEach((it, n) => out.push(item(`bm-${s.id}-${n + 1}`, s.id, n + 1, {
      name: it.name, en: it.en || '', price: it.vOnly || it.p == null ? null : it.p, vars: it.v ? it.v.map(v => ({ n: v.n, p: v.p })) : null, icon: it.icon || ''
    })));
    return out;
  }
  if (r === 'bh') {
    const out = [];
    for (const s of BH_SECTIONS) s.items.forEach((it, n) => out.push(item(`bh-${s.id}-${n + 1}`, s.id, n + 1, {
      name: it.n, price: it.p, vars: it.d ? [{ n: 'دبل', p: it.d }] : null, tag: it.tag || ''
    })));
    return out;
  }
  return [];
}

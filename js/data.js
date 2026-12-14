/* =========================================================
   البيانات الأساسية للمنيو (من المنيو المطبوع).
   هذي تستعمل أول مرة بس، وبعدها كل شيء يتعدّل من لوحة التحكم.
   ========================================================= */

export const CATS = [
  { id: 'offers',  title: 'العروض',       en: 'OFFERS' },
  { id: 'pizza',   title: 'البيتزا',      en: 'PIZZA',         type: 'grid' },
  { id: 'half',    title: 'بيتزا ½ متر',  en: 'HALF METER',    type: 'half' },
  { id: 'chicken', title: 'كنتاكي',       en: 'FRIED CHICKEN', type: 'grid' },
  { id: 'pastry',  title: 'المعجنات',     en: 'PASTRIES',      type: 'grid' },
  { id: 'extras',  title: 'الإضافات',     en: 'EXTRAS',        type: 'adds' }
];

/* نكهات النص متر ← صورة البيتزا اللي تطلع في الجزء متاعها */
export const FLAVORS = {
  'موزاريلا': 'img/pz-margherita.webp',
  'مارغريت':  'img/pz-margherita.webp',
  'دجاج':     'img/pz-chicken.webp',
  'تن':       'img/pz-tuna.webp',
  'بولونيز':  'img/pz-bolognese.webp',
  'خضروات':   'img/pz-veggie.webp',
  'باباروني': 'img/pz-pepperoni.webp',
  'رانش':     'img/pz-ranch.webp',
  'جمبري':    'img/pz-shrimp.webp',
  'فواكه البحر': 'img/pz-seafood.webp',
  'كباب':     'img/pz-kebab.webp'
};

const i = (id, cat, order, o) => ({ id, cat, order, hidden: false, name: '', en: '', desc: '', price: null, vars: null, flavors: null, img: null, ...o });

export const DEFAULT_ITEMS = [
  i('p1', 'pizza', 1, { name: 'بيتزا مارغريت', en: 'Margherita', price: 23, img: 'img/pz-margherita.webp', desc: 'عجينة بيتزا طرية مدهونة بصوص طماطم إيطالي، عليها جبنة موزاريلا ذايبة، ومرشوشة بالأوريغانو وورق الريحان وشوية زيت زيتون.' }),
  i('p2', 'pizza', 2, { name: 'بيتزا باباروني', en: 'Pepperoni', price: 28, img: 'img/pz-pepperoni.webp', desc: 'صوص طماطم وجبنة موزاريلا، مغطية بشرائح باباروني (البقري عادةً عندنا) ورشة أوريغانو.' }),
  i('p3', 'pizza', 3, { name: 'بيتزا تن', en: 'Tuna', price: 28, img: 'img/pz-tuna.webp', desc: 'صوص طماطم وجبنة موزاريلا، عليها قطع تن مع بصل وزيتون أسود وفلفل حلو، ومرشوشة بالأوريغانو.' }),
  i('p4', 'pizza', 4, { name: 'بيتزا دجاج', en: 'Chicken', price: 28, img: 'img/pz-chicken.webp', desc: 'عجينة بيتزا طرية مدهونة بصوص طماطم إيطالي، عليها جبنة موزاريلا ذايبة، ومرشوشة بالأوريغانو وورق الريحان وشوية زيت زيتون.' }),
  i('p5', 'pizza', 5, { name: 'بيتزا بولونيز', en: 'Bolognese', price: 28, img: 'img/pz-bolognese.webp', desc: 'صوص بولونيز باللحم المفروم المطبوخ بالطماطم والبهارات، عليه جبنة موزاريلا ورشة أوريغانو.' }),
  i('p6', 'pizza', 6, { name: 'بيتزا رانش', en: 'Ranch', price: 28, img: 'img/pz-ranch.webp', desc: 'صوص رانش كريمي بدل صوص الطماطم، عليه دجاج متبّل وجبنة موزاريلا وفقاع وفلفل حلو.' }),
  i('p7', 'pizza', 7, { name: 'بيتزا خضروات وفقاع', en: 'Veggie & Mushroom', price: 26, img: 'img/pz-veggie.webp', desc: 'صوص طماطم وجبنة موزاريلا، عليها فقاع وفلفل حلو ملوّن وبصل وزيتون أسود وطماطم، ومرشوشة بالأوريغانو.' }),
  i('p8', 'pizza', 8, { name: 'بيتزا جمبري', en: 'Shrimp', price: 32, img: 'img/pz-shrimp.webp', desc: 'صوص طماطم وجبنة موزاريلا، عليها جمبري متبّل بالثوم والبقدونس مع فلفل حلو، ومرشوشة بالأوريغانو.' }),
  i('p9', 'pizza', 9, { name: 'بيتزا فواكه البحر', en: 'Seafood', price: 34, img: 'img/pz-seafood.webp', desc: 'صوص طماطم وجبنة موزاريلا، عليها خلطة مأكولات بحرية فيها جمبري وكاليماري وتن، مع ثوم وبقدونس.' }),
  i('p10', 'pizza', 10, { name: 'بيتزا دورين', en: 'Doreen', price: 34, desc: 'صوص رانش كريمي بدل صوص الطماطم، عليه دجاج متبّل وجبنة موزاريلا وفقاع وفلفل حلو.' }),
  i('p11', 'pizza', 11, { name: 'بيتزا كباب', en: 'Kebab', price: 36, img: 'img/pz-kebab.webp', desc: 'صوص طماطم وجبنة موزاريلا، عليها قطع كباب لحم متبّل مع بصل وطماطم وفلفل حلو.' }),

  i('hm1', 'half', 1, { name: 'بيتزا نص متر', en: 'Half Meter Pizza', price: 40, flavors: ['موزاريلا', 'دجاج', 'تن'] }),
  i('hm2', 'half', 2, { name: 'بيتزا نص متر', en: 'Half Meter Pizza', price: 42, flavors: ['تن', 'بولونيز', 'خضروات'] }),
  i('hm3', 'half', 3, { name: 'بيتزا نص متر', en: 'Half Meter Pizza', price: 40, flavors: ['خضروات', 'باباروني', 'دجاج'] }),

  i('k3', 'chicken', 1, { name: 'وجبة 3 قطع', en: '3 Pieces Meal', price: 29, img: 'img/meal-3.webp', desc: 'قطع دجاج مقلي مقرمش، معاهم خبز وصوص وكاتشب وكول سلو.' }),
  i('k6', 'chicken', 2, { name: 'وجبة 6 قطع', en: '6 Pieces Meal', price: 55, img: 'img/meal-6.webp', desc: 'قطع دجاج مقلي مقرمش، معاهم خبز وصوص و1 رز وكاتشب وكول سلو وبطاطا XL.' }),
  i('k12', 'chicken', 3, { name: 'وجبة 12 قطعة', en: '12 Pieces Meal', price: 109, img: 'img/bucket-12.webp', desc: 'قطع دجاج مقلي مقرمش، معاهم خبز وصوص و2 رز وكاتشب وكول سلو و2 بطاطا.' }),
  i('ks', 'chicken', 4, { name: 'وجبة ستربس 6 قطع', en: '6 Strips Meal', price: 35, desc: '6 قطع ستربس دجاج مقرمش، معاهم بطاطا وصوص وخبز وكول سلو.' }),
  i('kw', 'chicken', 5, { name: 'وجبة وينجز', en: 'Wings Meal', price: 24, desc: 'أجنحة دجاج مقرمشة معاها بطاطا وصوص.' }),
  i('max', 'chicken', 6, { name: 'وجبة ماكس', en: 'Max Meal', price: 97, desc: '5 قطع كنتاكي و5 قطع ستربس و5 وينجز، معاهم خبز وصوص و2 رز وكاتشب وكول سلو وبطاطا XL.' }),

  i('b1', 'pastry', 1, { name: 'باقيت', en: 'Baguette', img: 'img/baguette.webp', vars: [{ n: 'دجاج', p: 25 }, { n: 'لحم', p: 26 }], desc: 'خبز باقيت محشي بالدجاج أو باللحم المتبّل، مع جبنة موزاريلا ذايبة وخضرة وصوص.' }),
  i('b2', 'pastry', 2, { name: 'كالزوني', en: 'Calzone', img: 'img/calzone.webp', vars: [{ n: 'دجاج', p: 23 }, { n: 'لحم', p: 24 }], desc: 'عجينة بيتزا مطوية ومقفولة، محشية بالدجاج أو باللحم مع جبنة موزاريلا وصوص طماطم وخضرة، ومخبوزة في الفرن.' }),
  i('b3', 'pastry', 3, { name: 'مقلوبة', en: 'Maqlouba', img: 'img/maqlouba.webp', vars: [{ n: 'دجاج', p: 25 }, { n: 'لحم', p: 26 }, { n: 'فاهيتا', p: 25 }], desc: 'خبز باقيت محشي بالدجاج أو باللحم المتبّل، مع جبنة موزاريلا ذايبة وخضرة وصوص.' }),

  i('e1', 'extras', 1, { name: 'صوص', price: 2, img: 'img/sauce.webp' }),
  i('e2', 'extras', 2, { name: 'مشروب غازي', price: 4, img: 'img/drink.webp' }),
  i('e3', 'extras', 3, { name: 'صحن رز', price: 6, img: 'img/rice.webp' }),
  i('e4', 'extras', 4, { name: 'بطاطا', price: 7, img: 'img/fries.webp' })
];

/* العروض:
   mode: 'details' ← صورة على اليسار وكلام على اليمين (السعر اختياري)
   mode: 'image'   ← صورة بس تعبي الكرت كامل
   itemId ← لو مربوط بصنف: لما يدوس عليه يفتح الصنف، ولو ما فيش صورة ياخذ صورة الصنف */
const o = (id, order, x) => ({ id, order, hidden: false, mode: 'details', tag: '', title: '', text: '', price: null, img: null, itemId: null, ...x });
export const DEFAULT_OFFERS = [
  o('o1', 1, { tag: 'بيتزا ½ متر', title: 'بيتزا نص متر', text: 'موزاريلا • دجاج • تن', price: 40, itemId: 'hm1' }),
  o('o2', 2, { tag: 'كنتاكي', title: 'وجبة 12 قطعة', text: 'قطع دجاج مقلي مقرمش، معاهم خبز وصوص و2 رز وكاتشب وكول سلو و2 بطاطا.', price: 109, itemId: 'k12' }),
  o('o3', 3, { tag: 'كنتاكي', title: 'وجبة ماكس', text: '5 قطع كنتاكي و5 قطع ستربس و5 وينجز، معاهم خبز وصوص و2 رز وكاتشب وكول سلو وبطاطا XL.', price: 97, itemId: 'max' })
];

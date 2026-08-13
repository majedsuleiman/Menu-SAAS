export const currentUser = {
  name: 'Layla Al-Rashid',
  email: 'layla@bloomcoffee.co',
  role: 'Owner',
  plan: 'Pro',
  avatar: 'LR'
};

export const business = {
  name_en: 'Bloom Coffee',
  name_ar: 'بلوم كوفي',
  slug: 'bloom-coffee',
  country: 'Jordan',
  currency: 'JOD',
  logoInitials: 'BC',
  defaultLanguage: 'en',
  primaryColor: '#065f46'
};

export const branches = [
  { id: 'b_amman', name_en: 'Amman — Abdoun', name_ar: 'عمّان — عبدون', address: 'Abdoun Circle, Amman' },
  { id: 'b_irbid', name_en: 'Irbid — University St.', name_ar: 'إربد — شارع الجامعة', address: 'University Street, Irbid' },
  { id: 'b_aqaba', name_en: 'Aqaba — Corniche', name_ar: 'العقبة — الكورنيش', address: 'Corniche, Aqaba' }
];

export const staff = [
  { id: 's1', name: 'Layla Al-Rashid', email: 'layla@bloomcoffee.co', role: 'Owner', initials: 'LR' },
  { id: 's2', name: 'Omar Haddad', email: 'omar@bloomcoffee.co', role: 'Manager', initials: 'OH' },
  { id: 's3', name: 'Sara Malik', email: 'sara@bloomcoffee.co', role: 'Staff', initials: 'SM' }
];

export const stats = {
  menus: 4,
  branches: 3,
  views: 12480,
  dishes: 62
};

const now = new Date();
const daysAgo = (n) => new Date(now.getTime() - n * 86400000).toISOString();

// Palette of themes a client can pick per menu
export const menuThemes = [
  { id: 'emerald', name: 'Emerald', color: '#059669', accentClass: 'from-brand-500 to-brand-700' },
  { id: 'amber', name: 'Amber', color: '#d97706', accentClass: 'from-amber-400 to-amber-600' },
  { id: 'charcoal', name: 'Charcoal', color: '#232827', accentClass: 'from-ink-700 to-ink-900' },
  { id: 'terracotta', name: 'Terracotta', color: '#c2410c', accentClass: 'from-orange-500 to-red-600' },
  { id: 'plum', name: 'Plum', color: '#7c3aed', accentClass: 'from-violet-500 to-purple-700' },
  { id: 'ocean', name: 'Ocean', color: '#0369a1', accentClass: 'from-sky-500 to-blue-700' },
  { id: 'rose', name: 'Rose', color: '#be185d', accentClass: 'from-pink-500 to-rose-600' },
  { id: 'forest', name: 'Forest', color: '#166534', accentClass: 'from-green-700 to-emerald-900' }
];

export function themeById(id) {
  return menuThemes.find((t) => t.id === id) || menuThemes[0];
}

export const menus = [
  {
    id: 'm_main',
    slug: 'main',
    name_en: 'Main Menu',
    name_ar: 'القائمة الرئيسية',
    status: 'published',
    productsCount: 24,
    views: 6420,
    updatedAt: daysAgo(1),
    themeId: 'emerald',
    defaultLanguage: 'en'
  },
  {
    id: 'm_breakfast',
    slug: 'breakfast',
    name_en: 'Breakfast Menu',
    name_ar: 'قائمة الإفطار',
    status: 'published',
    productsCount: 14,
    views: 2810,
    updatedAt: daysAgo(3),
    themeId: 'amber',
    defaultLanguage: 'en'
  },
  {
    id: 'm_drinks',
    slug: 'drinks',
    name_en: 'Drinks Menu',
    name_ar: 'قائمة المشروبات',
    status: 'draft',
    productsCount: 18,
    views: 1290,
    updatedAt: daysAgo(6),
    themeId: 'charcoal',
    defaultLanguage: 'en'
  },
  {
    id: 'm_ramadan',
    slug: 'ramadan',
    name_en: 'Ramadan Menu',
    name_ar: 'قائمة رمضان',
    status: 'scheduled',
    productsCount: 12,
    views: 1960,
    updatedAt: daysAgo(10),
    themeId: 'plum',
    defaultLanguage: 'ar'
  }
];

export const categories = {
  m_main: [
    { id: 'c_coffee', name_en: 'Coffee', name_ar: 'قهوة', count: 8 },
    { id: 'c_cold', name_en: 'Cold Drinks', name_ar: 'مشروبات باردة', count: 6 },
    { id: 'c_bakery', name_en: 'Bakery', name_ar: 'مخبوزات', count: 5 },
    { id: 'c_desserts', name_en: 'Desserts', name_ar: 'حلويات', count: 5 }
  ],
  m_breakfast: [
    { id: 'c_savoury', name_en: 'Savoury', name_ar: 'مالح', count: 6 },
    { id: 'c_sweet', name_en: 'Sweet', name_ar: 'حلو', count: 4 },
    { id: 'c_eggs', name_en: 'Eggs', name_ar: 'بيض', count: 4 }
  ],
  m_drinks: [
    { id: 'c_espresso', name_en: 'Espresso', name_ar: 'إسبريسو', count: 5 },
    { id: 'c_matcha', name_en: 'Matcha', name_ar: 'ماتشا', count: 4 },
    { id: 'c_seasonal', name_en: 'Seasonal', name_ar: 'موسمي', count: 9 }
  ],
  m_ramadan: [
    { id: 'c_iftar', name_en: 'Iftar', name_ar: 'إفطار', count: 5 },
    { id: 'c_suhoor', name_en: 'Suhoor', name_ar: 'سحور', count: 4 },
    { id: 'c_juice', name_en: 'Cold Juices', name_ar: 'عصائر باردة', count: 3 }
  ]
};

// products: name_en, name_ar, description_en, description_ar, price, originalPrice (optional -> discounted)
export const products = {
  c_coffee: [
    { id: 'p1', name_en: 'Spanish Latte', name_ar: 'سبانيش لاتيه', description_en: 'Espresso, steamed milk, and a touch of condensed milk.', description_ar: 'إسبريسو وحليب مبخّر مع لمسة من الحليب المكثف.', price: 2.20, originalPrice: 2.80, available: true, image: null, tone: 'from-amber-100 to-amber-300', tag_en: 'Bestseller', tag_ar: 'الأكثر مبيعًا' },
    { id: 'p2', name_en: 'Americano', name_ar: 'أمريكانو', description_en: 'Rich double espresso, hot water.', description_ar: 'إسبريسو مضاعف مع ماء ساخن.', price: 1.50, available: true, image: null, tone: 'from-ink-100 to-ink-300' },
    { id: 'p3', name_en: 'Cappuccino', name_ar: 'كابتشينو', description_en: 'Espresso topped with velvety milk foam.', description_ar: 'إسبريسو مع رغوة حليب ناعمة.', price: 1.90, available: true, image: null, tone: 'from-cream-200 to-amber-200' },
    { id: 'p4', name_en: 'Flat White', name_ar: 'فلات وايت', description_en: 'Double ristretto with silky microfoam.', description_ar: 'ريستريتو مضاعف مع رغوة حريرية.', price: 2.00, available: true, image: null, tone: 'from-amber-50 to-amber-200' },
    { id: 'p5', name_en: 'V60 Pour Over', name_ar: 'في60 مقطّرة', description_en: 'Single-origin, hand-brewed, floral notes.', description_ar: 'حبوب مفردة المنشأ، تخمير يدوي بنكهات زهرية.', price: 2.80, originalPrice: 3.20, available: true, image: null, tone: 'from-brand-100 to-brand-300', tag_en: 'New', tag_ar: 'جديد' },
    { id: 'p6', name_en: 'Macchiato', name_ar: 'ماكياتو', description_en: 'Espresso marked with a dab of milk.', description_ar: 'إسبريسو مع لمسة حليب.', price: 1.60, available: false, image: null, tone: 'from-ink-100 to-ink-200' },
    { id: 'p7', name_en: 'Cortado', name_ar: 'كورتادو', description_en: 'Equal parts espresso and warm milk.', description_ar: 'كميات متساوية من الإسبريسو والحليب الدافئ.', price: 1.80, available: true, image: null, tone: 'from-amber-100 to-amber-200' },
    { id: 'p8', name_en: 'Mocha', name_ar: 'موكا', description_en: 'Espresso, chocolate, and steamed milk.', description_ar: 'إسبريسو وشوكولاتة وحليب مبخّر.', price: 2.40, available: true, image: null, tone: 'from-brand-200 to-brand-400' }
  ],
  c_cold: [
    { id: 'p9', name_en: 'Iced Latte', name_ar: 'آيسد لاتيه', description_en: 'Espresso poured over ice with cold milk.', description_ar: 'إسبريسو على الثلج مع حليب بارد.', price: 2.10, available: true, image: null, tone: 'from-brand-100 to-brand-300' },
    { id: 'p10', name_en: 'Iced Spanish Latte', name_ar: 'آيسد سبانيش لاتيه', description_en: 'Chilled classic with condensed sweetness.', description_ar: 'كلاسيكي بارد مع حلاوة الحليب المكثف.', price: 2.50, originalPrice: 3.10, available: true, image: null, tone: 'from-amber-200 to-amber-400' },
    { id: 'p11', name_en: 'Cold Brew', name_ar: 'كولد برو', description_en: 'Slow-steeped 18 hours. Smooth and bold.', description_ar: 'منقوع ببطء لمدة 18 ساعة. ناعم وقوي.', price: 2.30, available: true, image: null, tone: 'from-ink-200 to-ink-400' },
    { id: 'p12', name_en: 'Iced Matcha', name_ar: 'آيسد ماتشا', description_en: 'Ceremonial grade matcha with cold milk.', description_ar: 'ماتشا فاخرة مع حليب بارد.', price: 2.80, available: true, image: null, tone: 'from-brand-200 to-brand-400' },
    { id: 'p13', name_en: 'Lemonade', name_ar: 'ليموناضة', description_en: 'Fresh lemons, mint, sparkling water.', description_ar: 'ليمون طازج ونعناع وماء غازي.', price: 1.90, available: true, image: null, tone: 'from-amber-100 to-brand-200' },
    { id: 'p14', name_en: 'Peach Iced Tea', name_ar: 'شاي مثلج بالخوخ', description_en: 'Black tea, peach purée, lemon.', description_ar: 'شاي أسود وبيوريه الخوخ وليمون.', price: 2.00, available: false, image: null, tone: 'from-amber-100 to-amber-300' }
  ],
  c_bakery: [
    { id: 'p15', name_en: 'Butter Croissant', name_ar: 'كرواسون بالزبدة', description_en: 'Flaky, buttery, baked in-house daily.', description_ar: 'مقرمش وبطبقات الزبدة، يُخبز يوميًا.', price: 1.50, available: true, image: null, tone: 'from-amber-200 to-amber-400' },
    { id: 'p16', name_en: 'Almond Croissant', name_ar: 'كرواسون باللوز', description_en: 'Double-baked with almond cream.', description_ar: 'مخبوز مرتين مع كريمة اللوز.', price: 1.90, originalPrice: 2.30, available: true, image: null, tone: 'from-amber-100 to-amber-300' },
    { id: 'p17', name_en: 'Sourdough Loaf', name_ar: 'خبز العجين المخمّر', description_en: '72-hour fermented, blistered crust.', description_ar: 'عجينة مخمّرة 72 ساعة مع قشرة مقرمشة.', price: 3.20, available: true, image: null, tone: 'from-cream-200 to-amber-200' },
    { id: 'p18', name_en: 'Pain au Chocolat', name_ar: 'بان أو شوكولا', description_en: 'Laminated dough with dark chocolate.', description_ar: 'عجينة مطبقة مع شوكولاتة داكنة.', price: 1.70, available: true, image: null, tone: 'from-ink-100 to-ink-300' },
    { id: 'p19', name_en: 'Cinnamon Roll', name_ar: 'رول القرفة', description_en: 'Warm, gooey, cream cheese glaze.', description_ar: 'دافئ ولزج مع كريمة الجبنة.', price: 2.00, available: true, image: null, tone: 'from-amber-200 to-amber-500' }
  ],
  c_desserts: [
    { id: 'p20', name_en: 'Cheesecake', name_ar: 'تشيز كيك', description_en: 'New York style, seasonal berry.', description_ar: 'على الطريقة النيويوركية مع توت الموسم.', price: 2.60, available: true, image: null, tone: 'from-cream-200 to-amber-200' },
    { id: 'p21', name_en: 'Tiramisu', name_ar: 'تيراميسو', description_en: 'Espresso, mascarpone, cocoa.', description_ar: 'إسبريسو وماسكاربوني وكاكاو.', price: 2.80, available: true, image: null, tone: 'from-ink-100 to-amber-200' },
    { id: 'p22', name_en: 'Basque Cheesecake', name_ar: 'تشيز كيك باسكي', description_en: 'Burnt top, creamy centre.', description_ar: 'قمة محمّرة ووسط كريمي.', price: 3.00, originalPrice: 3.60, available: true, image: null, tone: 'from-amber-100 to-amber-400', tag_en: 'Featured', tag_ar: 'مميز' },
    { id: 'p23', name_en: 'Pistachio Éclair', name_ar: 'إكلير الفستق', description_en: 'Choux, pistachio cream, glaze.', description_ar: 'شو مع كريمة الفستق وغلاس.', price: 2.30, available: true, image: null, tone: 'from-brand-100 to-brand-300' },
    { id: 'p24', name_en: 'Lemon Tart', name_ar: 'تارت الليمون', description_en: 'Buttery shortcrust, lemon curd.', description_ar: 'عجينة زبدة مع كريمة الليمون.', price: 2.40, available: false, image: null, tone: 'from-amber-100 to-amber-300' }
  ],
  c_savoury: [
    { id: 'p25', name_en: 'Avocado Toast', name_ar: 'توست الأفوكادو', description_en: 'Sourdough, smashed avocado, chili flakes.', description_ar: 'خبز مخمّر وأفوكادو مهروس ورقائق فلفل.', price: 3.50, available: true, image: null, tone: 'from-brand-100 to-brand-300' },
    { id: 'p26', name_en: 'Smoked Salmon Bagel', name_ar: 'بيغل بسلمون مدخّن', description_en: 'Cream cheese, capers, red onion.', description_ar: 'كريمة الجبنة وكبار وبصل أحمر.', price: 4.20, available: true, image: null, tone: 'from-amber-100 to-amber-300' }
  ],
  c_sweet: [
    { id: 'p27', name_en: 'Buttermilk Pancakes', name_ar: 'بان كيك بالحليب', description_en: 'Fluffy stack with maple syrup.', description_ar: 'كومة هشّة مع شراب القيقب.', price: 3.30, available: true, image: null, tone: 'from-amber-200 to-amber-400' }
  ],
  c_eggs: [
    { id: 'p28', name_en: 'Shakshuka', name_ar: 'شكشوكة', description_en: 'Poached eggs in spiced tomato sugo.', description_ar: 'بيض مسلوق في صلصة طماطم متبّلة.', price: 3.90, available: true, image: null, tone: 'from-amber-300 to-amber-500' }
  ],
  c_espresso: [
    { id: 'p29', name_en: 'Ristretto', name_ar: 'ريستريتو', description_en: 'Short, concentrated espresso.', description_ar: 'إسبريسو مركّز قصير.', price: 1.50, available: true, image: null, tone: 'from-ink-200 to-ink-400' }
  ],
  c_matcha: [
    { id: 'p30', name_en: 'Hot Matcha Latte', name_ar: 'ماتشا لاتيه ساخن', description_en: 'Whisked matcha with steamed milk.', description_ar: 'ماتشا مخفوقة مع حليب مبخّر.', price: 2.80, available: true, image: null, tone: 'from-brand-200 to-brand-400' }
  ],
  c_seasonal: [
    { id: 'p31', name_en: 'Pumpkin Spice', name_ar: 'بومبكن سبايس', description_en: 'Espresso, pumpkin, warm spices.', description_ar: 'إسبريسو ويقطين وبهارات دافئة.', price: 2.60, available: true, image: null, tone: 'from-amber-300 to-amber-500' }
  ],
  c_iftar: [
    { id: 'p32', name_en: 'Date & Tahini Latte', name_ar: 'لاتيه التمر والطحينة', description_en: 'Ajwa dates blended with tahini and milk.', description_ar: 'تمر عجوة مخفوق مع طحينة وحليب.', price: 2.80, available: true, image: null, tone: 'from-amber-200 to-amber-500' }
  ],
  c_suhoor: [
    { id: 'p33', name_en: 'Overnight Oats', name_ar: 'شوفان الليل', description_en: 'Oats, chia, honey, seasonal fruit.', description_ar: 'شوفان وشيا وعسل وفواكه الموسم.', price: 3.00, available: true, image: null, tone: 'from-cream-200 to-amber-200' }
  ],
  c_juice: [
    { id: 'p34', name_en: 'Cold Karkade', name_ar: 'كركديه بارد', description_en: 'Chilled hibiscus with lemon and honey.', description_ar: 'كركديه بارد مع ليمون وعسل.', price: 2.20, available: true, image: null, tone: 'from-amber-300 to-brand-300' }
  ]
};

export const countries = [
  'Jordan',
  'Saudi Arabia',
  'United Arab Emirates',
  'Qatar',
  'Kuwait',
  'Bahrain',
  'Oman',
  'Egypt',
  'Palestine',
  'Lebanon',
  'United Kingdom',
  'United States',
  'Germany',
  'France'
];

export const currencies = ['JOD', 'SAR', 'AED', 'QAR', 'KWD', 'BHD', 'OMR', 'EGP', 'GBP', 'USD', 'EUR'];

// map country -> default currency
export const countryToCurrency = {
  Jordan: 'JOD',
  'Saudi Arabia': 'SAR',
  'United Arab Emirates': 'AED',
  Qatar: 'QAR',
  Kuwait: 'KWD',
  Bahrain: 'BHD',
  Oman: 'OMR',
  Egypt: 'EGP',
  Palestine: 'JOD',
  Lebanon: 'USD',
  'United Kingdom': 'GBP',
  'United States': 'USD',
  Germany: 'EUR',
  France: 'EUR'
};

export const recentActivity = [
  { id: 'a1', text: 'Main Menu published', at: '2h ago' },
  { id: 'a2', text: 'Spanish Latte price updated', at: '5h ago' },
  { id: 'a3', text: 'New branch added: Aqaba — Corniche', at: '1d ago' },
  { id: 'a4', text: 'Ramadan Menu scheduled for launch', at: '3d ago' }
];

export const analyticsSeries = [12, 18, 14, 22, 26, 20, 30, 34, 28, 40, 44, 38, 46, 52];

export function getMenuById(id) {
  return menus.find((m) => m.id === id);
}

export function getCategoriesByMenu(menuId) {
  return categories[menuId] || [];
}

export function getProductsByCategory(categoryId) {
  return products[categoryId] || [];
}

export function getAllProductsForMenu(menuId) {
  const cats = getCategoriesByMenu(menuId);
  return cats.flatMap((c) => (products[c.id] || []).map((p) => ({ ...p, categoryId: c.id, categoryName_en: c.name_en, categoryName_ar: c.name_ar })));
}

export function getDiscountedProducts(menuId) {
  return getAllProductsForMenu(menuId).filter((p) => p.originalPrice && p.originalPrice > p.price);
}

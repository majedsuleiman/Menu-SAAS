// ============================================================================
// YourBrand SaaS — PLATFORM ADMIN MOCK DATA
// This is the back-office / operator view: you (the SaaS owner) managing
// customers, organizations, subscriptions, plans, and platform analytics.
// All shapes are chosen so a Supabase / API backend can drop in later.
// ============================================================================

// The signed-in platform admin (you)
export const currentUser = {
  id: 'u_admin_1',
  name: 'Majed Suleiman',
  email: 'majed@yourbrand.co',
  role: 'Super Admin',
  avatar: 'MS'
};

// Platform-level constants
export const platform = {
  name: 'YourBrand',
  supportEmail: 'support@yourbrand.co',
  fromEmail: 'noreply@yourbrand.co',
  currency: 'USD',
  timezone: 'Asia/Riyadh',
  logoInitials: 'YB'
};

// ---------------------------------------------------------------------------
// Plans — the products you sell
// ---------------------------------------------------------------------------
export const plans = [
  {
    id: 'pl_free',
    code: 'free',
    name_en: 'Free',
    name_ar: 'مجاني',
    price: 0,
    currency: 'USD',
    interval: 'month',
    active: true,
    popular: false,
    subscribers: 412,
    mrr: 0,
    limits: { menus: 1, branches: 1, dishes: 30, staff: 1 },
    features_en: ['1 menu', '1 branch', 'Up to 30 dishes', 'Basic QR code'],
    features_ar: ['قائمة واحدة', 'فرع واحد', 'حتى 30 طبقًا', 'رمز QR أساسي']
  },
  {
    id: 'pl_starter',
    code: 'starter',
    name_en: 'Starter',
    name_ar: 'المبتدئ',
    price: 12,
    currency: 'USD',
    interval: 'month',
    active: true,
    popular: false,
    subscribers: 186,
    mrr: 2232,
    limits: { menus: 3, branches: 1, dishes: 80, staff: 3 },
    features_en: ['3 menus', '1 branch', 'Up to 80 dishes', 'Branded QR', 'Basic analytics'],
    features_ar: ['3 قوائم', 'فرع واحد', 'حتى 80 طبقًا', 'رموز QR مخصصة', 'تحليلات أساسية']
  },
  {
    id: 'pl_pro',
    code: 'pro',
    name_en: 'Professional',
    name_ar: 'برو',
    price: 39,
    currency: 'USD',
    interval: 'month',
    active: true,
    popular: true,
    subscribers: 124,
    mrr: 4836,
    limits: { menus: 10, branches: 5, dishes: 200, staff: 10 },
    features_en: ['10 menus', '5 branches', '200 dishes', 'Branded QR', 'Advanced analytics', 'Priority support'],
    features_ar: ['10 قوائم', '5 فروع', '200 طبق', 'رموز QR مخصصة', 'تحليلات متقدمة', 'دعم مميز']
  },
  {
    id: 'pl_business',
    code: 'business',
    name_en: 'Business',
    name_ar: 'الأعمال',
    price: 99,
    currency: 'USD',
    interval: 'month',
    active: true,
    popular: false,
    subscribers: 38,
    mrr: 3762,
    limits: { menus: -1, branches: -1, dishes: -1, staff: -1 },
    features_en: ['Unlimited menus', 'Unlimited branches', 'Unlimited dishes', 'Team roles', 'Custom themes', 'Dedicated manager'],
    features_ar: ['قوائم غير محدودة', 'فروع غير محدودة', 'أطباق غير محدودة', 'أدوار الفريق', 'قوالب مخصصة', 'مدير حساب مخصص']
  }
];

export function getPlanById(id) {
  return plans.find((p) => p.id === id);
}
export function getPlanByCode(code) {
  return plans.find((p) => p.code === code);
}

// ---------------------------------------------------------------------------
// Organizations — restaurants using the SaaS
// ---------------------------------------------------------------------------
const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);

export const organizations = [
  { id: 'o_bloom', name_en: 'Bloom Coffee', name_ar: 'بلوم كوفي', slug: 'bloom-coffee', country: 'Jordan', ownerId: 'c_001', planCode: 'pro', menus: 4, branches: 3, dishes: 62, staff: 4, status: 'active', createdAt: daysAgo(420) },
  { id: 'o_qahwa', name_en: 'Qahwa House', name_ar: 'بيت القهوة', slug: 'qahwa-house', country: 'Saudi Arabia', ownerId: 'c_002', planCode: 'business', menus: 12, branches: 8, dishes: 180, staff: 16, status: 'active', createdAt: daysAgo(310) },
  { id: 'o_saj', name_en: 'Saj & Salt', name_ar: 'صاج وملح', slug: 'saj-and-salt', country: 'Jordan', ownerId: 'c_003', planCode: 'starter', menus: 2, branches: 1, dishes: 34, staff: 2, status: 'active', createdAt: daysAgo(210) },
  { id: 'o_zeit', name_en: 'Zeit Kitchen', name_ar: 'مطبخ زيت', slug: 'zeit-kitchen', country: 'UAE', ownerId: 'c_004', planCode: 'pro', menus: 6, branches: 4, dishes: 94, staff: 7, status: 'active', createdAt: daysAgo(180) },
  { id: 'o_nabt', name_en: 'Nabt Café', name_ar: 'مقهى نبت', slug: 'nabt-cafe', country: 'Egypt', ownerId: 'c_005', planCode: 'free', menus: 1, branches: 1, dishes: 22, staff: 1, status: 'active', createdAt: daysAgo(140) },
  { id: 'o_qshr', name_en: 'Qishr', name_ar: 'قشر', slug: 'qishr', country: 'Saudi Arabia', ownerId: 'c_006', planCode: 'pro', menus: 5, branches: 3, dishes: 88, staff: 5, status: 'active', createdAt: daysAgo(120) },
  { id: 'o_khb', name_en: 'Khubz Bakery', name_ar: 'مخبز خبز', slug: 'khubz', country: 'Kuwait', ownerId: 'c_007', planCode: 'starter', menus: 3, branches: 2, dishes: 41, staff: 3, status: 'active', createdAt: daysAgo(90) },
  { id: 'o_almz', name_en: 'Almaza Grill', name_ar: 'مشاوي الماسة', slug: 'almaza', country: 'Lebanon', ownerId: 'c_008', planCode: 'business', menus: 9, branches: 6, dishes: 152, staff: 12, status: 'active', createdAt: daysAgo(80) },
  { id: 'o_tin', name_en: 'Tin Room', name_ar: 'غرفة تين', slug: 'tin-room', country: 'Qatar', ownerId: 'c_009', planCode: 'pro', menus: 4, branches: 2, dishes: 72, staff: 5, status: 'suspended', createdAt: daysAgo(70) },
  { id: 'o_mnzl', name_en: 'Manzil Kitchen', name_ar: 'مطبخ منزل', slug: 'manzil', country: 'Jordan', ownerId: 'c_010', planCode: 'starter', menus: 2, branches: 1, dishes: 28, staff: 2, status: 'active', createdAt: daysAgo(56) },
  { id: 'o_dar', name_en: 'Dar Cafe', name_ar: 'مقهى دار', slug: 'dar', country: 'Saudi Arabia', ownerId: 'c_011', planCode: 'free', menus: 1, branches: 1, dishes: 18, staff: 1, status: 'active', createdAt: daysAgo(48) },
  { id: 'o_arz', name_en: 'Arz Bistro', name_ar: 'أرز بيسترو', slug: 'arz', country: 'Lebanon', ownerId: 'c_012', planCode: 'pro', menus: 3, branches: 2, dishes: 58, staff: 4, status: 'active', createdAt: daysAgo(40) },
  { id: 'o_sml', name_en: 'Simsim & Loomi', name_ar: 'سمسم وليمون', slug: 'simsim', country: 'UAE', ownerId: 'c_013', planCode: 'pro', menus: 5, branches: 3, dishes: 76, staff: 6, status: 'active', createdAt: daysAgo(32) },
  { id: 'o_hlb', name_en: 'Halab Kitchen', name_ar: 'مطبخ حلب', slug: 'halab', country: 'Syria', ownerId: 'c_014', planCode: 'starter', menus: 2, branches: 1, dishes: 46, staff: 3, status: 'active', createdAt: daysAgo(28) },
  { id: 'o_bh', name_en: 'Bab Al Hara', name_ar: 'باب الحارة', slug: 'bab-al-hara', country: 'Jordan', ownerId: 'c_015', planCode: 'business', menus: 8, branches: 5, dishes: 128, staff: 10, status: 'active', createdAt: daysAgo(24) },
  { id: 'o_frn', name_en: 'Furn Beirut', name_ar: 'فرن بيروت', slug: 'furn', country: 'Lebanon', ownerId: 'c_016', planCode: 'starter', menus: 2, branches: 1, dishes: 32, staff: 2, status: 'active', createdAt: daysAgo(18) },
  { id: 'o_krm', name_en: 'Karm Al Sham', name_ar: 'كرم الشام', slug: 'karm-al-sham', country: 'Saudi Arabia', ownerId: 'c_017', planCode: 'pro', menus: 4, branches: 2, dishes: 64, staff: 4, status: 'active', createdAt: daysAgo(12) },
  { id: 'o_toot', name_en: 'Toot Cafe', name_ar: 'مقهى توت', slug: 'toot', country: 'Egypt', ownerId: 'c_018', planCode: 'free', menus: 1, branches: 1, dishes: 20, staff: 1, status: 'active', createdAt: daysAgo(9) },
  { id: 'o_nrj', name_en: 'Naranj', name_ar: 'نارنج', slug: 'naranj', country: 'Jordan', ownerId: 'c_019', planCode: 'pro', menus: 3, branches: 2, dishes: 54, staff: 4, status: 'active', createdAt: daysAgo(6) },
  { id: 'o_shms', name_en: 'Shams Roastery', name_ar: 'محمصة شمس', slug: 'shams', country: 'UAE', ownerId: 'c_020', planCode: 'starter', menus: 2, branches: 1, dishes: 38, staff: 2, status: 'active', createdAt: daysAgo(3) }
];

export function getOrganizationById(id) {
  return organizations.find((o) => o.id === id);
}
export function getOrganizationByOwnerId(ownerId) {
  return organizations.find((o) => o.ownerId === ownerId);
}

// ---------------------------------------------------------------------------
// Customers — the humans who signed up (restaurant owners)
// ---------------------------------------------------------------------------
export const customers = [
  { id: 'c_001', name: 'Layla Al-Rashid', email: 'layla@bloomcoffee.co', country: 'Jordan', signupAt: daysAgo(420), status: 'active', planCode: 'pro', mrr: 39, initials: 'LR' },
  { id: 'c_002', name: 'Faisal Al-Otaibi', email: 'faisal@qahwahouse.sa', country: 'Saudi Arabia', signupAt: daysAgo(310), status: 'active', planCode: 'business', mrr: 99, initials: 'FA' },
  { id: 'c_003', name: 'Nour Haddad', email: 'nour@sajsalt.jo', country: 'Jordan', signupAt: daysAgo(210), status: 'active', planCode: 'starter', mrr: 12, initials: 'NH' },
  { id: 'c_004', name: 'Rania Al-Marri', email: 'rania@zeit.ae', country: 'UAE', signupAt: daysAgo(180), status: 'active', planCode: 'pro', mrr: 39, initials: 'RM' },
  { id: 'c_005', name: 'Amr Sabry', email: 'amr@nabt.eg', country: 'Egypt', signupAt: daysAgo(140), status: 'active', planCode: 'free', mrr: 0, initials: 'AS' },
  { id: 'c_006', name: 'Salman Al-Ghamdi', email: 'salman@qishr.sa', country: 'Saudi Arabia', signupAt: daysAgo(120), status: 'active', planCode: 'pro', mrr: 39, initials: 'SG' },
  { id: 'c_007', name: 'Dalal Al-Sabah', email: 'dalal@khubz.kw', country: 'Kuwait', signupAt: daysAgo(90), status: 'active', planCode: 'starter', mrr: 12, initials: 'DS' },
  { id: 'c_008', name: 'Ziad Karam', email: 'ziad@almaza.lb', country: 'Lebanon', signupAt: daysAgo(80), status: 'active', planCode: 'business', mrr: 99, initials: 'ZK' },
  { id: 'c_009', name: 'Hala Al-Ansari', email: 'hala@tinroom.qa', country: 'Qatar', signupAt: daysAgo(70), status: 'suspended', planCode: 'pro', mrr: 0, initials: 'HA' },
  { id: 'c_010', name: 'Yousef Nasser', email: 'yousef@manzil.jo', country: 'Jordan', signupAt: daysAgo(56), status: 'active', planCode: 'starter', mrr: 12, initials: 'YN' },
  { id: 'c_011', name: 'Omar Al-Zahrani', email: 'omar@dar.sa', country: 'Saudi Arabia', signupAt: daysAgo(48), status: 'active', planCode: 'free', mrr: 0, initials: 'OZ' },
  { id: 'c_012', name: 'Rita Fares', email: 'rita@arz.lb', country: 'Lebanon', signupAt: daysAgo(40), status: 'active', planCode: 'pro', mrr: 39, initials: 'RF' },
  { id: 'c_013', name: 'Khalid Al-Mansoori', email: 'khalid@simsim.ae', country: 'UAE', signupAt: daysAgo(32), status: 'active', planCode: 'pro', mrr: 39, initials: 'KM' },
  { id: 'c_014', name: 'Rasha Khoury', email: 'rasha@halab.sy', country: 'Syria', signupAt: daysAgo(28), status: 'active', planCode: 'starter', mrr: 12, initials: 'RK' },
  { id: 'c_015', name: 'Fadi Bishara', email: 'fadi@babhara.jo', country: 'Jordan', signupAt: daysAgo(24), status: 'active', planCode: 'business', mrr: 99, initials: 'FB' },
  { id: 'c_016', name: 'Maya Saliba', email: 'maya@furn.lb', country: 'Lebanon', signupAt: daysAgo(18), status: 'active', planCode: 'starter', mrr: 12, initials: 'MS' },
  { id: 'c_017', name: 'Bandar Al-Qahtani', email: 'bandar@karm.sa', country: 'Saudi Arabia', signupAt: daysAgo(12), status: 'active', planCode: 'pro', mrr: 39, initials: 'BQ' },
  { id: 'c_018', name: 'Hanan Ibrahim', email: 'hanan@toot.eg', country: 'Egypt', signupAt: daysAgo(9), status: 'active', planCode: 'free', mrr: 0, initials: 'HI' },
  { id: 'c_019', name: 'Tarek Nasrallah', email: 'tarek@naranj.jo', country: 'Jordan', signupAt: daysAgo(6), status: 'active', planCode: 'pro', mrr: 39, initials: 'TN' },
  { id: 'c_020', name: 'Reem Al-Blooshi', email: 'reem@shams.ae', country: 'UAE', signupAt: daysAgo(3), status: 'active', planCode: 'starter', mrr: 12, initials: 'RB' }
];

export function getCustomerById(id) {
  return customers.find((c) => c.id === id);
}

// ---------------------------------------------------------------------------
// Subscriptions — one per customer (in this mock)
// status: active | trialing | past_due | canceled
// ---------------------------------------------------------------------------
export const subscriptions = customers.map((c, i) => {
  const plan = getPlanByCode(c.planCode);
  const cycles = ['monthly', 'yearly'];
  const cycle = i % 5 === 0 ? 'yearly' : 'monthly';
  const status =
    c.status === 'suspended'
      ? 'past_due'
      : i % 11 === 0
      ? 'trialing'
      : i % 17 === 0
      ? 'canceled'
      : 'active';
  const renewsInDays = (i * 3 + 5) % 30;
  return {
    id: `sub_${c.id.slice(2)}`,
    customerId: c.id,
    orgId: getOrganizationByOwnerId(c.id)?.id,
    planCode: c.planCode,
    status,
    cycle,
    mrr: c.mrr,
    startedAt: c.signupAt,
    renewsOn: new Date(Date.now() + renewsInDays * 86400000).toISOString().slice(0, 10),
    method: i % 3 === 0 ? 'Mada' : 'Visa •••• 4242'
  };
});

export function getSubscriptionByCustomerId(customerId) {
  return subscriptions.find((s) => s.customerId === customerId);
}

// ---------------------------------------------------------------------------
// Platform Analytics
// ---------------------------------------------------------------------------
const mrrByMonth = [
  { label: 'Sep', value: 4820 },
  { label: 'Oct', value: 5410 },
  { label: 'Nov', value: 6120 },
  { label: 'Dec', value: 6980 },
  { label: 'Jan', value: 7640 },
  { label: 'Feb', value: 8340 },
  { label: 'Mar', value: 9210 },
  { label: 'Apr', value: 9920 },
  { label: 'May', value: 10680 },
  { label: 'Jun', value: 11420 },
  { label: 'Jul', value: 12180 },
  { label: 'Aug', value: 10830 }
];

const signupsByDay = Array.from({ length: 30 }, (_, i) => ({
  label: `${i + 1}`,
  value: 4 + Math.round(Math.sin(i / 3) * 4 + Math.random() * 4)
}));

const activeSubscribers = plans.reduce((a, p) => a + p.subscribers, 0);
const paidSubscribers = plans
  .filter((p) => p.price > 0)
  .reduce((a, p) => a + p.subscribers, 0);
const totalMrr = plans.reduce((a, p) => a + p.mrr, 0);
const totalArr = totalMrr * 12;

export const platformAnalytics = {
  totals: {
    mrr: totalMrr,
    arr: totalArr,
    activeCustomers: customers.filter((c) => c.status === 'active').length,
    activeSubscribers,
    paidSubscribers,
    churnRate: 3.2, // %
    trials: subscriptions.filter((s) => s.status === 'trialing').length,
    pastDue: subscriptions.filter((s) => s.status === 'past_due').length
  },
  deltas: {
    mrr: '+12.4%',
    activeCustomers: '+8.1%',
    paidSubscribers: '+6.6%',
    churnRate: '-0.4pp'
  },
  mrrByMonth,
  signupsByDay,
  revenueByPlan: plans
    .filter((p) => p.price > 0)
    .map((p) => ({
      id: p.id,
      label_en: p.name_en,
      label_ar: p.name_ar,
      value: p.mrr,
      subscribers: p.subscribers
    })),
  signupsByCountry: [
    { id: 'sa', label_en: 'Saudi Arabia', label_ar: 'السعودية', value: 214 },
    { id: 'jo', label_en: 'Jordan', label_ar: 'الأردن', value: 168 },
    { id: 'ae', label_en: 'UAE', label_ar: 'الإمارات', value: 132 },
    { id: 'eg', label_en: 'Egypt', label_ar: 'مصر', value: 96 },
    { id: 'lb', label_en: 'Lebanon', label_ar: 'لبنان', value: 74 },
    { id: 'kw', label_en: 'Kuwait', label_ar: 'الكويت', value: 42 },
    { id: 'qa', label_en: 'Qatar', label_ar: 'قطر', value: 34 }
  ],
  churnByMonth: [
    { label: 'Sep', value: 4.1 },
    { label: 'Oct', value: 3.9 },
    { label: 'Nov', value: 3.8 },
    { label: 'Dec', value: 3.6 },
    { label: 'Jan', value: 3.7 },
    { label: 'Feb', value: 3.5 },
    { label: 'Mar', value: 3.4 },
    { label: 'Apr', value: 3.3 },
    { label: 'May', value: 3.5 },
    { label: 'Jun', value: 3.2 },
    { label: 'Jul', value: 3.0 },
    { label: 'Aug', value: 3.2 }
  ]
};

// ---------------------------------------------------------------------------
// Recent platform activity (for Overview)
// ---------------------------------------------------------------------------
export const recentActivity = [
  { id: 'a1', type: 'signup', text_en: 'Reem Al-Blooshi signed up (Shams Roastery)', text_ar: 'انضم ريم البلوشي (محمصة شمس)', at_en: '20 minutes ago', at_ar: 'قبل 20 دقيقة' },
  { id: 'a2', type: 'upgrade', text_en: 'Karm Al Sham upgraded to Professional', text_ar: 'رقّى كرم الشام خطته إلى برو', at_en: '1 hour ago', at_ar: 'قبل ساعة' },
  { id: 'a3', type: 'billing', text_en: 'Payment failed for Tin Room (past due)', text_ar: 'فشل دفع اشتراك غرفة تين (متأخر)', at_en: '3 hours ago', at_ar: 'قبل 3 ساعات' },
  { id: 'a4', type: 'churn', text_en: 'Bab Al Hara canceled Business plan', text_ar: 'ألغى باب الحارة خطة الأعمال', at_en: 'Yesterday', at_ar: 'أمس' },
  { id: 'a5', type: 'signup', text_en: 'Tarek Nasrallah signed up (Naranj)', text_ar: 'انضم طارق نصر الله (نارنج)', at_en: '2 days ago', at_ar: 'قبل يومين' },
  { id: 'a6', type: 'plan', text_en: 'Plan “Starter” price updated to $12', text_ar: 'تم تحديث سعر خطة "المبتدئ" إلى 12$', at_en: '4 days ago', at_ar: 'قبل 4 أيام' }
];

// Platform-level notifications for the operator
export const notifications = [
  { id: 'n1', type: 'warn', unread: true, at: '15m', title_en: '3 subscriptions past due', title_ar: '3 اشتراكات متأخرة', body_en: 'Retry billing or reach out to the customers.', body_ar: 'أعد المحاولة أو تواصل مع العملاء.' },
  { id: 'n2', type: 'success', unread: true, at: '1h', title_en: 'MRR crossed $10,000', title_ar: 'تجاوز MRR ‏10,000$', body_en: 'You hit a new revenue milestone this month.', body_ar: 'حققت هدفًا جديدًا للإيرادات هذا الشهر.' },
  { id: 'n3', type: 'info', unread: false, at: '1d', title_en: 'Weekly signup summary', title_ar: 'ملخص التسجيلات الأسبوعي', body_en: '18 new customers joined last week.', body_ar: 'انضم 18 عميلًا جديدًا الأسبوع الماضي.' }
];

// ---------------------------------------------------------------------------
// Platform admin team (people who work at YourBrand)
// ---------------------------------------------------------------------------
export const admins = [
  { id: 'u_admin_1', name: 'Majed Suleiman', email: 'majed@yourbrand.co', role: 'Super Admin', initials: 'MS', lastActive: 'now' },
  { id: 'u_admin_2', name: 'Yara Odeh', email: 'yara@yourbrand.co', role: 'Admin', initials: 'YO', lastActive: '2h ago' },
  { id: 'u_admin_3', name: 'Anas Farah', email: 'anas@yourbrand.co', role: 'Support', initials: 'AF', lastActive: 'yesterday' }
];

export const countries = [
  'Jordan', 'Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Bahrain', 'Oman',
  'Egypt', 'Palestine', 'Lebanon', 'Syria', 'United Kingdom', 'United States'
];

export const currencies = ['USD', 'SAR', 'AED', 'JOD', 'QAR', 'KWD', 'BHD', 'OMR', 'EGP', 'EUR', 'GBP'];

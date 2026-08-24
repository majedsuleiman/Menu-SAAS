const en = {
  meta: { brand: 'YourBrand', tagline: 'The digital menu platform for restaurants' },
  nav: {
    features: 'Features', how: 'How it works', pricing: 'Pricing', faq: 'FAQ',
    login: 'Log in', getStarted: 'Get started', dashboard: 'Admin'
  },
  hero: {
    eyebrow: 'A new kind of menu platform',
    title: 'Create beautiful digital menus for your restaurant.',
    subtitle: 'Build, customize, and publish your restaurant menu in minutes — no technical skills required.',
    ctaPrimary: 'Create your menu', ctaSecondary: 'See how it works',
    trustedBy: 'Trusted by teams at'
  },
  social: { title: 'Chosen by restaurants that value craft.', subtitle: 'From single cafés to multi-branch groups.' },
  features: {
    eyebrow: 'Everything you need', title: 'A menu platform, not a plugin.', subtitle: 'Ship a polished guest experience.',
    items: {
      builder: { title: 'Visual menu builder', description: 'Drag, drop, and edit categories and dishes.' },
      multi: { title: 'Multiple menus', description: 'Run breakfast, lunch, seasonal menus side by side.' },
      qr: { title: 'QR codes', description: 'Generate branded QR codes for tables and takeaway.' },
      branches: { title: 'Branches & staff', description: 'Give each location its own menu.' },
      analytics: { title: 'Guest analytics', description: 'See what people view, tap, and love.' },
      themes: { title: 'Custom themes', description: 'Match your brand with fonts and colors you control.' }
    }
  },
  how: {
    eyebrow: 'How it works', title: 'From empty page to live menu in three steps.',
    steps: [
      { title: 'Create your restaurant', description: 'Add your name, currency, and languages.' },
      { title: 'Build your menu', description: 'Add categories and dishes with live preview.' },
      { title: 'Share your QR', description: 'Publish and welcome guests.' }
    ]
  },
  preview: { eyebrow: 'Product preview', title: 'A dashboard your team will enjoy.', subtitle: 'Editor, preview, and publishing in one workspace.' },
  multi: { eyebrow: 'Multiple menus', title: 'One place for every menu.', subtitle: 'Managed under a single roof.' },
  qr: { eyebrow: 'QR codes', title: 'Guests scan. Menu opens.', subtitle: 'High-resolution QR for every table.' },
  analytics: { eyebrow: 'Analytics', title: 'Know what guests love.', subtitle: 'Track views and popular dishes.' },
  pricing: {
    eyebrow: 'Pricing', title: 'Simple pricing that grows with you.', subtitle: 'Start free. Cancel anytime.',
    monthly: 'Monthly', yearly: 'Yearly', save: 'Save 20%', perMonth: '/month',
    ctaFree: 'Start free', ctaPro: 'Start Pro trial', ctaBusiness: 'Talk to sales',
    plans: {
      starter: { name: 'Starter', price: 'Free', description: 'For single cafés.', features: ['1 menu', '1 branch', '30 dishes'] },
      pro: { name: 'Pro', price: '$19', description: 'For growing restaurants.', features: ['Unlimited menus', '3 branches', 'Analytics'] },
      business: { name: 'Business', price: 'Custom', description: 'For franchises.', features: ['Unlimited branches', 'Team roles'] }
    },
    popular: 'Most popular'
  },
  faq: {
    eyebrow: 'FAQ', title: 'Questions, answered.',
    items: [
      { q: 'Do I need technical skills?', a: 'No.' },
      { q: 'Multi-branch?', a: 'Yes.' },
      { q: 'How do QR codes work?', a: 'We generate branded QR codes.' },
      { q: 'Custom design?', a: 'Yes.' },
      { q: 'Arabic?', a: 'Full RTL support.' },
      { q: 'Cancel anytime?', a: 'Of course.' }
    ]
  },
  finalCta: { title: 'Ready to upgrade your menu?', subtitle: 'Join the restaurants building elegant menus.', cta: 'Create your menu' },
  footer: {
    tagline: 'A modern digital menu platform.',
    product: 'Product', company: 'Company', legal: 'Legal',
    links: { features: 'Features', pricing: 'Pricing', changelog: 'Changelog', about: 'About', contact: 'Contact', careers: 'Careers', privacy: 'Privacy', terms: 'Terms', security: 'Security' },
    rights: 'All rights reserved.'
  },
  auth: {
    loginTitle: 'Welcome back', loginSubtitle: 'Sign in to continue.',
    registerTitle: 'Create your account', registerSubtitle: 'Start today.',
    email: 'Email', password: 'Password', confirmPassword: 'Confirm password', fullName: 'Full name',
    remember: 'Remember me', forgot: 'Forgot password?', signIn: 'Sign in', createAccount: 'Create account',
    orContinue: 'or continue with', google: 'Continue with Google',
    haveAccount: 'Already have an account?', noAccount: "Don't have an account?",
    signUp: 'Sign up', login: 'Log in',
    terms: 'By continuing, you agree to our Terms and Privacy Policy.'
  },
  onboarding: {
    title: 'Welcome to YourBrand', subtitle: "Let's set up your restaurant.",
    restaurantName: 'Restaurant name', country: 'Country', currency: 'Currency', defaultLanguage: 'Default language',
    continue: 'Continue', step: 'Step {current} of {total}',
    tipTitle: 'You can change this later',
    tips: ['Add branches from Settings', 'Invite your team', 'Add more languages any time']
  },

  // =====================================================================
  // PLATFORM ADMIN
  // =====================================================================
  admin: {
    workspace: 'Platform Admin',
    welcome: 'Good morning',
    subtitle: "Here's what's happening on YourBrand today.",
    search: 'Search customers, orgs, subscriptions…',
    help: 'Help',
    notifications: 'Notifications',
    markAllRead: 'Mark all as read',
    viewAll: 'View all',
    noNotifications: 'You are all caught up.',
    userMenu: {
      profile: 'My profile',
      team: 'Team',
      logout: 'Log out'
    },
    sections: {
      overview: 'Overview',
      revenue: 'Revenue',
      customerBase: 'Customer base',
      system: 'System'
    },
    nav: {
      overview: 'Dashboard',
      customers: 'Customers',
      subscriptions: 'Subscriptions',
      plans: 'Plans',
      organizations: 'Organizations',
      analytics: 'System analytics',
      settings: 'Platform settings'
    },

    // ---------------- Overview page ----------------
    overview: {
      kpi: {
        mrr: 'MRR', arr: 'ARR',
        activeCustomers: 'Active customers',
        paidSubscribers: 'Paid subscribers',
        churn: 'Churn rate',
        trials: 'Trials',
        pastDue: 'Past due'
      },
      mrrGrowth: 'MRR growth',
      last12Months: 'Last 12 months',
      recentSignups: 'Recent signups',
      viewCustomers: 'View customers',
      activity: 'Platform activity',
      revenueByPlan: 'Revenue by plan',
      quickActions: 'Quick actions',
      newPlan: 'New plan',
      addAdmin: 'Add admin',
      exportReport: 'Export report',
      openBilling: 'Open billing'
    },

    // ---------------- Customers page ----------------
    customers: {
      title: 'Customers',
      subtitle: 'All the restaurant owners who signed up.',
      searchPlaceholder: 'Search by name, email, or country',
      filters: { all: 'All', active: 'Active', suspended: 'Suspended' },
      fields: { name: 'Customer', country: 'Country', plan: 'Plan', mrr: 'MRR', signup: 'Signed up', status: 'Status' },
      status: { active: 'Active', suspended: 'Suspended' },
      actions: { view: 'View', impersonate: 'Impersonate', suspend: 'Suspend', reactivate: 'Reactivate', delete: 'Delete' },
      empty: { title: 'No customers match', subtitle: 'Try adjusting your search or filters.' },
      confirmSuspend: {
        title: 'Suspend this customer?',
        body: 'Their organization will be paused. Data is kept and can be restored later.',
        confirm: 'Suspend'
      },
      confirmDelete: {
        title: 'Delete this customer?',
        body: 'This will permanently remove the customer and their organization. This cannot be undone.',
        confirm: 'Delete customer'
      }
    },

    // ---------------- Subscriptions page ----------------
    subscriptions: {
      title: 'Subscriptions',
      subtitle: 'Every active, trialing, and past-due subscription in one place.',
      searchPlaceholder: 'Search subscriptions',
      fields: { customer: 'Customer', plan: 'Plan', status: 'Status', mrr: 'MRR', cycle: 'Cycle', renews: 'Renews', method: 'Method' },
      status: { active: 'Active', trialing: 'Trialing', past_due: 'Past due', canceled: 'Canceled' },
      cycle: { monthly: 'Monthly', yearly: 'Yearly' },
      totals: {
        active: 'Active',
        trialing: 'On trial',
        pastDue: 'Past due',
        canceled: 'Canceled'
      },
      actions: {
        changePlan: 'Change plan',
        retryPayment: 'Retry payment',
        cancel: 'Cancel subscription',
        reactivate: 'Reactivate'
      },
      confirmCancel: {
        title: 'Cancel this subscription?',
        body: 'The customer keeps access until the end of the current period.',
        confirm: 'Cancel subscription'
      }
    },

    // ---------------- Plans page ----------------
    plans: {
      title: 'Plans',
      subtitle: 'The products you sell. Edit price, features, or archive a plan.',
      newPlan: 'New plan',
      subscribersLabel: 'Subscribers',
      mrrLabel: 'MRR',
      priceLabel: 'Price',
      status: { active: 'Active', archived: 'Archived' },
      popular: 'Popular',
      actions: { edit: 'Edit', markPopular: 'Mark as popular', unmarkPopular: 'Remove popular', archive: 'Archive', restore: 'Restore' },
      modal: {
        addTitle: 'Create a new plan',
        editTitle: 'Edit plan',
        nameEn: 'Name (English)', nameAr: 'Name (Arabic)',
        code: 'Plan code', codeHint: 'Lowercase, no spaces. E.g. "starter".',
        price: 'Price', currency: 'Currency', interval: 'Billing interval',
        active: 'Active', activeHint: 'Inactive plans are hidden from public pricing.',
        popular: 'Popular', popularHint: 'Highlight this plan in the public pricing table.',
        features: 'Features',
        featurePlaceholder: 'Add a feature and press Enter',
        limits: 'Limits',
        limitMenus: 'Max menus', limitBranches: 'Max branches', limitDishes: 'Max dishes', limitStaff: 'Max staff',
        limitHint: 'Use -1 for unlimited.'
      }
    },

    // ---------------- Organizations page ----------------
    organizations: {
      title: 'Organizations',
      subtitle: 'The restaurants running on YourBrand.',
      searchPlaceholder: 'Search organizations',
      fields: { name: 'Organization', owner: 'Owner', plan: 'Plan', menus: 'Menus', branches: 'Branches', dishes: 'Dishes', country: 'Country', status: 'Status' },
      status: { active: 'Active', suspended: 'Suspended' },
      actions: { view: 'View', openPublic: 'Open public menu', suspend: 'Suspend', reactivate: 'Reactivate' }
    },

    // ---------------- Analytics page ----------------
    analytics: {
      title: 'System analytics',
      subtitle: 'Platform-wide revenue, growth, and churn.',
      range: { d7: '7 days', d30: '30 days', d90: '90 days', y1: '12 months' },
      kpi: {
        mrr: 'MRR', arr: 'ARR', customers: 'Active customers', churn: 'Churn (30d)'
      },
      mrrOverTime: 'MRR over time',
      signupsOverTime: 'Signups over time',
      revenueByPlan: 'Revenue by plan',
      signupsByCountry: 'Signups by country',
      churnOverTime: 'Churn rate over time',
      subscribers: 'subscribers'
    },

    // ---------------- Platform Settings page ----------------
    settings: {
      title: 'Platform settings',
      subtitle: 'Configure how YourBrand runs.',
      sections: {
        general: 'General',
        branding: 'Branding',
        billing: 'Billing',
        emails: 'Emails',
        security: 'Security',
        team: 'Team',
        api: 'API & webhooks'
      },
      general: {
        title: 'General',
        platformName: 'Platform name',
        supportEmail: 'Support email',
        timezone: 'Default timezone',
        maintenance: 'Maintenance mode',
        maintenanceHint: 'When enabled, all customer dashboards show a maintenance page.'
      },
      branding: {
        title: 'Branding',
        logo: 'Platform logo',
        logoHint: 'Square PNG or SVG. Appears in the sidebar and email footers.',
        primaryColor: 'Primary color'
      },
      billing: {
        title: 'Billing',
        defaultCurrency: 'Default currency',
        taxRate: 'Tax rate (%)',
        gateway: 'Payment gateway',
        gatewayKey: 'Publishable key',
        gatewaySecret: 'Secret key',
        secretHint: 'Never shared with the client.'
      },
      emails: {
        title: 'Transactional emails',
        fromName: 'From name', fromEmail: 'From email',
        replyTo: 'Reply-to',
        templates: 'Templates',
        template: {
          welcome: 'Welcome email',
          receipt: 'Payment receipt',
          pastDue: 'Payment failed',
          canceled: 'Cancellation'
        }
      },
      security: {
        title: 'Security',
        require2fa: 'Require 2FA for admins',
        require2faHint: 'Every teammate must set up two-factor authentication.',
        sessionLength: 'Admin session length (hours)',
        ipAllowlist: 'IP allowlist',
        ipHint: 'Comma-separated list of IPs allowed to access this admin.'
      },
      team: {
        title: 'Admin team',
        subtitle: 'People with access to this platform admin.',
        addAdmin: 'Add admin',
        fields: { name: 'Name', role: 'Role', lastActive: 'Last active' },
        roles: { superAdmin: 'Super Admin', admin: 'Admin', support: 'Support' },
        modal: {
          title: 'Add an admin',
          subtitle: 'They will get an email with a link to activate their account.',
          name: 'Full name', email: 'Email', role: 'Role', send: 'Send invite',
          addedToast: 'Invitation sent'
        },
        confirmRemove: {
          title: 'Remove this admin?',
          body: 'They will lose access to this platform admin immediately.',
          confirm: 'Remove'
        }
      },
      api: {
        title: 'API & webhooks',
        apiKey: 'API key',
        webhookUrl: 'Webhook URL',
        webhookHint: 'We POST subscription and customer events here.'
      },
      saveChanges: 'Save changes',
      savedToast: 'Settings saved'
    }
  },

  publicMenu: {
    poweredBy: 'Powered by YourBrand',
    unavailable: 'Sold out',
    searchPlaceholder: 'Search the menu',
    searchResults: 'Search results',
    noResults: 'No dishes match your search.',
    items: 'items',
    specialsTitle: "Today's specials",
    specialsHeadline: 'Handpicked, only for today',
    specialsSubtitle: 'A few items at a special price.'
  },
  common: {
    loading: 'Loading…', save: 'Save', cancel: 'Cancel', confirm: 'Confirm',
    delete: 'Delete', close: 'Close', language: 'Language',
    open: 'Open', back: 'Back', yes: 'Yes', no: 'No',
    search: 'Search', filter: 'Filter', edit: 'Edit', add: 'Add',
    active: 'Active', inactive: 'Inactive'
  }
};

export default en;

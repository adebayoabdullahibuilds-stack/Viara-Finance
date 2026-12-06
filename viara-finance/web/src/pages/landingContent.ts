export const landingContent = {
  brand: 'Viara Finance',
  navigation: [
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'FAQ', href: '#faq' },
  ],
  header: {
    login: 'Log in',
    getStarted: 'Get started',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    themeLabel: { light: 'Light', dark: 'Dark' },
    themeIcon: { light: '☼', dark: '☾' },
  },
  hero: {
    eyebrow: 'Money, made clearer',
    headline: 'Understand your money. Feel more in control.',
    support: 'Keep track of what comes in, what goes out, and what you want to do next.',
    primaryAction: 'Get started',
    secondaryAction: 'See how it works',
    manualEntryNote: 'Manual entry to start. No bank connection needed.',
  },
  preview: {
    sampleNotice: 'Sample view · not your account data',
    title: 'Your money, at a glance',
    month: 'This month',
    accountBalanceMinor: 18425000,
    accountBalanceLabel: 'Money in your accounts',
    accountCount: 'Across 2 accounts',
    spendingMinor: 4250000,
    spendingTitle: 'Spending this month',
    weekLabels: ['W1', 'W2', 'W3', 'W4'],
    recentActivity: 'Recent activity',
    entries: [
      { icon: '↗', kind: 'transport', title: 'Transport', detail: 'Today · Cash', amountMinor: -450000 },
      { icon: '＋', kind: 'income', title: 'Freelance', detail: 'Yesterday · Bank', amountMinor: 1250000 },
    ],
    oneClearView: 'One clear view',
    illustrationLabel: 'Illustration of the Viara money dashboard',
  },
  problems: {
    eyebrow: 'Made for real life',
    heading: 'Your money life isn’t always tidy. Your tools should still make sense.',
    items: [
      {
        title: 'Income can change',
        body: 'Plan around allowances, side gigs, salaries, and money that arrives at different times.',
      },
      {
        title: 'Money crosses borders',
        body: 'Keep NGN, USD, GBP, EUR, GHS, KES, and ZAR in view without losing track.',
      },
      {
        title: 'Small spends add up',
        body: 'See where your money went, so your next choice feels more informed.',
      },
    ],
  },
  features: {
    eyebrow: 'A calmer money routine',
    heading: 'The basics, all in one place.',
    items: [
      {
        number: '01',
        title: 'Log money quickly',
        body: 'Add income or spending in a few taps. Manual entry and CSV import; no bank connection.',
        availability: 'MVP',
      },
      {
        number: '02',
        title: 'Make a budget',
        body: 'Set a limit for the things you spend on and see how you’re doing.',
        availability: 'MVP',
      },
      {
        number: '03',
        title: 'Use more than one currency',
        body: 'Track NGN, USD, GBP, EUR, GHS, KES, and ZAR alongside your base currency.',
        availability: 'MVP',
      },
      {
        number: '04',
        title: 'Save toward a goal',
        body: 'Give a plan a name and a target, then keep an eye on your progress.',
        availability: 'Coming soon',
      },
      {
        number: '05',
        title: 'Keep recurring money in view',
        body: 'Make regular bills and expected income easier to remember.',
        availability: 'Coming soon',
      },
      {
        number: '06',
        title: 'Ask Viara',
        body: 'Get educational insights based on your own numbers, not guesses.',
        availability: 'Coming soon',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'A simple start',
    heading: 'A clearer picture, one step at a time.',
    steps: [
      {
        number: '1',
        title: 'Set up in minutes',
        body: 'Choose your currency and add the account you want to start with.',
      },
      {
        number: '2',
        title: 'Log your money',
        body: 'Add transactions yourself or bring them in with a CSV file.',
      },
      {
        number: '3',
        title: 'Get clear answers',
        body: 'See patterns in your spending and make a plan that fits your life.',
      },
    ],
  },
  assistant: {
    eyebrow: 'Meet Viara',
    heading: 'A helpful view of your own numbers.',
    support: 'Coming soon. Ask a plain question and Viara will explain the figures it can see, or say when it needs more information.',
    question: 'How much did I spend on transport this month?',
    answerTemplate: 'Your sample data shows {spend} on transport, which is {over} over the {budget} budget you set.',
    sampleNumbersMinor: { spend: 4250000, over: 750000, budget: 3500000 },
    answerSource: 'Based on your sample numbers',
    exampleLabel: 'Example Viara conversation',
    disclaimer: 'Example conversation with sample figures. Viara gives educational insights, not licensed financial advice.',
  },
  privacy: {
    eyebrow: 'Your money is personal',
    heading: 'Built with your privacy in mind.',
    items: [
      {
        title: 'Your records stay yours',
        body: 'Your financial records are tied to your account and are not sold.',
      },
      {
        title: 'Only what is needed',
        body: 'We aim to collect the minimum information needed to make the app useful.',
      },
      {
        title: 'You stay in control',
        body: 'Export and deletion tools are planned, but are not available in this MVP yet.',
      },
    ],
  },
  faqs: {
    eyebrow: 'Good to know',
    heading: 'A few common questions.',
    items: [
      {
        question: 'Is it free?',
        answer: 'Viara is being built as an MVP. Pricing has not been decided yet.',
      },
      {
        question: 'Do I need to connect my bank?',
        answer: 'No. Bank linking is not available. You can enter money yourself or import a CSV.',
      },
      {
        question: 'Which currencies can I use?',
        answer: 'NGN, USD, GBP, EUR, GHS, KES, and ZAR are supported.',
      },
      {
        question: 'Is my data safe?',
        answer: 'We build with account-scoped access and privacy in mind. No online service can promise zero risk, so use a strong password and keep it private.',
      },
      {
        question: 'Who is Viara for?',
        answer: 'It is designed for young people managing allowances, jobs, side gigs, and more than one currency.',
      },
    ],
  },
  finalCta: {
    heading: 'Start with a clearer view of your money.',
    support: 'Set up your first account and take it one step at a time.',
    action: 'Create your account',
  },
  footer: {
    privacy: 'Privacy · TODO',
    terms: 'Terms · TODO',
    contact: 'Contact · TODO: add support email',
    note: 'Made for real money lives.',
  },
  legalPlaceholders: {
    privacy: {
      heading: 'Privacy information is being prepared.',
      body: 'TODO: Publish the Viara privacy notice before public launch. Export and deletion tools are not available in this MVP.',
    },
    terms: {
      heading: 'Terms are being prepared.',
      body: 'TODO: Publish the Viara terms of service before public launch.',
    },
  },
} as const

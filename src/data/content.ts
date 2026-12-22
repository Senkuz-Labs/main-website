export const steps = [
  { title: 'Agree what “correct” means', short: 'Your fields, your vocabulary, your rules. Your source of truth, not ours.', icon: 'check' },
  { title: 'Build a fixed test set', short: 'Versioned and frozen, so results can be compared over time.', icon: 'lock' },
  { title: 'Score it consistently', short: 'Fixed rules decide the score. AI may help explain why something failed, but it never decides whether it passed.', icon: 'ruler' },
  { title: 'Compare fairly', short: 'Same cases, same conditions, repeated runs, so noise isn’t mistaken for progress.', icon: 'scale' },
  { title: 'Check it generalizes', short: 'Some cases are set aside and never used for tuning. They show whether a fix works beyond the examples it was built on.', icon: 'layers' },
  { title: 'Fix from real feedback', short: 'Reproduce a reported problem, change one thing, then prove it helped and broke nothing else.', icon: 'wrench' },
  { title: 'Report and keep watching', short: 'A dashboard, a written report, and a flag when quality drops.', icon: 'bell' },
] as const;

export const services = [
  {
    id: 'evaluation-audit',
    title: 'Evaluation audit',
    summary: 'Find out how often one workflow is right, and exactly where it is wrong.',
    why: 'The starting point',
    whyText: 'A focused look at one named task, with every failure listed so you know what to do next.',
    includes: ['A test set built for your task', 'Scoring rules agreed with your experts', 'A list of failures, field by field', 'A written report with its limits stated'],
    visual: 'audit',
  },
  {
    id: 'ongoing-assurance',
    title: 'Ongoing assurance',
    summary: 'Re-check every model, prompt or vendor change before it reaches your users.',
    why: 'Why it matters',
    whyText: 'A fix in one place can break another. The same frozen test set shows it.',
    includes: ['The test set re-run after each change', 'A flag when quality drops', 'A dashboard showing results over time', 'Regular written summaries'],
    visual: 'assurance',
  },
  {
    id: 'fixes-and-enablement',
    title: 'Fixes and enablement',
    summary: 'Turn the findings into changes, and help your team review AI output well.',
    why: 'Why ask us',
    whyText: 'We already know where it fails, so every change can be measured.',
    includes: ['Changes to prompts and output rules', 'Routing uncertain cases to a person', 'Review queue design', 'Training for the people who check the output'],
    visual: 'fixes',
  },
] as const;

export const useCases = [
  { title: 'Invoices', fields: 'Vendor, total, due date, line items.', icon: 'receipt' },
  { title: 'Contracts', fields: 'Parties, renewal terms, termination notice period.', icon: 'file' },
  { title: 'Support tickets', fields: 'Issue category, urgency, promised follow-up.', icon: 'chat' },
  { title: 'Clinic notes', fields: 'Medicine, dose, frequency, status.', icon: 'pulse' },
] as const;

export const faqs = [
  { q: 'Do we need to be in healthcare?', a: 'No. Healthcare is our worked example. The same method applies to any AI that extracts data or produces output people act on.' },
  { q: 'Do you build or sell the AI model?', a: 'No. We check the system you are building or buying, so we have no reason to tell you it is ready when it isn’t.' },
  { q: 'Does an AI decide whether our AI passed?', a: 'No. Fixed rules decide the score. AI may help explain why something failed.' },
  { q: 'What do we need to bring?', a: 'One workflow you care about, someone who knows what a correct answer looks like, and examples you are allowed to share. Please don’t send sensitive data in your first message.' },
  { q: 'How much does it cost?', a: 'It depends on the workflow. Tell us about it and we will come back with a scope and a quote.' },
];

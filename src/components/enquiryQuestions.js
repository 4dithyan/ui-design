// Each question ID is also a key in the submitted service answers.
const choice = (id, label, ...options) => ({ id, label, options });

export const services = [
  {
    id: 'seo', label: 'SEO & Organic Growth',
    questions: [
      choice('goal', 'What is your primary SEO goal?', 'Improve Google rankings', 'Increase organic traffic', 'Local SEO', 'Technical SEO', 'SEO Audit', 'Complete SEO Management'),
    ],
  },
  {
    id: 'advertising', label: 'Digital Marketing & Advertising',
    questions: [
      choice('objective', 'What is your main marketing objective?', 'Generate leads', 'Increase sales', 'Brand awareness', 'Website traffic', 'App installs'),
    ],
  },
  {
    id: 'shopify', label: 'Shopify & E-commerce',
    questions: [
      choice('need', 'What do you need for your store?', 'New Shopify Store', 'Shopify Store Redesign', 'Store Customization', 'Shopify Migration', 'Conversion Rate Optimization', 'Ongoing Store Management'),
    ],
  },
  {
    id: 'website', label: 'Website Design & Development',
    questions: [
      choice('scope', 'Is this a new website or a redesign?', 'New Website', 'Redesign Existing Website'),
    ],
  },
  {
    id: 'mobile', label: 'Mobile App Development',
    questions: [
      choice('platform', 'Which platform do you need?', 'Android', 'iOS', 'Both Android & iOS', 'Not Sure Yet'),
    ],
  },
  {
    id: 'automation', label: 'Automation & AI Solutions',
    questions: [
      choice('goal', 'What would you like to automate?', 'Lead Management', 'WhatsApp Automation', 'CRM Automation', 'Email Marketing Automation', 'Workflow Automation', 'AI Chatbots', 'AI-Powered Business Solutions', 'Custom Automation'),
    ],
  },
  {
    id: 'social', label: 'Social Media Marketing',
    questions: [
      choice('objective', 'What is your main social media objective?', 'Grow Followers', 'Increase Engagement', 'Generate Leads', 'Increase Sales', 'Build Brand Awareness'),
    ],
  },
  {
    id: 'other', label: 'Something Else',
    questions: [
      { id: 'request', label: 'What would you like help with?', type: 'textarea', placeholder: 'Tell us what you have in mind and what you want to achieve.' },
    ],
  },
];

const commonSteps = [
  {
    id: 'budget', stage: 'Budget', title: 'What’s your estimated budget?',
    questions: [
      choice('budget', 'Estimated budget', 'Under ₹25,000', '₹25,000–₹50,000', '₹50,000–₹1,00,000', '₹1,00,000–₹3,00,000', '₹3,00,000+', 'Not Sure Yet'),
    ],
  },
  {
    id: 'timeline', stage: 'Timeline', title: 'When would you like to start?',
    questions: [
      choice('timeline', 'Preferred start date', 'Immediately', 'Within 1–2 Weeks', 'Within a Month', 'Within 2–3 Months', 'Just Exploring'),
    ],
  },
  {
    id: 'contact', stage: 'Contact Details', title: 'Almost there! Let’s get in touch.',
    questions: [
      { id: 'name', label: 'Full Name', autoComplete: 'name' },
      { id: 'email', label: 'Email Address', type: 'email', autoComplete: 'email' },
      { id: 'phone', label: 'Phone / WhatsApp Number', type: 'tel', autoComplete: 'tel' },
    ],
  },
];

export function visibleQuestions(service, answers) {
  return service.questions.filter(({ when }) => !when || answers?.[when.id] === when.value);
}

export function buildEnquirySteps(serviceList, answers) {
  const service = serviceList.length === 1 ? serviceList[0] : undefined;
  const question = service && visibleQuestions(service, answers[service.id])[0];
  return [
    { id: 'services', stage: 'Service Selection', title: 'What can we help you with?' },
    {
      id: 'brief', stage: 'Project Brief', title: question?.label ?? 'What are you looking to achieve?',
      questions: question ? [{ ...question, group: service.id }] : [
        { id: 'notes', group: 'notes', label: 'Project goal', type: 'textarea', placeholder: 'In a sentence or two, tell us what you need across the services you chose.' },
      ],
    },
    ...commonSteps,
  ];
}

export function buildEnquiryPayload(serviceList, answers) {
  const [briefQuestion] = buildEnquirySteps(serviceList, answers)[1].questions;
  const briefAnswer = answers[briefQuestion.group]?.[briefQuestion.id];
  return {
    selectedServices: serviceList.map(({ id, label }) => ({ id, label })),
    serviceAnswers: Object.fromEntries(serviceList.map((service) => [
      service.id,
      briefQuestion.group === service.id ? {
        [briefQuestion.id]: briefQuestion.type === 'url' && briefAnswer
          ? normalizeUrl(briefAnswer.trim())
          : typeof briefAnswer === 'string' ? briefAnswer.trim() : briefAnswer,
      } : {},
    ])),
    business: answers.business ?? {},
    budget: answers.budget?.budget,
    timeline: answers.timeline?.timeline,
    notes: briefQuestion.group === 'notes' ? briefAnswer?.trim() ?? '' : '',
    contact: Object.fromEntries(Object.entries(answers.contact).map(([key, value]) => [key, value.trim()])),
    submittedAt: new Date().toISOString(),
  };
}

export function normalizeUrl(value) {
  try {
    const url = new URL(/^[\w+.-]+:/i.test(value) && !/^[^/]+:\d+(?:\/|$)/.test(value) ? value : 'https://' + value);
    if (['http:', 'https:'].includes(url.protocol) && url.hostname.includes('.') && !url.username && !url.password) return url.href;
  } catch {
    // Invalid URLs are handled by the question validator.
  }
  return '';
}

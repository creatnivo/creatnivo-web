/**
 * All public copy for the site, taken from docs/website-content.md.
 * Edit wording here; components only handle layout.
 */

export const site = {
  name: 'CreatNivo',
  strapline: 'Design. Engineering. Growth.',
  /**
   * Public contact details. Leave empty until the business email and social
   * profiles are verified; empty values are simply not shown.
   */
  email: '',
  social: [] as { label: string; url: string }[],
};

export const nav = [
  { id: 'top', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
] as const;

export const hero = {
  motto: ['Create.', 'Innovate.', 'Elevate.'],
  headline: ['Your ideas.', 'Our technology.', 'Real possibilities.'],
  intro:
    'We bring creativity, design and technology together to help businesses build meaningful digital experiences, simplify operations and unlock new opportunities.',
  primaryCta: "Let's Build Together",
  secondaryCta: 'Explore Our Services',
};

export const about = {
  title: 'Who We Are',
  lead: 'CreatNivo is a creative technology startup with a simple vision — to turn ideas into impactful digital solutions.',
  body: 'We combine strategic thinking, human-centred design and modern technology to help businesses establish, transform and grow their digital presence.',
};

export const services = {
  title: 'What We Do',
  pillars: [
    {
      name: 'Design',
      items: [
        {
          title: 'Brand & Creative Design',
          description: 'Build a distinctive identity that connects your business with the right audience.',
        },
        {
          title: 'UI/UX Design',
          description: 'Create intuitive, engaging and user-friendly digital experiences.',
        },
      ],
    },
    {
      name: 'Engineering',
      items: [
        {
          title: 'Web & Application Development',
          description: 'Build responsive websites, web applications and scalable digital solutions.',
        },
        {
          title: 'Enterprise Technology Solutions',
          description: 'Modernise business applications and simplify complex digital processes.',
        },
      ],
    },
    {
      name: 'Growth',
      items: [
        {
          title: 'AI & Business Automation',
          description: 'Explore intelligent solutions that simplify workflows and improve productivity.',
        },
        {
          title: 'Digital Growth & Support',
          description: 'Strengthen your digital presence through continuous improvement and technology support.',
        },
      ],
    },
  ],
};

export const why = {
  title: 'Why CreatNivo?',
  reasons: [
    { title: 'Creative thinking', description: 'Fresh ideas with a clear business purpose.' },
    { title: 'Technology expertise', description: 'Modern, practical and scalable solutions.' },
    { title: 'Customer-first approach', description: 'Your business goals guide our decisions.' },
    { title: 'Transparent collaboration', description: 'Clear communication and defined deliverables.' },
  ],
};

export const process = {
  title: 'How We Work',
  summary:
    'We understand your business, design the right solution, bring it to life and continuously improve it.',
  steps: [
    { name: 'Discover', line: 'We understand your business.' },
    { name: 'Design', line: 'We design the right solution.' },
    { name: 'Develop', line: 'We bring it to life.' },
    { name: 'Evolve', line: 'We continuously improve it.' },
  ],
};

export const contact = {
  headline: "Let's create something meaningful.",
  body: "Whether you're starting a business, transforming an existing one or exploring a new idea, let's discover what we can create together.",
  formTitle: 'Start a Conversation',
  submit: 'Send Enquiry',
  successTitle: 'Thank you — your enquiry is with us.',
  successBody: "We'll be in touch at {email}.",
};

/**
 * Homepage FAQs. Shared by the FAQ accordion (Answer.jsx) and the FAQPage
 * JSON-LD on the homepage so the visible text and structured data match.
 */
export const HOME_FAQS = [
  {
    q: "What is AI software development?",
    a: "AI software development is the design and build of software that uses artificial intelligence to do part of the work, such as answering questions from your own documents, extracting data, making predictions or carrying out routine tasks. It covers the model and everything around it: data connections, integrations, permissions, testing and monitoring once it is live.",
  },
  {
    q: "Should we build custom AI or use an off-the-shelf AI tool?",
    a: "If a ready-made tool already handles the task well, it is usually quicker and cheaper to start there. Custom AI software makes more sense when the work depends on your own data, needs to connect to core systems such as your CRM or ERP, or must meet specific accuracy, security or hosting requirements. We assess this during discovery and will recommend an existing product when it is the better fit.",
    link: {
      href: "/resources/blog/custom-ai-software-vs-off-the-shelf-ai-tools",
      label: "Read our comparison of custom AI and off-the-shelf tools",
    },
  },
  {
    q: "How long does a typical software project take?",
    a: "Most MVP projects are delivered within 6 to 8 weeks. Full-scale enterprise solutions typically take 3 to 6 months depending on complexity. We work in agile sprints and share weekly progress updates, so you always know where your project stands.",
  },
  {
    q: "Do you provide ongoing support after launch?",
    a: "Yes. We offer monitoring, bug fixes, security updates and feature development after launch, with flexible support plans and agreed response times for critical systems.",
  },
  {
    q: "Can you integrate with our existing systems?",
    a: "Yes. We build secure API integrations with CRMs, ERPs, payment gateways, accounting tools and legacy software, including connecting AI features to the systems your team already uses, and we can modernise existing systems in phases to limit disruption to your operations.",
  },
  {
    q: "What technologies do you use?",
    a: "We use React, Next.js, Node.js, Python, Laravel, Flutter and cloud platforms including AWS, Azure and Google Cloud. We choose the stack that best fits your performance, security and budget needs.",
  },
  {
    q: "Is my data secure with your solutions?",
    a: "Security is built into every project. We follow OWASP standards and GDPR best practice, use encryption, role-based access and regular security testing, and sign NDAs on request.",
  },
  {
    q: "How do you handle project pricing?",
    a: "We offer fixed-price and time-and-materials models depending on scope. After a free consultation we provide a clear estimate with milestones.",
    /** Rendered after the answer on the page; not part of the schema text. */
    link: { href: "/contact", label: "Request your free quote" },
  },
] as const;

export function homeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

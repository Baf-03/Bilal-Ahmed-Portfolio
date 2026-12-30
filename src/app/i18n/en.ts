/*
 * Site copy for the redesigned pages. English is the source of truth: every other
 * locale must have exactly the same shape (enforced by the SiteCopy type).
 * Technology names, code, logs and proper nouns stay in English on purpose.
 */
export const en = {
  nav: {
    name: "Bilal Ahmed",
    role: "Software Engineer",
    cta: "Let's talk",
    menu: "Open menu",
    close: "Close menu",
    theme: "Toggle dark mode",
    language: "Language",
    sections: "Sections",
    links: { how: "How I work", stack: "Stack", work: "Work", blogs: "Writing", contact: "Contact" },
  },
  hero: {
    headlineLead: "I build software and AI products that hold up in",
    headlineAccent: "production.",
    intro:
      "4+ years taking products from architecture to launch: full-stack apps, real-time services and LLM pipelines. Right now I lead AI workflows and AWS infrastructure.",
    ctaWork: "See my work",
    ctaContact: "Get in touch",
    scroll: "Scroll to explore",
    stackLabel: "Tech stack",
  },
  how: {
    label: "How I work",
    heading: "Engineering that holds up when real users arrive.",
    intro:
      "The habits behind the products I ship. Less about frameworks, more about what keeps a system fast, correct and easy to change a year later.",
    principles: [
      {
        title: "Design for scale before it hurts",
        body: "Queues, load balancing and indexed queries planned up front, so a traffic spike is a graph, not an outage.",
      },
      {
        title: "AI that earns its place",
        body: "LLMs, RAG and vector search wired into real workflows, with fallbacks for when a model is slow or wrong.",
      },
      {
        title: "Own the whole path",
        body: "Schema, APIs, UI, deployment and access control. Fewer hand-offs means fewer things fall through the cracks.",
      },
      {
        title: "Ship, observe, harden",
        body: "CI/CD, containers and proper logging from day one, so problems are found by dashboards before users.",
      },
    ],
  },
  cta: {
    label: "Have something in mind?",
    headingLead: "A product that needs to scale, or an AI feature that needs to",
    headingAccent: "ship?",
    body: "Tell me what you are building. I usually reply within a day with questions, a rough plan and an honest view on what it takes.",
    cta: "Start a conversation",
    copy: "Copy email",
    copied: "Copied",
  },
  stack: {
    label: "Stack",
    heading: "Tools I reach for, grouped by the problem they solve.",
    intro: "Highlighted ones are what I use day to day in production. The rest I have shipped with and can pick up quickly.",
    core: "Daily drivers",
    more: "Also shipped with",
    tablist: "Technology categories",
    categories: {
      ai: { name: "AI & ML", summary: "Applied AI: LLM features, retrieval, vision and fraud models inside real products." },
      backend: { name: "Backend", summary: "APIs, data models and messaging that stay fast under load." },
      cloud: {
        name: "Cloud & DevOps",
        summary: "AWS Certified Solutions Architect. Deploying, scaling and watching systems once they are live.",
      },
      frontend: { name: "Frontend", summary: "Interfaces that load fast and stay maintainable." },
      languages: { name: "Languages", summary: "What the code above is actually written in." },
      tooling: { name: "Tooling", summary: "Everything around the code: testing, docs and integrations." },
    },
  },
  work: {
    label: "Selected work",
    heading: "Problems I have shipped solutions for.",
    intro: "A few systems from the last four years. Names left out, the engineering left in.",
    outcome: "Outcome",
    items: [
      {
        title: "Fraud detection pipeline",
        area: "Applied ML",
        summary:
          "An AI/ML pipeline that scores business activity and flags suspicious patterns, so fraud is caught before it becomes a loss.",
        outcome: "Fraudulent activity flagged early",
      },
      {
        title: "AI voice learner for enterprise",
        area: "Voice AI",
        summary:
          "A voice-first training assistant for companies. Employees talk through sales scenarios and technical topics, and the AI explains, asks follow-up questions and adapts to what they get wrong.",
        outcome: "Teams learn sales and product detail by conversation, not slide decks",
      },
      {
        title: "AI warranty claims pipeline",
        area: "Vision AI",
        summary:
          "Customers submit photos and videos with their warranty claim. The AI goes through them, spots damage and anything that looks off, and tells the team which claims are fine and which need a closer look.",
        outcome: "Claims pre-checked automatically, with suspicious ones flagged for review",
      },
      {
        title: "Yard builder tool",
        area: "AI + estimation",
        summary:
          "Plans shipyard and cattle-yard projects and calculates the bill of materials, turning layout inputs into quantity and cost estimates.",
        outcome: "Bill of materials generated straight from the layout",
      },
      {
        title: "Visual similarity search",
        area: "Computer vision",
        summary:
          "Scraped and cleaned a product catalogue, generated CLIP and ResNet-18 embeddings, and served image-to-image and text-to-image lookups from a FAISS index.",
        outcome: "Search by photo or by description, at vector-index speed",
      },
      {
        title: "RAG assistant with fallback",
        area: "LLM",
        summary:
          "A production chatbot grounded in company data through Pinecone retrieval, running on hosted models with a local model fallback when a provider is slow or down.",
        outcome: "Answers keep flowing through provider outages",
      },
      {
        title: "Live fleet tracking",
        area: "Real-time",
        summary:
          "Geofencing, speed monitoring and curfew rules built on Haversine distance and ray casting, streamed to parents and operators over WebSockets.",
        outcome: "Live location and alerts on every trip",
      },
      {
        title: "Custom ERP platform",
        area: "Full stack",
        summary:
          "Inventory, reporting dashboards and workflow automation behind role-based APIs, designed with the operations team that uses it every day.",
        outcome: "60% gain in operational efficiency",
      },
      {
        title: "Performance-first web apps",
        area: "Frontend",
        summary: "SEO-focused React and Gatsby builds with image, bundle and rendering work aimed squarely at load time.",
        outcome: "Page load times cut by 50%",
      },
    ],
  },
  oss: {
    label: "Open source",
    intro:
      "A production-ready Express and TypeScript backend in one command. The structure, auth and integrations I kept rebuilding for every project, packaged so nobody has to start from an empty folder.",
    npm: "View on npm",
    github: "Source on GitHub",
    included: "What you get",
    copy: "Copy command",
    copied: "Copied",
    features: [
      "Async error handling built in",
      "Typed end to end",
      "PostgreSQL schema and migrations",
      "JWT, OTP and OAuth flows",
      "Real-time events",
      "Payments ready to configure",
      "Image uploads",
      "Container and compose files",
    ],
  },
  edu: {
    label: "Education & certification",
    heading: "A computer science degree, an AWS certification, and the courses that filled the gaps.",
    degreeLabel: "Degree",
    certLabel: "Certification",
    viewCert: "View certificate",
    verify: "Verify on AWS",
    credentialsLabel: "Courses & credentials",
    communityLabel: "Community",
    gpa: "GPA",
    view: "View",
    issued: "Issued",
    validUntil: "Valid until",
    validationCode: "Validation code",
    badge: "badge",
    school: "University of Karachi",
    degree: "BS Computer Science",
    notes: ["Focus on software engineering and systems", "Prime Minister's Youth Laptop award for academic performance"],
    communityRole: "Technical team member",
    stats: ["workshops and tech events organised", "students trained hands-on"],
  },
  testimonials: {
    label: "Kind words",
    heading: "From people I have built with.",
    prev: "Previous testimonial",
    next: "Next testimonial",
    slideOf: "{n} of {total}",
    anonymous: "Anonymous client",
    items: [
      {
        quote: "Great freelancer! Highly professional and delivers quality work on time. Would definitely recommend.",
        role: "Software Engineer",
      },
      {
        quote: "Great at meeting deadlines. Excellent communication and technical knowledge. Available anytime with enthusiasm.",
        role: "Tech company",
      },
      {
        quote: "Reliable and motivated. Consistently meets targets on time and brings a fresh perspective to projects.",
        role: "Senior Software Engineer",
      },
      {
        quote: "Unmatched combination of technical expertise and creative innovation. Highly recommended.",
        role: "Tech event",
      },
    ],
  },
  blog: {
    label: "Writing",
    heading: "Notes on AI, systems and the web.",
    latest: "Latest",
    read: "Read article",
  },
  contact: {
    label: "Contact",
    heading: "Let's build something that holds up.",
    intro: "A short message about what you are working on is enough. I reply within a day.",
    name: "Your name",
    email: "Email",
    message: "What are you building?",
    messagePlaceholder: "A few lines about the product, the problem and the timeline.",
    send: "Send message",
    sending: "Sending",
    sent: "Message sent",
    sentNote: "Thanks. I will get back to you within a day.",
    failed: "That did not go through. Please try again, or email me directly.",
    required: "Required",
    invalidEmail: "Enter a valid email address",
    tooShort: "A little more detail, please (at least 10 characters)",
    elsewhere: "Elsewhere",
    chat: "Chat directly",
  },
  footer: {
    label: "Footer",
    closing: "Have an idea worth building?",
    cta: "Start a conversation",
    navTitle: "Sections",
    socialTitle: "Elsewhere",
    newsTitle: "Occasional notes",
    newsText: "New articles on AI and backend engineering. No spam, unsubscribe any time.",
    emailLabel: "Email address",
    subscribe: "Subscribe",
    subscribed: "Subscribed",
    invalid: "Enter a valid email address",
    failed: "Could not subscribe right now. Please try again.",
    top: "Back to top",
    rights: "All rights reserved.",
    built: "Designed and built by Bilal, with Next.js.",
    nav: {
      about: "Home",
      how: "How I work",
      stack: "Stack",
      work: "Selected work",
      oss: "Open source",
      edu: "Education",
      blogs: "Writing",
      contact: "Contact",
    },
  },
};

export type SiteCopy = typeof en;

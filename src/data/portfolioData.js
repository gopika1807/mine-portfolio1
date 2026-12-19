/**
 * Portfolio Configuration & Content Data
 * --------------------------------------
 * Update PORTFOLIO_CONFIG below to connect your Luxe Thread publish link
 * and personal contact URLs.
 */

export const PORTFOLIO_CONFIG = {
  luxeThreadPublishUrl: "", // Paste your Luxe Thread published URL here (e.g. "https://luxethread.example.com")
  email: "",                // e.g. "gopikashree@gmail.com"
  linkedinUrl: "",          // e.g. "https://linkedin.com/in/your-profile"
  githubUrl: ""             // e.g. "https://github.com/your-username"
};

export const PROFILE = {
  name: "Gopikashree",
  initials: "GS",
  role: "CS Undergraduate • IITM Data Science",
  availability: "Available for Interviews & Internships",
  location: "Koviloor, Tamil Nadu, India",
  primaryDegree: "3rd Year B.Sc. CS",
  dualProgram: "IITM B.S. Data Science",
  clientFocus: "Web & US Order Systems",
  quickFacts: [
    { key: "College", value: "Nachiappa Swamigal Arts & Science College, Koviloor" },
    { key: "IIT Madras", value: "B.S. Data Science (Foundational Level)" },
    { key: "Delivered", value: "Luxe Thread — Tailoring Website" },
    { key: "Current Work", value: "Prarthana Flowers (USA) — Order Management" }
  ]
};

export const PILLARS = [
  {
    num: "01",
    title: "Client-First Design",
    description:
      "Turning business goals — from bespoke tailoring showcases to international floral orders — into clear digital experiences."
  },
  {
    num: "02",
    title: "Structured Problem Solving",
    description:
      "Applying foundational data science logic and CS fundamentals to organize order states, customer details, and workflows cleanly."
  },
  {
    num: "03",
    title: "Continuous Execution",
    description:
      "Balancing dual academic programs while shipping real deliverables and collaborating with clients across time zones."
  }
];

export const PROJECTS = [
  {
    id: "luxe-thread",
    badge: "Client Website",
    badgeVariant: "delivered",
    scope: "Web Design & Front-End",
    title: "Luxe Thread — Tailoring Website",
    summary:
      "Designed and built a modern digital storefront for a tailoring business to showcase bespoke stitching services, craftsmanship, and easy customer inquiry paths.",
    tags: ["UI / UX Design", "Responsive Web", "Brand Presentation", "Client Delivery"],
    previewType: "luxe",
    caseStudy: {
      eyebrow: "Client Project 01 // Tailoring Website",
      title: "Luxe Thread — Bespoke Tailoring Web Experience",
      lead:
        "An end-to-end client website designed to present bespoke tailoring services with clarity, elegance, and straightforward customer navigation.",
      overview:
        "The client needed a polished digital presence that reflects the craft and precision of custom tailoring while making it effortless for visitors to explore services and connect.",
      highlights: [
        "Designed a refined visual hierarchy suited for a tailoring brand, balancing typography, spacing, and service clarity.",
        "Structured sections for tailoring offerings, craftsmanship highlights, and customer inquiry flow across desktop and mobile screens.",
        "Delivered the project directly for the client, managing layout refinement and responsive presentation."
      ],
      interviewTakeaway:
        "Demonstrates my ability to understand a client's brand tone, translate offline tailoring services into a structured digital storefront, and deliver a complete web project."
    }
  },
  {
    id: "prarthana-flowers",
    badge: "Active USA Client",
    badgeVariant: "active",
    scope: "Order Management System",
    title: "Prarthana Flowers (USA) — Order Management",
    summary:
      "Working on an order management workflow for a US-based floral client to streamline incoming flower orders, track preparation stages, and coordinate timely fulfillment.",
    tags: ["Order Workflow", "US Client Collaboration", "Status Tracking", "System Design"],
    previewType: "flowers",
    caseStudy: {
      eyebrow: "Client Project 02 // Active USA Client",
      title: "Prarthana Flowers (USA) — Flower Order Management",
      lead:
        "Ongoing operational system work for a US-based floral client to organize, track, and manage incoming flower orders cleanly.",
      overview:
        "Managing recurring and custom flower orders requires clear visibility into order items, preparation stages, and fulfillment timelines. I am actively working on streamlining this order management workflow for Prarthana Flowers in the USA.",
      highlights: [
        "Structuring order records so floral items, quantities, and delivery statuses stay organized and easy to review.",
        "Designing clear status transitions (scheduled, preparing, dispatched) to reduce manual tracking friction.",
        "Collaborating with an international US client — aligning technical organization with day-to-day floral operations."
      ],
      interviewTakeaway:
        "Highlights my ability to work with international client requirements, apply structured data thinking from my IITM Data Science & CS studies, and build practical order-management workflows."
    }
  }
];

export const EDUCATION = [
  {
    badge: "Dual Degree • Ongoing",
    level: "Foundational Level",
    degree: "B.S. in Data Science and Applications",
    institution: "Indian Institute of Technology Madras (IITM)",
    description:
      "Building strong analytical foundations in computational thinking, mathematics for data science, statistics, and structured problem solving through IIT Madras's undergraduate program."
  },
  {
    badge: "Undergraduate • 3rd Year",
    level: "B.Sc. Computer Science",
    degree: "Bachelor of Science in Computer Science",
    institution: "Nachiappa Swamigal Arts and Science College, Koviloor",
    description:
      "Pursuing core computer science coursework covering programming, data structures, databases, web technologies, and software engineering principles alongside real-world client projects."
  }
];

export const CAPABILITIES = [
  {
    icon: "layout",
    title: "Web & Interface Design",
    description: "Crafting clean, responsive layouts, visual hierarchy, and mobile-friendly client websites.",
    chips: ["React", "HTML5 & CSS3", "JavaScript", "Responsive UI"]
  },
  {
    icon: "chart",
    title: "Data & Analytical Thinking",
    description: "Structuring business data, order states, and analytical logic from IITM Data Science training.",
    chips: ["Python", "Statistics Basics", "Computational Thinking", "Data Organization"]
  },
  {
    icon: "users",
    title: "Client & Workflow Execution",
    description: "Translating client needs into actionable scopes, managing revisions, and supporting US-based operations.",
    chips: ["Requirement Gathering", "Order Workflows", "Client Communication", "Iterative Delivery"]
  }
];


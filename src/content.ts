export type ProjectLink = { label: string; href: string };
export type Project = {
  name: string; category: string; featured: boolean; imageCaption: string;
  summary: string; thumbUrl: string; tags: string[]; links: ProjectLink[];
  role: string; outcome: string; highlights: string[];
  videoUrl?: string; videoCaption?: string;
};
export type Study = { title: string; place: string; period: string; details?: string };
export type SkillGroup = { name: string; description: string; items: string[] };
export type WorkExperience = {
  title: string; company: string; location: string; period: string; summary: string; imageUrl: string;
};
type PortfolioContent = {
  hero: { headline: string; role: string; roleParts: string[]; subheadline: string; overview: string };
  about: { title: string; bullets: string[] };
  studies: Study[]; skills: SkillGroup[]; workExperience: WorkExperience[]; projects: Project[];
};

export const content: PortfolioContent = {
  "hero": {
    "headline": "Erfan Echresh",
    "role": "Full-stack software engineer and AI engineer.",
    "roleParts": ["Full-stack software engineer", "AI engineer"],
    "subheadline": "Building useful software for complex systems.",
    "overview": "I design and build AI-powered products and the full-stack systems behind them, turning complex requirements into software people can rely on and enjoy using."
  },
  "about": {
    "title": "A systems thinker.",
    "bullets": [
      "Python/Django developer with experience across backend systems, full-stack delivery, AI integration, and blockchain-based applications.",
      "Builds production-oriented features including dashboards, reservation systems, order tracking, MFA, payment flows, and real-time analytical interfaces.",
      "Brings a data science and computational neuroscience background to products that need clear analysis, experimentation, and technical rigor."
    ]
  },
  "studies": [
    {
      "title": "Cognitive neuroimaging & data science",
      "place": "University of Birmingham, UK",
      "period": "MSc · 2024–2025",
      "details": "Specialized in computational neuroscience. Designed Unity VR experiments with haptic and visual feedback to study material softness perception, then analyzed behavioral and cognitive responses."
    },
    {
      "title": "Electrical engineering",
      "place": "K.N. Toosi University of Technology, Iran",
      "period": "BSc · 2019–2024",
      "details": "Specialized in control systems. Built an Ethereum DApp for secure medical IoT data transfer with privacy, integrity, and scalability requirements."
    }
  ],
  "skills": [
    {
      "name": "Backend",
      "description": "Domain models, access control, and APIs that support real operations.",
      "items": [
        "Python",
        "Django",
        "FastAPI",
        "C#",
        "PostgreSQL",
        "REST APIs",
        "LoopBack 4"
      ]
    },
    {
      "name": "Interfaces",
      "description": "Web and mobile interfaces that make complex workflows easier to use.",
      "items": [
        "React",
        "React Native",
        "Expo",
        "TypeScript",
        "Vite",
        "TanStack Query",
        "Bootstrap"
      ]
    },
    {
      "name": "AI & data",
      "description": "Connecting analysis services and making their outputs understandable.",
      "items": [
        "Pandas",
        "AI integration",
        "Stable Diffusion",
        "Data visualization",
        "AIMOCAP integration"
      ]
    },
    {
      "name": "Systems",
      "description": "Secure access, scheduled tasks, and decentralized data transfer.",
      "items": [
        "Git",
        "Blockchain",
        "Ethereum DApps",
        "MFA",
        "Cron jobs"
      ]
    }
  ],
  "workExperience": [
    {
      "title": "Mobile App & Backend Integration",
      "company": "Teknik · Rally Form",
      "location": "",
      "period": "2026 – Present",
      "imageUrl": "project_samples/teknik-serve-color.webp",
      "summary": "Built the React Native/Expo mobile app and integrated the AIMOCAP analysis service through a TypeScript/LoopBack 4 backend. Connected video uploads with serve scores, coaching feedback, professional-player comparisons, and session history."
    },
    {
      "title": "Full-Stack Developer",
      "company": "Motion Dynamics",
      "location": "Birmingham, UK",
      "period": "Sep 2025 – Present",
      "imageUrl": "work-history/motion-dynamics-analytics.png",
      "summary": "Developing full-stack analytics with C#, FastAPI, and React, including JSON-driven reports, dynamic charts, and a synchronized 3D human body model that maps performance data to physical states in real time."
    },
    {
      "title": "Freelance Full-Stack Developer",
      "company": "E-Commerce Platform",
      "location": "Remote",
      "period": "Dec 2024 – Oct 2025",
      "imageUrl": "work-history/ecommerce-platform.png",
      "summary": "Designed and built a Django, Bootstrap, and PostgreSQL platform with product management, customer accounts, order tracking, secure payments, and responsive layouts."
    },
    {
      "title": "Python Back-End Developer",
      "company": "Rastaar",
      "location": "Tehran, Iran",
      "period": "Feb 2024 – Jun 2024",
      "imageUrl": "work-history/mgc-marketplace-ai.png",
      "summary": "Built Python, Django, and FastAPI modules for an NFT marketplace and subscription commerce platform, including seller dashboards, order tracking, email/SMS MFA, and Stable Diffusion image-generation features."
    },
    {
      "title": "Freelance Full-Stack Developer",
      "company": "Butterfly Nail Club",
      "location": "London, UK",
      "period": "Dec 2023 – Apr 2024",
      "imageUrl": "work-history/butterfly-booking-system.png",
      "summary": "Built a Django REST and Bootstrap reservation system with booking models, worker scheduling, and automated time-release cron jobs."
    },
    {
      "title": "Python Full-Stack Developer",
      "company": "Saman Ab Imen",
      "location": "Ahvaz / Tehran, Iran",
      "period": "Sep 2022 – Jan 2024",
      "imageUrl": "work-history/saman-intranet-automation.png",
      "summary": "Developed an intranet automation system with multi-level access control, task tracking, employee activity logging, service presentation, and Django-backed responsive interfaces."
    }
  ],
  "projects": [
    {
      "name": "Motion Dynamics",
      "videoUrl": "videos/motion-dynamics.mp4",
      "category": "Analytics",
      "featured": true,
      "imageCaption": "Motion Dynamics reporting interface",
      "summary": "C# and FastAPI services connected to a React analytics interface for sports-performance reports, interactive charts, and synchronized 3D movement.",
      "thumbUrl": "project_samples/web_report_sample.webp",
      "tags": [
        "C#",
        "FastAPI",
        "React",
        "Charts",
        "JSON Data"
      ],
      "role": "Full-stack developer",
      "outcome": "Made complex performance data easier to interpret and discuss.",
      "highlights": [
        "Worked across C# and FastAPI backend services and React reporting interfaces.",
        "Built dynamic charts, tooltips, and report interfaces for sports-performance data.",
        "Mapped API data to a synchronized 3D human body model with backend and data teams."
      ],
      "links": [
        {
          "label": "Visit Motion Dynamics",
          "href": "https://motiondynamics.ai/"
        }
      ]
    },
    {
      "name": "Teknik",
      "videoUrl": "videos/teknik.mp4",
      "category": "Mobile",
      "featured": true,
      "imageCaption": "Tennis serve study · Project illustration",
      "summary": "Teknik, a Rally Form product, helps tennis players improve their serve through video analysis, phase-by-phase scores, coaching feedback, professional-player comparisons, and session history.",
      "thumbUrl": "project_samples/teknik-serve-color.webp",
      "tags": [
        "React Native",
        "Expo",
        "TypeScript",
        "LoopBack 4",
        "React",
        "Vite",
        "TanStack Query"
      ],
      "role": "Mobile app and backend integration",
      "outcome": "Helps players review their serve, compare technique, and revisit earlier training sessions.",
      "highlights": [
        "Built the React Native/Expo mobile app and integrated the AIMOCAP analysis service through a TypeScript/LoopBack 4 backend.",
        "Connected video uploads to phase-by-phase serve scores and coaching feedback.",
        "Developed professional-player comparisons and session history so players can review technique over time."
      ],
      "links": [
        {
          "label": "Visit Teknik",
          "href": "https://www.rally-form.com/"
        }
      ]
    },
    {
      "name": "Rastaar",
      "videoUrl": "videos/rastaar.mp4",
      "category": "Platforms",
      "featured": true,
      "imageCaption": "Seller dashboard · Illustrative interface",
      "summary": "Python, Django, and FastAPI backend systems for an NFT marketplace and subscription commerce platform, with seller workflows, secure access, and AI image generation.",
      "thumbUrl": "project_samples/rastaar-seller-workspace.webp",
      "tags": [
        "Python",
        "Django",
        "FastAPI",
        "MFA",
        "Stable Diffusion"
      ],
      "role": "Python back-end developer",
      "outcome": "Connected marketplace operations, subscription commerce, and AI features in one platform.",
      "highlights": [
        "Built Python, Django, and FastAPI modules for marketplace and subscription commerce workflows, including seller dashboards and order tracking.",
        "Implemented email and SMS multi-factor authentication for secure access.",
        "Integrated Stable Diffusion image-generation features into the platform."
      ],
      "links": [
        {
          "label": "Visit Rastaar",
          "href": "https://rastaar.com/en"
        }
      ]
    },
    {
      "name": "E-Commerce Platform",
      "videoUrl": "videos/e-commerce-platform.mp4",
      "category": "Commerce",
      "featured": false,
      "imageCaption": "Commerce project · Concept visual",
      "summary": "A Django e-commerce system with product management, customer accounts, order tracking, PostgreSQL persistence, and secure payment integration.",
      "thumbUrl": "project_samples/ecommerce-concept.webp",
      "tags": [
        "Django",
        "PostgreSQL",
        "Bootstrap",
        "Payments"
      ],
      "role": "Freelance full-stack developer",
      "outcome": "Brought products, customer accounts, orders, and payments into one maintainable platform.",
      "highlights": [
        "Designed backend models and operational workflows for products, customers, and orders.",
        "Integrated secure payment flows and responsive customer-facing layouts.",
        "Built for maintainability so sales operations could be managed without developer support."
      ],
      "links": []
    },
    {
      "name": "Reservation System",
      "videoUrl": "videos/reservation-system.mp4",
      "category": "Automation",
      "featured": false,
      "imageCaption": "Booking project · Concept visual",
      "summary": "A web-based booking platform for Butterfly Nail Club using Django, REST APIs, Bootstrap, worker scheduling, and automated release jobs.",
      "thumbUrl": "project_samples/reservation-concept.webp",
      "tags": [
        "Django",
        "REST APIs",
        "Bootstrap",
        "Automation"
      ],
      "role": "Freelance full-stack developer",
      "outcome": "Simplified worker scheduling and the day-to-day booking workflow.",
      "highlights": [
        "Modeled booking availability around workers, appointments, and service timing.",
        "Implemented cron-based release logic to keep availability accurate.",
        "Created a practical interface for day-to-day booking operations."
      ],
      "links": []
    },
    {
      "name": "Medical Data DApp",
      "videoUrl": "videos/medical-data-dapp.mp4",
      "category": "Research",
      "featured": false,
      "imageCaption": "Medical data project · Concept visual",
      "summary": "A blockchain thesis project for secure medical IoT data transfer using Ethereum and decentralized application patterns.",
      "thumbUrl": "project_samples/medical-dapp-concept.webp",
      "tags": [
        "Blockchain",
        "Ethereum",
        "DApp",
        "Data Privacy"
      ],
      "role": "Research, protocol design, and implementation",
      "outcome": "Explored privacy, integrity, and scalability for healthcare communication.",
      "highlights": [
        "Designed a decentralized approach for sensitive medical IoT data transfer.",
        "Focused on secure data handling, integrity, and real-world healthcare constraints.",
        "Connected electrical engineering research with practical blockchain architecture."
      ],
      "links": []
    }
  ]
};


import { Project, Experience, Skill, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Timeline', path: '/experience' },
  { label: 'Skills', path: '/stack' },
];

export const SKILLS: Skill[] = [
  {
    category: "App Development",
    items: [
      { name: "Flutter", level: 90 },
      { name: "Dart", level: 88 },
      { name: "Firebase / Firestore", level: 85 },
      { name: "Mobile UI Design", level: 85 }
    ]
  },
  {
    category: "Web Development",
    items: [
      { name: "HTML / CSS", level: 95 },
      { name: "PHP", level: 85 },
      { name: "MySQL", level: 88 },
      { name: "Bootstrap / JS", level: 80 }
    ]
  },
  {
    category: "Languages & Tools",
    items: [
      { name: "Python", level: 40 },
      { name: "Git / GitHub", level: 75 },
      { name: "VS Code", level: 90 },
      { name: "Android Studio", level: 80 }
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "edu-1",
    role: "MSc. Information Technology",
    company: "CHARUSAT UNIVERSITY",
    period: "07/2024 - Present",
    description: [
      "Actively pursuing a Master's degree in Information Technology.",
      "Building advanced technical knowledge in software engineering and data systems.",
      "Focusing on full-stack development methodologies and emerging technologies."
    ],
    tech: ["Advanced IT", "Software Engineering"]
  },
  {
    id: "edu-2",
    role: "Bachelor of Computer Application",
    company: "CHARUSAT UNIVERSITY",
    period: "06/2021 - 06/2024",
    description: [
      "Graduated with a strong academic foundation in computer science principles.",
      "Developed core programming skills in Web and Application development.",
      "Completed multiple academic projects demonstrating practical coding ability."
    ],
    tech: ["BCA", "Computer Science"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-7",
    title: "Aurea Luxury Salon",
    subtitle: "Luxury Hair & Beauty Experience",
    description: "A premium salon and beauty experience designed as a private digital sanctuary. Aurea presents bespoke hair, makeup, skin, nail, and spa treatments through curated service discovery, master stylist profiles, immersive before-and-after galleries, package browsing, editorial content, FAQs, and a concierge booking flow.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Responsive UI", "Booking Experience"],
    metrics: [
      { label: "Guest Experience", value: "5,000+" },
      { label: "Professional Staff", value: "30+" },
      { label: "Couture Awards", value: "50+" }
    ],
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    category: "Frontend",
    featured: true,
    link: "https://salon-nine-ashen.vercel.app/",
    architecture: {
      layers: [
        { name: "Luxury Presentation", description: "Editorial landing experience with premium typography, immersive imagery, responsive layouts, and motion-led transitions built around the Aurea brand.", tech: ["React", "TypeScript", "Tailwind CSS"] },
        { name: "Service Discovery", description: "Filterable treatment catalog covering hair, makeup, skin care, nails, and massage with detailed treatments, pricing, duration, and booking actions.", tech: ["Responsive UI", "Interactive Filters", "Motion"] },
        { name: "Concierge Journey", description: "Connected booking, stylist, package, testimonial, journal, FAQ, and location sections that guide visitors from inspiration to reservation.", tech: ["Booking Flow", "Form UX", "Content Sections"] }
      ]
    },
    performanceImprovements: [
      "Organized a large treatment catalog into clear service categories for faster browsing and comparison.",
      "Used curated image assets and responsive presentation patterns to maintain a premium experience across screen sizes.",
      "Connected service discovery, package selection, stylist profiles, and concierge forms into one continuous booking journey."
    ],
    engineeringConstraints: [
      "Balancing a high-end editorial visual language with practical service discovery and booking actions.",
      "Presenting dense treatment, pricing, stylist, and location information without losing the sense of calm and exclusivity.",
      "Keeping the gallery, package, journal, FAQ, and reservation content coherent across responsive layouts."
    ],
    businessImpact: "Transforms a salon website into a complete digital concierge experience that builds trust, showcases artistry, and guides high-intent guests toward bespoke reservations.",
    technicalTradeOffs: [
      { decision: "Editorial Visual Storytelling", justification: "Prioritized immersive imagery and refined spacing to communicate the salon's premium positioning before asking visitors to book." },
      { decision: "Structured Service Categories", justification: "Grouped a broad treatment offering into recognizable categories so guests can explore quickly without sacrificing detail." }
    ]
  },
  {
    id: "proj-6",
    title: "Sahjanand Hardware & Tools",
    subtitle: "Full-Stack Industrial Machinery & Hardware Catalog with Real-Time B2B Quotation (RFQ) System & Complete Admin CMS",
    description: "A high-performance, full-stack B2B commerce and industrial catalog platform built for Sahjanand Hardware & Tools. It provides engineers and procurement teams with live multi-attribute tool discovery, comprehensive technical specification sheets, an interactive B2B RFQ quotation engine with instant WhatsApp integration, and unit/EMI industrial calculators. It also includes an authenticated Admin CMS with instant live push synchronization, leadership and milestone managers, and a full inquiry CRM.",
    tags: ["React 18", "TypeScript", "Tailwind CSS", "Express.js", "Node.js", "PHP 8", "Motion", "Lucide React", "LocalStorage", "JSON Persistence"],
    metrics: [
      { label: "Catalog Discovery", value: "Multi-Attribute" },
      { label: "B2B Workflow", value: "RFQ + WhatsApp" },
      { label: "Operations", value: "Admin CMS" }
    ],
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    category: "System",
    featured: true,
    link: "https://sahjanandhardware.com",
    github: "https://github.com/parsanameet8/sahjanand-hardware-tools",
    architecture: {
      layers: [
        { name: "Commerce Experience", description: "Responsive industrial catalog with multi-attribute discovery, technical specification sheets, and product-focused procurement flows.", tech: ["React 18", "TypeScript", "Tailwind CSS"] },
        { name: "Quotation & Operations", description: "Interactive RFQ engine connected to instant WhatsApp handoff, unit and EMI calculators, inquiry CRM, and authenticated CMS workflows.", tech: ["Express.js", "Node.js", "PHP 8"] },
        { name: "Persistence Layer", description: "Local-first content and operational data persistence with JSON-backed storage and live push synchronization for administration workflows.", tech: ["LocalStorage", "JSON Database", "Live Sync"] }
      ]
    },
    performanceImprovements: [
      "Designed live multi-attribute discovery so procurement teams can narrow large industrial catalogs quickly.",
      "Connected RFQ submissions directly to WhatsApp to reduce friction between product selection and supplier communication.",
      "Used compressed image handling and responsive Motion interactions to keep the catalog experience fluid across devices."
    ],
    engineeringConstraints: [
      "Presenting dense technical specifications without overwhelming engineers and procurement teams.",
      "Keeping public catalog content and authenticated CMS workflows synchronized across operational updates.",
      "Supporting practical industrial purchasing calculations alongside a complete inquiry management workflow."
    ],
    businessImpact: "Turned a traditional industrial hardware catalog into a connected B2B procurement system that helps customers discover tools, calculate requirements, request quotations, and continue the conversation instantly through WhatsApp.",
    technicalTradeOffs: [
      { decision: "Local-first JSON Persistence", justification: "Selected for a lightweight operational CMS and fast content updates while keeping the platform practical for the current business workflow." },
      { decision: "WhatsApp as RFQ Handoff", justification: "Used the channel already familiar to the business and its customers to shorten the path from a structured quotation request to human follow-up." }
    ]
  },
  {
    id: "proj-5",
    title: "Sterlife Pharma",
    subtitle: "High-Performance Pharmaceutical Digital Hub",
    description: "A world-class pharmaceutical web application engineered with a 'Clinical Luxe' design system. Integrates Gemini AI for drug interaction analysis and features a high-fidelity growth journey story-telling engine.",
    tags: ["React", "Gemini AI", "Tailwind CSS", "Systems Architecture"],
    metrics: [
      { label: "AI Accuracy", value: "95%" },
      { label: "UX Fidelity", value: "60 FPS" },
      { label: "A11y Score", value: "100" }
    ],
    image: "https://images.unsplash.com/photo-1563213126-a4273aed2016?auto=format&fit=crop&q=80&w=1200",
    category: "System",
    featured: true,
    link: "https://sterlife-sandip-parsana.vercel.app/",
    architecture: {
      layers: [
        { name: "Intelligence Layer", description: "AIConsultant & InteractionChecker powered by Gemini-3-Flash for contraindication analysis.", tech: ["Gemini AI", "NLP"] },
        { name: "Presentation Layer", description: "Glassmorphism-based UI featuring Bento Grid layouts and modular React components.", tech: ["React", "Tailwind CSS"] },
        { name: "Core Engine", description: "Intersection Observer driven growth timeline and state-based real-time product filtering.", tech: ["TypeScript", "Motion API"] }
      ]
    },
    performanceImprovements: [
      "Optimized rendering using useMemo for high-speed category processing and filtering.",
      "Implemented custom Shimmer effects for clinical-grade 'skeleton' loading states.",
      "Engineered a responsive engine adaptive from mobile touch targets to 4K monitors."
    ],
    engineeringConstraints: [
      "Synchronizing scientific credibility with high-end modern design patterns.",
      "Ensuring regulatory trust through WHO-GMP and ISO certification visualization."
    ],
    businessImpact: "Streamlined B2B clinical inquiries via custom WhatsApp integration, reducing communication latency for professionals.",
    technicalTradeOffs: [
      { decision: "Client-side Product Filtering", justification: "Prioritized sub-millisecond search performance for healthcare professionals over server-side overhead." }
    ]
  },
  {
    id: "proj-4",
    title: "GlowAura Cosmetics",
    subtitle: "Enterprise AI-Integrated Concept Store",
    description: "A 'Midnight Luxe' digital experience blending high-end fashion sensibilities with cutting-edge AI. Developed as a comprehensive technical study into multi-modal AI integration in modern E-commerce.",
    tags: ["React", "Gemini AI", "Tailwind CSS", "Framer Motion"],
    metrics: [
      { label: "AI Latency", value: "< 1.2s" },
      { label: "Code Score", value: "98%" },
      { label: "UX Fidelity", value: "60 FPS" }
    ],
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
    category: "System",
    featured: true,
    link: "https://glowaura-gamma.vercel.app/",
    architecture: {
      layers: [
        { name: "Presentation", description: "Physics-based interaction layer with custom Framer Motion orchestration.", tech: ["React", "Tailwind"] },
        { name: "Intelligence", description: "Multi-modal AI orchestrator for vision-based skin analysis and recommendations.", tech: ["Gemini 2.5 Flash", "Vision API"] },
        { name: "Content Ops", description: "Automated video asset generation pipeline for dynamic visual storytelling.", tech: ["Veo-3.1", "Cloud Functions"] }
      ]
    },
    performanceImprovements: [
      "Reduced initial load time by 45% using aggressive code-splitting.",
      "Optimized AI inference streaming for seamless real-time feedback.",
      "Implemented hardware-accelerated transitions for zero-jank mobile navigation."
    ],
    engineeringConstraints: [
      "Maintaining high-fidelity animations on mid-range hardware.",
      "Ensuring consistent AI response formatting for dynamic UI state updates."
    ],
    businessImpact: "Successfully demonstrated a scalable template for AI-driven retail, receiving distinction for technical innovation.",
    technicalTradeOffs: [
      { decision: "Server-side AI Orchestration", justification: "Ensures secure API key management and offloads heavy processing from the client device." }
    ]
  },
  {
    id: "proj-3",
    title: "Elite Engineering Portfolio",
    subtitle: "High-Impact Technical Identity System",
    description: "A cinematic, performance-optimized digital portfolio engineered to demonstrate systems design and advanced frontend architecture.",
    tags: ["React", "Framer Motion", "Tailwind CSS", "Systems Design"],
    metrics: [
      { label: "Lighthouse", value: "100" },
      { label: "Interactions", value: "Physics-Based" },
      { label: "Bundle Size", value: "Optimized" }
    ],
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800",
    category: "System",
    featured: true,
    link: "https://meet-parsana-portfolio-wzis.vercel.app/",
    architecture: {
      layers: [
        { name: "Core Engine", description: "Modern React architecture optimized for rapid hydration and smooth state transitions.", tech: ["React 19", "TypeScript"] },
        { name: "Visual Layer", description: "Custom physics-based particle engine and motion-controlled background shaders.", tech: ["Canvas API", "Framer Motion"] }
      ]
    },
    performanceImprovements: [
      "Achieved perfect 100/100 Lighthouse score across all categories.",
      "Reduced bundle size by 60% through custom ESM imports and tree-shaking.",
      "Engineered hardware-accelerated visuals for smooth 120Hz refresh rates."
    ],
    businessImpact: "Created a high-authority professional identity that serves as a living proof of engineering capability.",
    technicalTradeOffs: [
      { decision: "Canvas over DOM", justification: "Selected Canvas for background effects to handle complex particle math without impacting main-thread UI performance." }
    ]
  },
  {
    id: "proj-1",
    title: "WellnessWave",
    subtitle: "Advanced Health Tracking Architecture",
    description: "An all-in-one mobile application concept integrating Fitness, Nutrition, and Mental Health tracking modules with cross-platform efficiency.",
    tags: ["Flutter", "Dart", "Firebase", "State Management"],
    metrics: [
      { label: "Code Coverage", value: "85%+" },
      { label: "Cold Start", value: "< 0.8s" },
      { label: "Sync Latency", value: "Real-time" }
    ],
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=800",
    category: "System",
    featured: true,
    link: "https://meet-parsana.vercel.app/",
    architecture: {
      layers: [
        { name: "Application", description: "Cross-platform Flutter app with BLoC state management pattern.", tech: ["Flutter", "Dart"] },
        { name: "Data Persistence", description: "Local caching strategy with real-time Firebase synchronization.", tech: ["Firebase", "Hive"] },
        { name: "Logic Engine", description: "Modular fitness calculations and nutrition tracking algorithms.", tech: ["Dart Core"] }
      ]
    },
    performanceImprovements: [
      "Optimized database indexing to ensure sub-100ms data retrieval.",
      "Implemented multi-threaded data processing for complex health metrics.",
      "Reduced memory footprint by 30% through efficient asset management."
    ],
    businessImpact: "Developed as a technical blueprint for resilient cross-platform health applications.",
    technicalTradeOffs: [
      { decision: "BLoC Pattern", justification: "Implemented for superior testability and clear separation of business logic from UI components." }
    ]
  },
  {
    id: "proj-2",
    title: "Food Ordering System",
    subtitle: "Full-Stack Resource Management Study",
    description: "A comprehensive web platform for food ordering with integrated administrative controls and relational database management.",
    tags: ["PHP", "MySQL", "Bootstrap", "HTML/CSS"],
    metrics: [
      { label: "DB Normalization", value: "3NF" },
      { label: "Query Speed", value: "Fast" },
      { label: "Security", value: "Audited" },
    ],
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800",
    category: "Frontend",
    featured: true,
    link: "https://meet-parsana.vercel.app/",
    architecture: {
      layers: [
        { name: "Logic Tier", description: "Monolithic PHP backend handling session security and relational operations.", tech: ["PHP 8.x"] },
        { name: "Storage Tier", description: "Optimized relational database for handling concurrent order states.", tech: ["MySQL"] }
      ]
    },
    performanceImprovements: [
      "Refined SQL schemas to handle complex order joins efficiently.",
      "Implemented server-side security protocols to prevent injection and XSS.",
      "Reduced server response time by 30% through code optimization."
    ],
    businessImpact: "Demonstrated the ability to architect complex multi-role systems with secure data handling.",
    technicalTradeOffs: [
      { decision: "Monolithic Architecture", justification: "Chosen for the project scope to maximize development speed and simplify initial deployment." }
    ]
  }
];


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
    link: "https://meet-parsana.vercel.app/",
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
    link: "https://meet-parsana.vercel.app/",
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
    link: "https://meet-parsana.vercel.app/",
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

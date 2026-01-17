
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  image: string;
  link?: string;
  github?: string;
  category: 'System' | 'Frontend' | 'Data';
  featured?: boolean;
  // Enhanced technical fields
  architecture?: {
    layers: { name: string; description: string; tech: string[] }[];
  };
  performanceImprovements?: string[];
  engineeringConstraints?: string[];
  businessImpact?: string;
  technicalTradeOffs?: { decision: string; justification: string }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  tech: string[];
}

export interface Skill {
  category: string;
  items: { name: string; level: number }[];
}

export interface NavItem {
  label: string;
  path: string;
}

export type Theme = 'dark' | 'light';

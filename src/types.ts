export interface Project {
  id: string;
  title: string;
  description: string;
  tools: string[];
  expectedOutcomes: string[];
  status: 'In Progress' | 'Upcoming' | 'Completed';
  category: string;
  mockDataSummary?: string;
  metrics?: { label: string; value: string | number }[];
}

export interface Skill {
  name: string;
  level: number; // Percentage 0-100
  category: 'Database' | 'Data Analytics' | 'Programming' | 'AI Tools' | 'Soft Skills';
  description?: string;
}

export interface Coursework {
  title: string;
  iconName: string;
}

export interface JourneyStep {
  phase: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
  sampleAction: string;
}

export interface Certification {
  name: string;
  provider: string;
  status: 'Upcoming' | 'In Progress';
  iconName: string;
}

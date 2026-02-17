
export interface Project {
  id: string;
  name: string;
  description: string;
  role: string;
  workDone: string[];
  tools: string[];
  outcome: string;
  image: string;
}

export interface Skill {
  name: string;
  level: 'Basic' | 'Intermediate' | 'Advanced';
  percentage: number;
}

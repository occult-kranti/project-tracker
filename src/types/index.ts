export interface RoadmapItem {
  phase: string;
  status: 'complete' | 'in_progress' | 'pending' | 'delayed';
  date: string;
  description?: string;
}

export interface LogicalFlaw {
  check: string;
  status: 'pass' | 'fail' | 'warning' | 'not_applicable';
}

export interface GitHubData {
  stars: number;
  forks: number;
  openIssues: number;
  lastCommit: string;
  lastCommitMessage: string;
  totalCommits: number;
  languages: Record<string, number>;
  readme: boolean;
  hasTests: boolean;
  hasCI: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  status: 'active' | 'paused' | 'planning' | 'archived' | 'complete';
  progress: number;
  techStack: string[];
  githubRepo: string;
  deployedUrl?: string;
  roadmap: RoadmapItem[];
  logicalFlaws: LogicalFlaw[];
  nextSteps?: string[];
  createdAt: string;
  updatedAt: string;
  category?: string;
  priority?: 'high' | 'medium' | 'low';
  githubData?: GitHubData;
}

export interface ProjectConfig {
  projects: Project[];
}

export type ViewMode = 'grid' | 'list' | 'board';
export type SortField = 'name' | 'status' | 'progress' | 'updatedAt' | 'priority';
export type FilterStatus = 'all' | 'active' | 'paused' | 'planning' | 'archived' | 'complete';

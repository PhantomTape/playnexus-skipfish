export interface SkipfishResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  issues: SkipfishIssue[];
  pages: ScannedPage[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface SkipfishIssue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  description: string;
  url: string;
  details?: string;
  timestamp: Date;
}

export interface ScannedPage {
  url: string;
  statusCode: number;
  issues: number;
  timestamp: Date;
}

export interface SkipfishOptions {
  target: string;
  output?: string;
  dictionary?: string;
  auth?: {
    username: string;
    password: string;
  };
  depth?: number;
  maxRequestCount?: number;
  verbose?: boolean;
}


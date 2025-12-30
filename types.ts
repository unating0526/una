
export interface StatItem {
  label: string;
  value: string;
  subLabel?: string;
  color?: string;
}

export interface MaterialityTopic {
  name: string;
  impact: number;
  stakeholder: number;
  category: 'Environment' | 'Social' | 'Governance';
}

export interface CompetitorData {
  subject: string;
  CAL: number;
  Eva: number;
  Starlux: number;
  fullMark: number;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

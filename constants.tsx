
import { MaterialityTopic, CompetitorData } from './types';

export const COLORS = {
  purple: '#5b4c7c',
  red: '#e06377',
  blue: '#002d72',
  gold: '#c6a87c',
  dark: '#0a0b10',
};

export const FLEET_STATS = [
  { label: '平均機齡', value: '9.6', subLabel: 'Years', color: '#fff' },
  { label: '客貨機總數', value: '89', subLabel: 'Aircraft', color: COLORS.blue },
  { label: 'IOSA 認證', value: '12th', subLabel: 'Consecutive', color: COLORS.red },
];

export const MATERIALITY_DATA: MaterialityTopic[] = [
  { name: '飛航安全', impact: 95, stakeholder: 98, category: 'Social' },
  { name: '資訊安全', impact: 88, stakeholder: 92, category: 'Governance' },
  { name: '氣候變遷 (TCFD)', impact: 92, stakeholder: 85, category: 'Environment' },
  { name: '能源管理', impact: 80, stakeholder: 75, category: 'Environment' },
  { name: '勞資關係', impact: 75, stakeholder: 80, category: 'Social' },
  { name: '供應鏈管理', impact: 60, stakeholder: 55, category: 'Governance' },
];

export const COMPETITOR_DATA: CompetitorData[] = [
  { subject: 'ESG 永續', CAL: 95, Eva: 85, Starlux: 70, fullMark: 100 },
  { subject: '飛安表現', CAL: 98, Eva: 95, Starlux: 85, fullMark: 100 },
  { subject: '獲利能力', CAL: 80, Eva: 92, Starlux: 60, fullMark: 100 },
  { subject: '品牌聲量', CAL: 85, Eva: 80, Starlux: 95, fullMark: 100 },
  { subject: '機隊現代化', CAL: 90, Eva: 88, Starlux: 98, fullMark: 100 },
];

export interface Profile {
  id: string;
  github_username: string | null;
  start_date: string;
  created_at: string;
}

export interface DailyLog {
  id: string;
  user_id: string;
  log_date: string;
  hours_studied: number;
  thing1: string | null;
  thing2: string | null;
  thing3: string | null;
  created_at: string;
  updated_at: string;
}

export interface WeekChecklist {
  id: string;
  user_id: string;
  week_number: number;
  item_key: string;
  checked: boolean;
  updated_at: string;
}

export interface ChecklistItemData {
  key: string;
  label: string;
}

export interface ResourceLink {
  name: string;
  url: string;
  tag: 'docs' | 'video' | 'practice' | 'tool' | 'article' | 'service';
}

export interface RoadmapWeek {
  week: number;
  title: string;
  targetHours: number;
  difficulty: string;
  description: string;
  topics: string[];
  checklist: ChecklistItemData[];
  resources: ResourceLink[];
}

export type PaceStatus = 'excellent' | 'good' | 'catchup' | 'behind';

export interface PaceInfo {
  status: PaceStatus;
  icon: string;
  label: string;
  color: string;
  remainingHours: number;
}

export interface NavLink {
  href: string;
  icon: JSX.Element;
  label: string;
  active?: boolean;
}

export interface SystemLink extends NavLink {
  // Inherits from NavLink, no extra properties needed for now
}

export interface KpiCardData {
  value: string;
  unit: string;
  title: string;
  description: string;
  icon: JSX.Element;
  color: string;
}

export interface OrgNode {
  name: string;
  children?: OrgNode[];
}

export interface MeetingData {
    name:string;
    frequency: string;
    required: number;
    actual: number;
    rate: number;
}

export type MeetingStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface Topic {
  id: string;
  title: string;
  description: string;
  assignedPerson: string;
  attachmentName?: string;
}

export interface Meeting {
  id: string;
  name: string;
  type: '党员大会' | '支委会' | '党课' | '主题党日' | '组织生活会';
  date: string;
  status: MeetingStatus;
  attendees: string;
  createdBy: string;
  topics?: Topic[];
}

export type RuleFrequency = 'monthly' | 'quarterly' | 'semi-annually' | 'annually' | 'on-demand';

export interface ReminderRuleConfig {
    enabled: boolean;
    daysBefore: number;
    recipients: string[];
}

export interface ReminderRule {
  id: string;
  name: string;
  category: '“三会一课”' | '主题党日' | '组织生活会' | '民主评议党员' | '谈心谈话';
  frequency: RuleFrequency;
  description: string;
  config?: ReminderRuleConfig;
}

export interface ReminderTargetRole {
    id: string;
    name: string;
}

export interface KnowledgeFile {
  id: string;
  name: string;
  category: '会议纪要' | '制度文件' | '学习材料';
  uploadDate: string;
  size: string;
  content: string; // A short snippet for context, in a real app this would be generated or stored.
}

export interface SourceReference {
  fileId: string;
  fileName: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  sources?: SourceReference[];
}
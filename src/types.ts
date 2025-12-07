export interface ActivityItem {
  icon: string;
  text: string;
  time: string;
}

export interface VisibleActivity {
  id: number;
  index: number;
  isLeaving: boolean;
}

export interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  delay: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

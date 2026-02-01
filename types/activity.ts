export type ActivityType = 'message' | 'call' | 'status';

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  subtitle: string;
  timestamp: number;
}

export type EventType = 'point' | 'period';

export interface LifeEvent {
  id: string;
  type: EventType;
  title: string;
  color: string;
  startDate: string;
  endDate?: string;
  icon?: string;
  description?: string;
}

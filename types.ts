export interface TimeEntry {
  id: string;
  startTime: number; // Timestamp
  endTime?: number; // Timestamp, undefined if currently running
  description: string;
  category: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  HISTORY = 'HISTORY',
  ANALYTICS = 'ANALYTICS',
}

export interface AIParsedEntry {
  description: string;
  category: string;
  durationMinutes: number;
  confidence: number;
}
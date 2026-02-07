
export type Page = 'dashboard' | 'training' | 'analytics' | 'library' | 'profile' | 'ai-coach' | 'onboarding' | 'test-session';

export interface Athlete {
  name: string;
  age: number;
  weight: number;
  height: number;
  sport: string;
  level: 'Principiante' | 'Intermedio' | 'Élite' | 'Profesional';
  goals: string[];
  metrics: {
    vo2max: number;
    fatigue: number; // 0-100
    recovery: number; // 0-100
    trainingLoad: number;
  };
}

export interface AIPlanResponse {
  id?: string;
  date?: string;
  planTitle: string;
  description: string;
  weeks: {
    weekNumber: number;
    focus: string;
    sessions: {
      day: string;
      title: string;
      exercises: string[];
    }[];
  }[];
}

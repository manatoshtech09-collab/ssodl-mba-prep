
export interface ExamDate {
  label: string;
  date: string;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  topics: string[];
  examDates?: ExamDate[];
}

export interface Semester {
  id: number;
  label: string;
  description: string;
  subjects: Subject[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  citations?: any[];
  videoUrl?: string;
}

export interface SavedSession {
  id: string;
  date: number;
  subjectId: string;
  preview: string;
  messages: ChatMessage[];
}

export interface ClassroomState {
  semesterId: number;
  subjectId: string;
}

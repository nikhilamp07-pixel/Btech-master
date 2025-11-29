export enum AppState {
  SETUP = 'SETUP',
  LOADING = 'LOADING',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}

export interface QuizConfig {
  branch: string;
  semester: number;
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  language: 'English' | 'Hindi';
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  userAnswers: Record<number, number>; // questionId -> selectedOptionIndex
}

export enum Branch {
  CSE = 'Computer Science & Engineering',
  ECE = 'Electronics & Communication',
  ME = 'Mechanical Engineering',
  CE = 'Civil Engineering',
  EE = 'Electrical Engineering',
  IT = 'Information Technology',
  AI_DS = 'AI & Data Science',
  OTHER = 'Other'
}
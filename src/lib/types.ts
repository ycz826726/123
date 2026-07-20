export type QuestionType = 'choice' | 'fill';

export type Difficulty = 'basic' | 'advanced' | 'competition';

export type Chapter =
  | 'limits'
  | 'differential'
  | 'integral'
  | 'multivariable'
  | 'series'
  | 'ode'
  | 'linalg';

export interface ChoiceOption {
  label: string;
  content: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  chapter: Chapter;
  difficulty: Difficulty;
  content: string;
  options?: ChoiceOption[];
  answer: string;
  explanation?: string;
  points: number;
}

export interface ExamSession {
  id: string;
  title: string;
  mode?: 'contest' | 'practice';
  duration: number;
  questions: Question[];
  startTime?: string;
  description: string;
  year?: number;
  category?: 'non-math' | 'math' | 'vocational';
  round?: 'preliminary' | 'final';
  questionCount?: number;
  totalPoints?: number;
}

export interface UserAnswer {
  questionId: string;
  answer: string;
  timeSpent: number;
}

export interface ExamResult {
  sessionId: string;
  answers: UserAnswer[];
  score: number;
  totalScore: number;
  correctCount: number;
  totalCount: number;
  timeUsed: number;
  details: QuestionResult[];
  submittedAt: string;
}

export interface QuestionResult {
  question: Question;
  userAnswer: string;
  isCorrect: boolean;
  timeSpent: number;
}

export interface WrongQuestion {
  question: Question;
  userAnswer: string;
  correctAnswer: string;
  wrongAt: string;
  sessionId: string;
  note?: string;
  summary?: string;
  aiAnalysis?: string;
  summaryImage?: string;
}

export const CHAPTER_NAMES: Record<Chapter, string> = {
  limits: '极限与连续',
  differential: '一元函数微分学',
  integral: '一元函数积分学',
  multivariable: '多元函数微积分',
  series: '级数',
  ode: '微分方程',
  linalg: '线性代数',
};

export const DIFFICULTY_NAMES: Record<Difficulty, string> = {
  basic: '基础',
  advanced: '提高',
  competition: '竞赛',
};

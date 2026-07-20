import type { ExamResult, WrongQuestion } from './types';

const RESULTS_KEY = 'cmc_exam_results';
const WRONG_KEY = 'cmc_wrong_questions';
const USERS_KEY = 'cmc_users';
const CURRENT_USER_KEY = 'cmc_current_user';

// User authentication functions
export interface User {
  username: string;
  password: string;
  createdAt: number;
}

export function registerUser(username: string, password: string): { success: boolean; message: string } {
  if (typeof window === 'undefined') return { success: false, message: 'Server error' };
  
  // Validate password is 6 digits
  if (!/^\d{6}$/.test(password)) {
    return { success: false, message: '密码必须是6位数字' };
  }
  
  // Validate username
  if (!username || username.trim().length === 0) {
    return { success: false, message: '用户名不能为空' };
  }
  
  const users = getUsers();
  
  // Check if username already exists
  if (users.some(u => u.username === username)) {
    return { success: false, message: '用户名已存在' };
  }
  
  // Add new user
  const newUser: User = {
    username: username.trim(),
    password,
    createdAt: Date.now(),
  };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  return { success: true, message: '注册成功' };
}

export function loginUser(username: string, password: string): { success: boolean; message: string } {
  if (typeof window === 'undefined') return { success: false, message: 'Server error' };
  
  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return { success: false, message: '用户名或密码错误' };
  }
  
  // Save current user
  localStorage.setItem(CURRENT_USER_KEY, username);
  
  return { success: true, message: '登录成功' };
}

export function logoutUser(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getCurrentUser(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(CURRENT_USER_KEY);
}

export function isLoggedIn(): boolean {
  return getCurrentUser() !== null;
}

function getUsers(): User[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as User[];
  } catch {
    return [];
  }
}

export function saveResult(result: ExamResult): void {
  const results = getResults();
  results.push(result);
  localStorage.setItem(RESULTS_KEY, JSON.stringify(results));
}

export function getResults(): ExamResult[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(RESULTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as ExamResult[];
  } catch {
    return [];
  }
}

export function saveWrongQuestions(wrong: WrongQuestion[]): void {
  const existing = getWrongQuestions();
  const merged = [...existing, ...wrong];
  localStorage.setItem(WRONG_KEY, JSON.stringify(merged));
}

export function getWrongQuestions(): WrongQuestion[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(WRONG_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as WrongQuestion[];
  } catch {
    return [];
  }
}

export function removeWrongQuestion(questionId: string): void {
  const wrong = getWrongQuestions();
  const filtered = wrong.filter((w) => w.question.id !== questionId);
  localStorage.setItem(WRONG_KEY, JSON.stringify(filtered));
}

export function clearWrongQuestions(): void {
  localStorage.setItem(WRONG_KEY, JSON.stringify([]));
}

export function updateWrongQuestionSummary(
  questionId: string,
  wrongAt: string,
  updates: { summary?: string; aiAnalysis?: string; summaryImage?: string }
): void {
  const wrong = getWrongQuestions();
  const updated = wrong.map((w) => {
    if (w.question.id === questionId && w.wrongAt === wrongAt) {
      return { ...w, ...updates };
    }
    return w;
  });
  localStorage.setItem(WRONG_KEY, JSON.stringify(updated));
}

// Mock leaderboard data
export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  totalScore: number;
  timeUsed: number;
}

export function getMockLeaderboard(
  userScore: number,
  totalTime: number,
  sessionId: string
): LeaderboardEntry[] {
  const seed = sessionId.length + userScore;
  const mockNames = [
    '张同学',
    '李同学',
    '王同学',
    '赵同学',
    '刘同学',
    '陈同学',
    '杨同学',
    '黄同学',
    '周同学',
    '吴同学',
    '林同学',
    '郑同学',
    '孙同学',
    '马同学',
    '朱同学',
  ];

  const totalScore = 100;
  const entries: LeaderboardEntry[] = mockNames.map((name, i) => {
    const pseudoScore = Math.max(
      20,
      Math.min(98, 50 + ((seed * (i + 1) * 7) % 50) - 5)
    );
    const pseudoTime = 600 + ((seed * (i + 1) * 13) % 2400);
    return {
      rank: 0,
      name,
      score: Math.round(pseudoScore),
      totalScore,
      timeUsed: pseudoTime,
    };
  });

  entries.push({
    rank: 0,
    name: '我',
    score: userScore,
    totalScore,
    timeUsed: totalTime,
  });

  entries.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.timeUsed - b.timeUsed;
  });

  entries.forEach((e, i) => {
    e.rank = i + 1;
  });

  return entries;
}

'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getSessionById } from '@/lib/data';
import { saveResult, saveWrongQuestions } from '@/lib/store';
import type { Question, UserAnswer, ExamResult, QuestionResult, WrongQuestion } from '@/lib/types';
import { CHAPTER_NAMES, DIFFICULTY_NAMES } from '@/lib/types';
import MathRenderer from '@/components/math-renderer';
import Timer from '@/components/timer';

type ViewMode = 'single' | 'paper';

export default function ExamPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.id as string;

  const session = useMemo(() => getSessionById(sessionId), [sessionId]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [viewMode, setViewMode] = useState<ViewMode>('single');
  const [isRunning, setIsRunning] = useState(true);
  const startTimeRef = useRef(0);
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const questionStartRef = useRef(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmitRef = useRef<() => void>(() => {});

  useEffect(() => {
    startTimeRef.current = Date.now();
    questionStartRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!session) return;
    const q = session.questions[currentIdx];
    if (q) {
      questionStartRef.current = Date.now();
    }
  }, [currentIdx, session]);

  const recordTime = useCallback(() => {
    if (!session) return;
    const q = session.questions[currentIdx];
    if (q) {
      const elapsed = Math.floor((Date.now() - questionStartRef.current) / 1000);
      setQuestionTimes((prev) => ({
        ...prev,
        [q.id]: (prev[q.id] || 0) + elapsed,
      }));
    }
  }, [currentIdx, session]);

  const handleTimeUp = useCallback(() => {
    if (isSubmitted) return;
    handleSubmitRef.current();
  }, [isSubmitted]);

  const setAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = useCallback(() => {
    if (isSubmitted) return;
    recordTime();
    setIsRunning(false);
    setIsSubmitted(true);

    if (!session) return;

    const totalTime = Math.floor((Date.now() - startTimeRef.current) / 1000);
    const userAnswers: UserAnswer[] = session.questions.map((q) => ({
      questionId: q.id,
      answer: answers[q.id] || '',
      timeSpent: questionTimes[q.id] || 0,
    }));

    const details: QuestionResult[] = session.questions.map((q) => {
      const userAnswer = answers[q.id] || '';
      const isCorrect = checkAnswer(q, userAnswer);
      return {
        question: q,
        userAnswer,
        isCorrect,
        timeSpent: questionTimes[q.id] || 0,
      };
    });

    const score = details.reduce(
      (sum, d) => sum + (d.isCorrect ? d.question.points : 0),
      0
    );
    const totalScore = session.questions.reduce((s, q) => s + q.points, 0);
    const correctCount = details.filter((d) => d.isCorrect).length;

    const result: ExamResult = {
      sessionId,
      answers: userAnswers,
      score,
      totalScore,
      correctCount,
      totalCount: session.questions.length,
      timeUsed: totalTime,
      details,
      submittedAt: new Date().toISOString(),
    };

    saveResult(result);

    const wrongQuestions: WrongQuestion[] = details
      .filter((d) => !d.isCorrect)
      .map((d) => ({
        question: d.question,
        userAnswer: d.userAnswer,
        correctAnswer: d.question.answer,
        wrongAt: new Date().toISOString(),
        sessionId,
      }));
    if (wrongQuestions.length > 0) {
      saveWrongQuestions(wrongQuestions);
    }

    router.push(`/result/${sessionId}`);
  }, [isSubmitted, recordTime, session, sessionId, answers, questionTimes, router]);

  useEffect(() => {
    handleSubmitRef.current = handleSubmit;
  }, [handleSubmit]);

  const navigateTo = (idx: number) => {
    recordTime();
    setCurrentIdx(idx);
  };

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F0F5FA]">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-[#1D1D1F]">未找到该竞赛</h1>
          <button
            onClick={() => router.push('/')}
            className="mt-4 rounded-full bg-[#2563EB] px-6 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = session.questions[currentIdx];
  const answeredCount = session.questions.filter(
    (q) => answers[q.id] && answers[q.id].trim() !== ''
  ).length;

  return (
    <div className="flex min-h-screen flex-col bg-[#F0F5FA]">
      {/* Top bar */}
      <div className="sticky top-0 z-10 border-b border-black/[0.04] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <div>
            <h1 className="text-sm font-semibold text-[#1D1D1F]">
              {session.title}
            </h1>
            <p className="text-xs text-[#86868B]">
              已答 {answeredCount}/{session.questions.length} 题
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex overflow-hidden rounded-full border border-black/[0.06] text-sm">
              <button
                onClick={() => setViewMode('single')}
                className={`px-3.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'single'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#6E6E73] hover:bg-[#F0F5FA]'
                }`}
              >
                单题模式
              </button>
              <button
                onClick={() => setViewMode('paper')}
                className={`px-3.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'paper'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#6E6E73] hover:bg-[#F0F5FA]'
                }`}
              >
                试卷模式
              </button>
            </div>
            <Timer
              duration={session.duration}
              onTimeUp={handleTimeUp}
              isRunning={isRunning}
            />
            <button
              onClick={() => setShowConfirm(true)}
              className="rounded-full bg-[#2563EB] px-5 py-1.5 text-xs font-medium text-white transition-all hover:bg-[#1D4ED8]"
            >
              交卷
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="mx-auto flex w-full max-w-5xl flex-1 gap-6 px-6 py-8">
        <div className="flex-1">
          {viewMode === 'single' ? (
            <SingleQuestionView
              question={currentQuestion}
              index={currentIdx}
              total={session.questions.length}
              answer={answers[currentQuestion.id] || ''}
              onAnswer={(val) => setAnswer(currentQuestion.id, val)}
            />
          ) : (
            <PaperView
              questions={session.questions}
              answers={answers}
              onAnswer={setAnswer}
            />
          )}
        </div>

        {/* Question navigation sidebar */}
        <div className="hidden w-48 shrink-0 lg:block">
          <div className="sticky top-20 rounded-2xl border border-black/[0.04] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#86868B]">
              题目导航
            </h3>
            <div className="grid grid-cols-5 gap-1.5">
              {session.questions.map((q, i) => {
                const isAnswered =
                  answers[q.id] && answers[q.id].trim() !== '';
                const isCurrent = i === currentIdx;
                return (
                  <button
                    key={q.id}
                    onClick={() => navigateTo(i)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-all ${
                      isCurrent
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : isAnswered
                          ? 'bg-[#34C759]/10 text-[#34C759] hover:bg-[#34C759]/20'
                          : 'bg-[#F0F5FA] text-[#6E6E73] hover:bg-black/[0.06]'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 space-y-1.5 text-xs text-[#86868B]">
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded bg-[#34C759]/10" />
                已答
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded bg-[#F0F5FA]" />
                未答
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Single mode navigation buttons */}
      {viewMode === 'single' && (
        <div className="sticky bottom-0 border-t border-black/[0.04] bg-white/80 px-6 py-3 backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center justify-between">
            <button
              onClick={() => navigateTo(Math.max(0, currentIdx - 1))}
              disabled={currentIdx === 0}
              className="rounded-full border border-black/[0.06] px-5 py-2 text-xs font-medium text-[#1D1D1F] transition-all hover:bg-black/[0.02] disabled:opacity-30"
            >
              上一题
            </button>
            <span className="text-xs text-[#86868B]">
              {currentIdx + 1} / {session.questions.length}
            </span>
            {currentIdx < session.questions.length - 1 ? (
              <button
                onClick={() =>
                  navigateTo(Math.min(session.questions.length - 1, currentIdx + 1))
                }
                className="rounded-full bg-[#2563EB] px-5 py-2 text-xs font-medium text-white transition-all hover:bg-[#1D4ED8]"
              >
                下一题
              </button>
            ) : (
              <button
                onClick={() => setShowConfirm(true)}
                className="rounded-full bg-[#34C759] px-5 py-2 text-xs font-medium text-white transition-all hover:bg-[#2DB84E]"
              >
                交卷
              </button>
            )}
          </div>
        </div>
      )}

      {/* Confirm dialog */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
            <h3 className="text-lg font-semibold text-[#1D1D1F]">确认交卷</h3>
            <p className="mt-2 text-sm text-[#6E6E73]">
              已答 {answeredCount}/{session.questions.length} 题。
              {answeredCount < session.questions.length && (
                <span className="text-[#FF9500]">
                  {' '}
                  还有 {session.questions.length - answeredCount} 题未作答。
                </span>
              )}
            </p>
            <p className="mt-1 text-sm text-[#86868B]">
              交卷后将无法修改答案，确认提交吗？
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="rounded-full border border-black/[0.06] px-5 py-2 text-xs font-medium text-[#1D1D1F] transition-all hover:bg-black/[0.02]"
              >
                继续答题
              </button>
              <button
                onClick={handleSubmit}
                className="rounded-full bg-[#2563EB] px-5 py-2 text-xs font-medium text-white transition-all hover:bg-[#1D4ED8]"
              >
                确认交卷
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===== Sub-components =====

function SingleQuestionView({
  question,
  index,
  total,
  answer,
  onAnswer,
}: {
  question: Question;
  index: number;
  total: number;
  answer: string;
  onAnswer: (val: string) => void;
}) {
  return (
    <div className="question-card rounded-2xl border border-black/[0.04] bg-white p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-medium text-[#2563EB]">
          第 {index + 1} 题 / 共 {total} 题
        </span>
        <span className="rounded-full bg-black/[0.04] px-3 py-1 text-xs text-[#6E6E73]">
          {question.type === 'choice' ? '选择题' : '填空题'}
        </span>
        <span className="rounded-full bg-black/[0.04] px-3 py-1 text-xs text-[#6E6E73]">
          {CHAPTER_NAMES[question.chapter]}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            question.difficulty === 'basic'
              ? 'bg-[#34C759]/10 text-[#34C759]'
              : question.difficulty === 'advanced'
                ? 'bg-[#FF9500]/10 text-[#FF9500]'
                : 'bg-[#FF3B30]/10 text-[#FF3B30]'
          }`}
        >
          {DIFFICULTY_NAMES[question.difficulty]}
        </span>
        <span className="ml-auto text-xs text-[#86868B]">
          {question.points} 分
        </span>
      </div>

      <div className="question-content mb-8 text-[#1D1D1F]">
        <MathRenderer content={question.content} />
      </div>

      {question.type === 'choice' && question.options ? (
        <div className="space-y-3">
          {question.options.map((opt) => (
            <label
              key={opt.label}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                answer === opt.label
                  ? 'border-[#2563EB]/30 bg-[#2563EB]/[0.03] shadow-sm'
                  : 'border-black/[0.04] hover:border-black/[0.08] hover:bg-[#F8FAFD]'
              }`}
            >
              <input
                type="radio"
                name={`q-${question.id}`}
                value={opt.label}
                checked={answer === opt.label}
                onChange={() => onAnswer(opt.label)}
                className="mt-1 accent-[#2563EB]"
              />
              <span className="font-medium text-[#6E6E73]">{opt.label}.</span>
              <MathRenderer content={opt.content} className="option-content flex-1 text-[#1D1D1F]" />
            </label>
          ))}
        </div>
      ) : (
        <div>
          <label className="mb-2 block text-sm font-medium text-[#6E6E73]">
            请输入答案
          </label>
          <input
            type="text"
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder="输入你的答案（支持文本格式，如 2x+1）"
            className="w-full rounded-xl border border-black/[0.06] bg-[#F8FAFD] px-4 py-3 text-sm text-[#1D1D1F] transition-all placeholder:text-[#86868B] focus:border-[#2563EB]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
          />
          <p className="mt-2 text-xs text-[#86868B]">
            提示：填空题请输入关键结果，如 &quot;2&quot;、&quot;C1*e^(2x) + C2*e^(3x)&quot;
          </p>
        </div>
      )}
    </div>
  );
}

function PaperView({
  questions,
  answers,
  onAnswer,
}: {
  questions: Question[];
  answers: Record<string, string>;
  onAnswer: (questionId: string, val: string) => void;
}) {
  return (
    <div className="space-y-6">
      {questions.map((q, i) => (
        <div
          key={q.id}
          className="question-card rounded-2xl border border-black/[0.04] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB]/10 text-xs font-semibold text-[#2563EB]">
              {i + 1}
            </span>
            <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
              {q.type === 'choice' ? '选择' : '填空'}
            </span>
            <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
              {CHAPTER_NAMES[q.chapter]}
            </span>
            <span className="ml-auto text-xs text-[#86868B]">{q.points} 分</span>
          </div>

          <div className="question-content mb-5 text-[#1D1D1F]">
            <MathRenderer content={q.content} />
          </div>

          {q.type === 'choice' && q.options ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {q.options.map((opt) => (
                <label
                  key={opt.label}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm transition-all ${
                    answers[q.id] === opt.label
                      ? 'border-[#2563EB]/30 bg-[#2563EB]/[0.03]'
                      : 'border-black/[0.04] hover:border-black/[0.08] hover:bg-[#F8FAFD]'
                  }`}
                >
                  <input
                    type="radio"
                    name={`paper-q-${q.id}`}
                    value={opt.label}
                    checked={answers[q.id] === opt.label}
                    onChange={() => onAnswer(q.id, opt.label)}
                    className="accent-[#2563EB]"
                  />
                  <span className="font-medium text-[#6E6E73]">{opt.label}.</span>
                  <MathRenderer content={opt.content} className="option-content" />
                </label>
              ))}
            </div>
          ) : (
            <input
              type="text"
              value={answers[q.id] || ''}
              onChange={(e) => onAnswer(q.id, e.target.value)}
              placeholder="输入答案"
              className="w-full rounded-xl border border-black/[0.06] bg-[#F8FAFD] px-4 py-2.5 text-sm text-[#1D1D1F] transition-all placeholder:text-[#86868B] focus:border-[#2563EB]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ===== Grading logic =====

function checkAnswer(question: Question, userAnswer: string): boolean {
  if (!userAnswer || userAnswer.trim() === '') return false;

  const ua = userAnswer.trim().toLowerCase();
  const ca = question.answer.trim().toLowerCase();

  if (question.type === 'choice') {
    return ua === ca;
  }

  // For fill-in questions, do flexible matching
  const normalize = (s: string) =>
    s.replace(/\s+/g, '').replace(/\*/g, '').replace(/\^/g, '^');

  if (normalize(ua) === normalize(ca)) return true;

  // Try numeric comparison
  const uaNum = parseFloat(ua);
  const caNum = parseFloat(ca);
  if (!isNaN(uaNum) && !isNaN(caNum) && Math.abs(uaNum - caNum) < 0.01) {
    return true;
  }

  return false;
}

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getSessionById, questions } from '@/lib/data';
import { getResults } from '@/lib/store';
import { CHAPTER_NAMES } from '@/lib/types';
import type { ExamResult, Chapter } from '@/lib/types';
import Navigation from '@/components/navigation';
import MathRenderer from '@/components/math-renderer';

export default function ChapterReviewPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.sessionId as string;

  const session = useMemo(() => getSessionById(sessionId), [sessionId]);

  const result: ExamResult | undefined = useMemo(() => {
    const results = getResults();
    return results.filter((r) => r.sessionId === sessionId).pop();
  }, [sessionId]);

  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  // Get all questions from this session's chapters
  const sessionQuestions = useMemo(() => {
    if (!result) return [];
    return result.details.map((d) => d.question);
  }, [result]);

  // Generate review text using AI
  const generateReview = useCallback(async () => {
    if (sessionQuestions.length === 0) return;

    setLoading(true);
    try {
      // Prepare question data for AI
      const questionData = sessionQuestions.map((q: any, i: number) => ({
        index: i + 1,
        content: q.content,
        answer: q.answer,
        explanation: q.explanation,
        chapter: CHAPTER_NAMES[q.chapter as Chapter] || q.chapter,
        type: q.type === 'choice' ? '选择题' : '填空题',
        difficulty: q.difficulty === 'basic' ? '基础' : q.difficulty === 'advanced' ? '提高' : '竞赛',
      }));

      const response = await fetch('/api/generate-chapter-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions: questionData }),
      });

      if (!response.ok) {
        throw new Error('生成失败');
      }

      const data = await response.json();
      setReviewText(data.review || '');
    } catch (error) {
      console.error('生成复盘失败:', error);
      setReviewText('生成失败，请重试');
    } finally {
      setLoading(false);
    }
  }, [sessionQuestions]);

  useEffect(() => {
    if (sessionQuestions.length > 0) {
      generateReview();
    }
  }, [sessionQuestions.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!session || !result) {
    return (
      <>
        <Navigation />
        <div className="flex min-h-[60vh] items-center justify-center bg-[#F0F5FA]">
          <div className="text-center">
            <h1 className="text-xl font-semibold text-[#1D1D1F]">
              未找到成绩记录
            </h1>
            <button
              onClick={() => router.push('/')}
              className="mt-4 rounded-full bg-[#2563EB] px-6 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
            >
              返回首页
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main className="mx-auto max-w-4xl px-6 py-10">
        {/* Header */}
        <div className="mb-8 rounded-3xl border border-black/[0.04] bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#1D1D1F]">
                📚 知识复盘文档
              </h1>
              <p className="mt-2 text-sm text-[#86868B]">
                {session.title} · 共 {sessionQuestions.length} 题
              </p>
            </div>
            <button
              onClick={() => router.back()}
              className="rounded-full border border-black/[0.06] px-4 py-2 text-sm text-[#6E6E73] hover:bg-black/[0.02]"
            >
              返回
            </button>
          </div>
        </div>

        {/* Review Document */}
        <div className="rounded-3xl border border-black/[0.04] bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#1D1D1F]">
              AI 知识复盘
            </h2>
            {reviewText && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="rounded-full bg-[#2563EB]/[0.08] px-4 py-1.5 text-sm font-medium text-[#2563EB] hover:bg-[#2563EB]/[0.12]"
              >
                {expanded ? '收起' : '展开全文'}
              </button>
            )}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2563EB] border-t-transparent"></div>
              <p className="mt-4 text-sm text-[#86868B]">
                正在生成知识复盘文档...
              </p>
            </div>
          ) : (
            <div
              className={`prose prose-sm max-w-none ${
                !expanded ? 'max-h-96 overflow-hidden' : ''
              }`}
            >
              <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#1D1D1F]">
                {reviewText}
              </div>
              {!expanded && reviewText && (
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
              )}
            </div>
          )}
        </div>

        {/* Question List */}
        <div className="mt-8 rounded-3xl border border-black/[0.04] bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F]">
            题目回顾
          </h2>
          <div className="space-y-4">
            {sessionQuestions.map((q, i) => {
              const detail = result.details.find((d) => d.question.id === q.id);
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-5 ${
                    detail?.isCorrect
                      ? 'border-[#34C759]/20 bg-[#34C759]/[0.03]'
                      : 'border-[#FF3B30]/20 bg-[#FF3B30]/[0.03]'
                  }`}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                        detail?.isCorrect ? 'bg-[#34C759]' : 'bg-[#FF3B30]'
                      }`}
                    >
                      {detail?.isCorrect ? '✓' : '✗'}
                    </span>
                    <span className="text-sm font-medium text-[#1D1D1F]">
                      第 {i + 1} 题
                    </span>
                    <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
                      {q.type === 'choice' ? '选择' : '填空'}
                    </span>
                    <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
                      {CHAPTER_NAMES[q.chapter]}
                    </span>
                  </div>

                  <div className="mb-3 text-sm text-[#1D1D1F]">
                    <MathRenderer content={q.content} />
                  </div>

                  <div className="space-y-1.5 text-sm">
                    <div>
                      <span className="text-[#86868B]">正确答案：</span>
                      <span className="font-medium text-[#34C759]">
                        {q.answer}
                      </span>
                    </div>
                    <div className="mt-3 rounded-xl bg-white/70 p-3 text-xs text-[#6E6E73]">
                      <span className="font-medium text-[#1D1D1F]">解析：</span>
                      <div className="mt-1">
                        <MathRenderer content={q.explanation} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex justify-center gap-4 pb-10">
          <button
            onClick={() => router.back()}
            className="rounded-full border border-black/[0.06] px-6 py-2.5 text-sm font-medium text-[#1D1D1F] transition-all hover:bg-black/[0.02]"
          >
            返回结果页
          </button>
          <button
            onClick={generateReview}
            disabled={loading}
            className="rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#1D4ED8] disabled:opacity-50"
          >
            {loading ? '生成中...' : '重新生成'}
          </button>
        </div>
      </main>
    </>
  );
}

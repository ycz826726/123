'use client';

import { useMemo, useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSessionById, questions } from '@/lib/data';
import { getResults, getMockLeaderboard } from '@/lib/store';
import { CHAPTER_NAMES, DIFFICULTY_NAMES } from '@/lib/types';
import type { ExamResult } from '@/lib/types';
import Navigation from '@/components/navigation';
import MathRenderer from '@/components/math-renderer';

export default function ResultPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.id as string;

  const [reviewContent, setReviewContent] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewExpanded, setReviewExpanded] = useState(false);
  const [recordSaved, setRecordSaved] = useState(false);
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [recordMessage, setRecordMessage] = useState('');

  const session = useMemo(() => getSessionById(sessionId), [sessionId]);

  const result: ExamResult | undefined = useMemo(() => {
    const results = getResults();
    return results.filter((r) => r.sessionId === sessionId).pop();
  }, [sessionId]);

  // 保存答题记录
  useEffect(() => {
    if (!session || !result || recordSaved) return;

    const saveRecord = async () => {
      try {
        const res = await fetch('/api/game-records', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            scenario: session.title,
            finalScore: result.score,
          }),
          credentials: 'include',
        });

        if (res.ok) {
          setRecordMessage('您的答题记录已经保存');
        } else {
          const data = await res.json();
          if (data.error === '未登录') {
            setRecordMessage('登录后可保存你的游戏记录');
          } else {
            setRecordMessage('保存失败，请稍后重试');
          }
        }
      } catch {
        setRecordMessage('网络错误，请稍后重试');
      }
      setShowRecordModal(true);
      setRecordSaved(true);
    };

    saveRecord();
  }, [session, result, recordSaved]);

  // 自动生成知识复盘
  useEffect(() => {
    if (!session || reviewContent) return;

    const generateReview = async () => {
      setReviewLoading(true);
      try {
        const response = await fetch('/api/generate-chapter-review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            questions: session.questions.map((q) => ({
              id: q.id,
              content: q.content,
              answer: q.answer,
              explanation: q.explanation,
              chapter: q.chapter,
              type: q.type,
              difficulty: q.difficulty,
              points: q.points,
            })),
          }),
        });

        if (response.ok) {
          const reader = response.body?.getReader();
          const decoder = new TextDecoder();
          let content = '';

          if (reader) {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              const chunk = decoder.decode(value);
              content += chunk;
            }
            try {
              const data = JSON.parse(content);
              setReviewContent(data.review || content);
            } catch {
              setReviewContent(content);
            }
          }
        }
      } catch (error) {
        console.error('生成知识复盘失败:', error);
      } finally {
        setReviewLoading(false);
      }
    };

    generateReview();
  }, [session, reviewContent]);

  const leaderboard = useMemo(() => {
    if (!result) return [];
    return getMockLeaderboard(result.score, result.timeUsed, sessionId);
  }, [result, sessionId]);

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

  const percentage = Math.round((result.score / result.totalScore) * 100);
  const minutes = Math.floor(result.timeUsed / 60);
  const seconds = result.timeUsed % 60;

  const myRank = leaderboard.find((e) => e.name === '我')?.rank || '-';

  // Calculate max possible score per chapter from question bank
  const chapterMaxScores: Record<string, number> = {};
  questions.forEach((q) => {
    const ch = CHAPTER_NAMES[q.chapter];
    chapterMaxScores[ch] = (chapterMaxScores[ch] || 0) + q.points;
  });

  // Chapter stats
  const chapterStats: Record<
    string,
    { correct: number; total: number; points: number; earned: number }
  > = {};
  result.details.forEach((d) => {
    const ch = CHAPTER_NAMES[d.question.chapter];
    if (!chapterStats[ch]) {
      chapterStats[ch] = { correct: 0, total: 0, points: 0, earned: 0 };
    }
    chapterStats[ch].total++;
    chapterStats[ch].points += d.question.points;
    if (d.isCorrect) {
      chapterStats[ch].correct++;
      chapterStats[ch].earned += d.question.points;
    }
  });

  // Cap chapter scores at max possible scores
  Object.keys(chapterStats).forEach((ch) => {
    const maxScore = chapterMaxScores[ch] || Infinity;
    if (chapterStats[ch].points > maxScore) {
      chapterStats[ch].points = maxScore;
    }
    if (chapterStats[ch].earned > maxScore) {
      chapterStats[ch].earned = maxScore;
    }
  });

  return (
    <>
      <Navigation />
      
      {/* 答题记录提示弹窗 */}
      {showRecordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 shadow-xl max-w-sm mx-4">
            <p className="text-center text-[#1D1D1F] mb-4">{recordMessage}</p>
            <button
              onClick={() => setShowRecordModal(false)}
              className="w-full py-2 bg-[#2563EB] text-white rounded-xl font-medium hover:bg-[#1D4ED8]"
            >
              确定
            </button>
          </div>
        </div>
      )}
      
      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Score summary */}
        <div className="mb-10 rounded-3xl border border-black/[0.04] bg-gradient-to-br from-red-50/30 via-orange-50/30 via-yellow-50/30 via-green-50/30 via-cyan-50/30 via-blue-50/30 to-purple-50/30 p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col items-center gap-8 sm:flex-row">
            <div className="text-center">
              <div className="text-6xl font-bold tracking-tight bg-gradient-to-r from-red-500 via-orange-500 via-yellow-500 via-green-500 via-cyan-500 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                {result.score}
              </div>
              <div className="mt-1 text-sm text-[#86868B]">
                / {result.totalScore} 分
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-[#1D1D1F]">
                {session.title}
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl bg-[#F0F5FA] p-3 text-center">
                  <div className="text-lg font-semibold text-[#1D1D1F]">
                    {result.correctCount}/{result.totalCount}
                  </div>
                  <div className="text-xs text-[#86868B]">正确题数</div>
                </div>
                <div className="rounded-2xl bg-[#F0F5FA] p-3 text-center">
                  <div className="text-lg font-semibold text-[#1D1D1F]">
                    {percentage}%
                  </div>
                  <div className="text-xs text-[#86868B]">正确率</div>
                </div>
                <div className="rounded-2xl bg-[#F0F5FA] p-3 text-center">
                  <div className="text-lg font-semibold text-[#1D1D1F]">
                    {minutes}:{String(seconds).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-[#86868B]">用时</div>
                </div>
                <div className="rounded-2xl bg-[#2563EB]/[0.06] p-3 text-center">
                  <div className="text-lg font-semibold text-[#2563EB]">
                    第 {myRank} 名
                  </div>
                  <div className="text-xs text-[#86868B]">排名</div>
                </div>
              </div>
            </div>
          </div>

          {/* Score bar */}
          <div className="mt-6">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/[0.04]">
              <div
                className={`h-full rounded-full transition-all ${
                  percentage >= 80
                    ? 'bg-[#34C759]'
                    : percentage >= 60
                      ? 'bg-[#2563EB]'
                      : 'bg-[#FF9500]'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Chapter analysis */}
        <div className="mb-10 rounded-3xl border border-black/[0.04] bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <h3 className="mb-6 text-lg font-semibold text-[#1D1D1F]">
            章节分析
          </h3>
          <div className="space-y-4">
            {Object.entries(chapterStats).map(([ch, stats]) => {
              const chPct =
                stats.total > 0
                  ? Math.round((stats.correct / stats.total) * 100)
                  : 0;
              return (
                <div key={ch}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-[#1D1D1F]">{ch}</span>
                    <span className="text-[#86868B]">
                      {stats.correct}/{stats.total} 正确 | {stats.earned}/
                      {stats.points} 分
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.04]">
                    <div
                      className={`h-full rounded-full transition-all ${
                        chPct >= 80
                          ? 'bg-[#34C759]'
                          : chPct >= 60
                            ? 'bg-[#2563EB]'
                            : 'bg-[#FF9500]'
                      }`}
                      style={{ width: `${chPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="mb-10 rounded-3xl border border-black/[0.04] bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <h3 className="mb-6 text-lg font-semibold text-[#1D1D1F]">
            排行榜
          </h3>
          <div className="overflow-hidden rounded-2xl border border-black/[0.04]">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0F5FA] text-left text-xs font-medium uppercase tracking-wider text-[#86868B]">
                  <th className="px-4 py-3">排名</th>
                  <th className="px-4 py-3">姓名</th>
                  <th className="px-4 py-3">得分</th>
                  <th className="px-4 py-3">用时</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.slice(0, 10).map((entry) => (
                  <tr
                    key={entry.name}
                    className={`border-t border-black/[0.04] ${
                      entry.name === '我' ? 'bg-[#2563EB]/[0.03]' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      {entry.rank <= 3 ? (
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                            entry.rank === 1
                              ? 'bg-[#FF9500]'
                              : entry.rank === 2
                                ? 'bg-[#86868B]'
                                : 'bg-[#FF9500]/70'
                          }`}
                        >
                          {entry.rank}
                        </span>
                      ) : (
                        <span className="text-[#86868B]">{entry.rank}</span>
                      )}
                    </td>
                    <td className={`px-4 py-3 ${entry.name === '我' ? 'font-semibold text-[#2563EB]' : 'text-[#1D1D1F]'}`}>
                      {entry.name === '我' ? entry.name : entry.name.slice(0, -2) + '**'}
                    </td>
                    <td className="px-4 py-3 text-[#1D1D1F]">
                      {entry.score} / {entry.totalScore}
                    </td>
                    <td className="px-4 py-3 text-[#86868B]">
                      {Math.floor(entry.timeUsed / 60)}:
                      {String(entry.timeUsed % 60).padStart(2, '0')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed results */}
        <div className="mb-10 rounded-3xl border border-black/[0.04] bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <h3 className="mb-6 text-lg font-semibold text-[#1D1D1F]">
            答题详情
          </h3>
          <div className="space-y-4">
            {result.details.map((d, i) => (
              <div
                key={d.question.id}
                className={`rounded-2xl border p-5 ${
                  d.isCorrect
                    ? 'border-[#34C759]/20 bg-[#34C759]/[0.03]'
                    : 'border-[#FF3B30]/20 bg-[#FF3B30]/[0.03]'
                }`}
              >
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                      d.isCorrect ? 'bg-[#34C759]' : 'bg-[#FF3B30]'
                    }`}
                  >
                    {d.isCorrect ? '✓' : '✗'}
                  </span>
                  <span className="text-sm font-medium text-[#1D1D1F]">
                    第 {i + 1} 题
                  </span>
                  <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
                    {d.question.type === 'choice' ? '选择' : '填空'}
                  </span>
                  <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
                    {CHAPTER_NAMES[d.question.chapter]}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs ${
                      d.question.difficulty === 'basic'
                        ? 'bg-[#34C759]/10 text-[#34C759]'
                        : d.question.difficulty === 'advanced'
                          ? 'bg-[#FF9500]/10 text-[#FF9500]'
                          : 'bg-[#FF3B30]/10 text-[#FF3B30]'
                    }`}
                  >
                    {DIFFICULTY_NAMES[d.question.difficulty]}
                  </span>
                  <span className="ml-auto text-xs text-[#86868B]">
                    {d.isCorrect ? `+${d.question.points}` : '+0'} 分
                  </span>
                </div>

                <div className="question-content mb-3 text-[#1D1D1F]">
                  <MathRenderer content={d.question.content} />
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-[#86868B]">你的答案：</span>
                    <span
                      className={
                        d.isCorrect ? 'text-[#34C759]' : 'text-[#FF3B30]'
                      }
                    >
                      {d.userAnswer || '（未作答）'}
                    </span>
                  </div>
                  {!d.isCorrect && (
                    <div>
                      <span className="text-[#86868B]">正确答案：</span>
                      <span className="font-medium text-[#34C759]">
                        {d.question.answer}
                      </span>
                    </div>
                  )}
                  <div className="explanation-content mt-3 rounded-xl bg-white/70 p-4 text-[#6E6E73]">
                    <span className="font-medium text-[#1D1D1F]">解析：</span>
                    <div className="mt-2">
                      <MathRenderer content={d.question.explanation} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 知识复盘 */}
        {reviewContent && (
          <div className="rounded-2xl border border-black/[0.04] bg-white/80 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#1D1D1F]">
                📚 知识复盘
              </h2>
              <button
                onClick={() => setReviewExpanded(!reviewExpanded)}
                className="text-sm text-[#2563EB] hover:text-[#1D4ED8]"
              >
                {reviewExpanded ? '收起' : '展开全文'}
              </button>
            </div>
            <div
              className={`prose prose-sm max-w-none ${
                reviewExpanded ? '' : 'max-h-64 overflow-hidden'
              }`}
            >
              <MathRenderer content={reviewContent} />
            </div>
          </div>
        )}

        {reviewLoading && (
          <div className="rounded-2xl border border-black/[0.04] bg-white/80 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#2563EB] border-t-transparent"></div>
              <span className="text-sm text-[#6E6E73]">
                正在生成知识复盘...
              </span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-center gap-4 pb-10">
          <Link
            href="/"
            className="rounded-full border border-black/[0.06] px-6 py-2.5 text-sm font-medium text-[#1D1D1F] transition-all hover:bg-black/[0.02]"
          >
            返回首页
          </Link>
          <Link
            href={`/exam/${sessionId}`}
            className="rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#1D4ED8]"
          >
            再来一次
          </Link>
          <Link
            href="/wrong-book"
            className="rounded-full border border-[#FF9500]/30 px-6 py-2.5 text-sm font-medium text-[#FF9500] transition-all hover:bg-[#FF9500]/[0.04]"
          >
            查看错题本
          </Link>
          <Link
            href={`/chapter-review/${sessionId}`}
            target="_blank"
            className="rounded-full border border-[#34C759]/30 px-6 py-2.5 text-sm font-medium text-[#34C759] transition-all hover:bg-[#34C759]/[0.04]"
          >
            📚 知识复盘
          </Link>
        </div>
      </main>
    </>
  );
}

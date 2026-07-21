'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navigation from '@/components/navigation';
import { competitionExams } from '@/lib/competition-exams';
import { Target, Sparkles, ExternalLink } from 'lucide-react';

/* ===== Feature icon components (inline SVG) ===== */

function IconContest() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="14" cy="14" r="11" />
      <path d="M14 7v7l4.5 4.5" />
    </svg>
  );
}

function IconBook() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 5a2 2 0 012-2h11l5 5v15a2 2 0 01-2 2H7a2 2 0 01-2-2z" />
      <path d="M14 3v5h5" />
      <path d="M9 16h10M9 20h6" />
    </svg>
  );
}

function IconRank() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4l3 6 6.5 1-4.75 4.5L20 22l-6-3.5L8 22l1.25-6.5L4.5 11l6.5-1z" />
    </svg>
  );
}

/* ===== Exam Data Types ===== */

interface ExamPaper {
  id: string;
  year?: number;
  title: string;
  category?: 'non-math' | 'math' | 'vocational';
  stage?: 'preliminary' | 'final';
  questionCount?: number;
  duration: number;
  totalPoints?: number;
}

/* ===== Exam Data from Generated Competition Exams ===== */

const EXAM_PAPERS: ExamPaper[] = competitionExams.map(exam => ({
  id: exam.id,
  year: exam.year,
  title: exam.title.replace(/第.+?届/, '').replace(/全国大学生数学竞赛/, '').trim(),
  category: exam.category as 'non-math' | 'math' | 'vocational' | undefined,
  stage: exam.round as 'preliminary' | 'final' | undefined,
  questionCount: exam.questionCount,
  duration: exam.duration,
  totalPoints: exam.totalPoints,
}));

const CATEGORY_NAMES = {
  'non-math': '非数学专业类',
  'math': '数学专业类',
  'vocational': '高职大专类',
};

const CATEGORY_ICONS = {
  'non-math': '📚',
  'math': '🔬',
  'vocational': '🎓',
};

/* ===== Page ===== */

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setLoggedIn(true);
          setUsername(data.user.username);
        } else {
          window.location.href = '/login';
        }
      })
      .catch(() => {
        window.location.href = '/login';
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    window.location.href = '/login';
  };

  const preliminaryPapers = EXAM_PAPERS.filter(p => p.stage === 'preliminary');
  const finalPapers = EXAM_PAPERS.filter(p => p.stage === 'final');

  const getPapersByCategory = (papers: ExamPaper[], category: string) =>
    papers.filter(p => p.category === category).sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F0F5FA] via-white to-[#E8F0FE]">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  // Don't render if not logged in
  if (!loggedIn) {
    return null;
  }

  return (
    <>
      {/* User Info Badge */}
      <div className="fixed top-14 right-4 z-40 flex items-center gap-3 bg-white/90 backdrop-blur-md rounded-full px-4 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-gray-200/50">
        <span className="text-sm text-gray-700 font-medium">{username}</span>
        <button
          onClick={handleLogout}
          className="text-xs px-3 py-1 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 transition-colors"
        >
          退出
        </button>
      </div>

      <Navigation />

      {/* ===== Hero Section ===== */}
      <section className="relative overflow-hidden pt-12 bg-gradient-to-br from-red-50 via-orange-50 via-yellow-50 via-green-50 via-cyan-50 via-blue-50 to-purple-50">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 text-center md:pt-20 md:pb-16">
          {/* Logo */}
          <div className="mb-6 flex justify-center">
            <img
              src="/logo.png"
              alt="CMC Logo"
              className="h-16 w-16 rounded-2xl object-cover shadow-[0_4px_24px_rgba(37,99,235,0.12)]"
            />
          </div>

          {/* Headline */}
          <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-tight tracking-tight text-[#1D1D1F] md:text-5xl md:leading-[1.1]">
            全国大学生数学竞赛
            <br />
            <span className="text-[#2563EB]">历年真题练习平台</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#6E6E73] md:text-lg">
            覆盖 2009-2026 年初赛与决赛真题，按非数学类、数学类、高职类分类，助你高效备考。
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <Link
              href="#preliminary"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#2563EB] px-7 text-sm font-medium text-white transition-all hover:bg-[#1D4ED8] hover:shadow-[0_4px_16px_rgba(37,99,235,0.3)]"
            >
              开始练习
            </Link>
            <Link
              href="/leaderboard"
              className="inline-flex h-11 items-center justify-center rounded-full border-2 border-[#2563EB] px-7 text-sm font-medium text-[#2563EB] transition-all hover:bg-[#EFF6FF]"
            >
              排行榜
            </Link>
            <Link
              href="/profile"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#D2D2D7] bg-white px-7 text-sm font-medium text-[#1D1D1F] transition-all hover:border-[#2563EB]/30 hover:shadow-sm"
            >
              我的记录
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Exam Papers Section ===== */}
      <section id="preliminary" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F] md:text-3xl">
              选择试卷开始练习
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#6E6E73]">
              初赛试题与决赛试题分类展示，按专业类别选择适合的试卷
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column: Preliminary */}
            <div className="rounded-3xl border border-black/[0.04] bg-white p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                  <IconContest />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1D1D1F]">初赛试题</h3>
                  <p className="text-xs text-[#6E6E73]">Preliminary Round</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Non-Math Category */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS['non-math']}</span>
                    <h4 className="text-sm font-semibold text-[#1D1D1F]">{CATEGORY_NAMES['non-math']}</h4>
                    <span className="text-xs text-[#86868B]">({getPapersByCategory(preliminaryPapers, 'non-math').length} 套)</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {getPapersByCategory(preliminaryPapers, 'non-math').map((paper) => (
                      <Link
                        key={paper.id}
                        href={`/exam/${paper.id}`}
                        className="group rounded-xl border border-black/[0.04] bg-[#F8FAFD] p-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#1D1D1F] group-hover:text-[#2563EB]">
                            {paper.title}
                          </span>
                          <span className="text-xs text-[#86868B]">{paper.year}</span>
                        </div>
                        <div className="mt-1 flex gap-2 text-xs text-[#6E6E73]">
                          <span>{paper.questionCount} 题</span>
                          <span>·</span>
                          <span>{paper.duration} 分钟</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Math Category */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS['math']}</span>
                    <h4 className="text-sm font-semibold text-[#1D1D1F]">{CATEGORY_NAMES['math']}</h4>
                    <span className="text-xs text-[#86868B]">({getPapersByCategory(preliminaryPapers, 'math').length} 套)</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {getPapersByCategory(preliminaryPapers, 'math').map((paper) => (
                      <Link
                        key={paper.id}
                        href={`/exam/${paper.id}`}
                        className="group rounded-xl border border-black/[0.04] bg-[#F8FAFD] p-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#1D1D1F] group-hover:text-[#2563EB]">
                            {paper.title}
                          </span>
                          <span className="text-xs text-[#86868B]">{paper.year}</span>
                        </div>
                        <div className="mt-1 flex gap-2 text-xs text-[#6E6E73]">
                          <span>{paper.questionCount} 题</span>
                          <span>·</span>
                          <span>{paper.duration} 分钟</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Vocational Category */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS['vocational']}</span>
                    <h4 className="text-sm font-semibold text-[#1D1D1F]">{CATEGORY_NAMES['vocational']}</h4>
                    <span className="text-xs text-[#86868B]">({getPapersByCategory(preliminaryPapers, 'vocational').length} 套)</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {getPapersByCategory(preliminaryPapers, 'vocational').map((paper) => (
                      <Link
                        key={paper.id}
                        href={`/exam/${paper.id}`}
                        className="group rounded-xl border border-black/[0.04] bg-[#F8FAFD] p-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#1D1D1F] group-hover:text-[#2563EB]">
                            {paper.title}
                          </span>
                          <span className="text-xs text-[#86868B]">{paper.year}</span>
                        </div>
                        <div className="mt-1 flex gap-2 text-xs text-[#6E6E73]">
                          <span>{paper.questionCount} 题</span>
                          <span>·</span>
                          <span>{paper.duration} 分钟</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Final */}
            <div className="rounded-3xl border border-black/[0.04] bg-white p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF9500]/10 text-[#FF9500]">
                  <IconRank />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1D1D1F]">决赛试题</h3>
                  <p className="text-xs text-[#6E6E73]">Final Round</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Non-Math Category */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS['non-math']}</span>
                    <h4 className="text-sm font-semibold text-[#1D1D1F]">{CATEGORY_NAMES['non-math']}</h4>
                    <span className="text-xs text-[#86868B]">({getPapersByCategory(finalPapers, 'non-math').length} 套)</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {getPapersByCategory(finalPapers, 'non-math').map((paper) => (
                      <Link
                        key={paper.id}
                        href={`/exam/${paper.id}`}
                        className="group rounded-xl border border-black/[0.04] bg-[#F8FAFD] p-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#1D1D1F] group-hover:text-[#2563EB]">
                            {paper.title}
                          </span>
                          <span className="text-xs text-[#86868B]">{paper.year}</span>
                        </div>
                        <div className="mt-1 flex gap-2 text-xs text-[#6E6E73]">
                          <span>{paper.questionCount} 题</span>
                          <span>·</span>
                          <span>{paper.duration} 分钟</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Math Category */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS['math']}</span>
                    <h4 className="text-sm font-semibold text-[#1D1D1F]">{CATEGORY_NAMES['math']}</h4>
                    <span className="text-xs text-[#86868B]">({getPapersByCategory(finalPapers, 'math').length} 套)</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {getPapersByCategory(finalPapers, 'math').map((paper) => (
                      <Link
                        key={paper.id}
                        href={`/exam/${paper.id}`}
                        className="group rounded-xl border border-black/[0.04] bg-[#F8FAFD] p-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#1D1D1F] group-hover:text-[#2563EB]">
                            {paper.title}
                          </span>
                          <span className="text-xs text-[#86868B]">{paper.year}</span>
                        </div>
                        <div className="mt-1 flex gap-2 text-xs text-[#6E6E73]">
                          <span>{paper.questionCount} 题</span>
                          <span>·</span>
                          <span>{paper.duration} 分钟</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Vocational Category */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS['vocational']}</span>
                    <h4 className="text-sm font-semibold text-[#1D1D1F]">{CATEGORY_NAMES['vocational']}</h4>
                    <span className="text-xs text-[#86868B]">({getPapersByCategory(finalPapers, 'vocational').length} 套)</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {getPapersByCategory(finalPapers, 'vocational').map((paper) => (
                      <Link
                        key={paper.id}
                        href={`/exam/${paper.id}`}
                        className="group rounded-xl border border-black/[0.04] bg-[#F8FAFD] p-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#1D1D1F] group-hover:text-[#2563EB]">
                            {paper.title}
                          </span>
                          <span className="text-xs text-[#86868B]">{paper.year}</span>
                        </div>
                        <div className="mt-1 flex gap-2 text-xs text-[#6E6E73]">
                          <span>{paper.questionCount} 题</span>
                          <span>·</span>
                          <span>{paper.duration} 分钟</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="border-t border-black/[0.04] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F] md:text-3xl">
              平台特色
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: <IconContest />,
                title: '全真模拟',
                desc: '同步竞赛环境，倒计时、自动收卷，还原真实考场体验。',
              },
              {
                icon: <IconBook />,
                title: '详细解析',
                desc: '每题附带详细解答过程，按竞赛标准书写，清晰易懂。',
              },
              {
                icon: <IconRank />,
                title: '成绩记录',
                desc: '自动保存答题记录，查看历史成绩和进步轨迹。',
              },
            ].map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-black/[0.04] bg-[#F8FAFD] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(37,99,235,0.06)]"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                  {f.icon}
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#1D1D1F]">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6E6E73]">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 专项练习入口 ===== */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-sm font-medium mb-6">
            <Target className="w-4 h-4" />
            专项突破
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
            错题不够练？来专项练习
          </h2>
          <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
            针对每道错题自动生成同类练习题，同章节、同类型、同难度，帮你彻底攻克薄弱知识点。
          </p>
          <Link
            href="/wrong-book"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <Target className="w-4 h-4" />
            进入专项练习
          </Link>
        </div>
      </section>

      {/* ===== CMC 祝福语 ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 text-pink-500 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            竞赛祝福
          </div>
          <div className="bg-gradient-to-br from-red-50 via-orange-50 via-yellow-50 via-green-50 via-cyan-50 via-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 border border-purple-100/50">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              愿你执笔如剑，落笔生花。<br />
              极限收敛于梦想，积分积出无限可能。<br />
              每一道难题都是通往荣耀的阶梯，<br />
              每一次坚持都在书写属于自己的数学传奇。
            </p>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">
              全国大学生数学竞赛，愿你一路顺风，<br />
              赛场之上，你就是最亮的那颗星。
            </p>
            <a
              href="https://space.bilibili.com/1420232343"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-lg font-semibold rainbow-text hover:opacity-80 transition-opacity"
            >
              <Sparkles className="w-5 h-5 text-pink-500" />
              涛神 CMC 加油视频
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-black/[0.04] bg-white py-8">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="CMC"
                className="h-5 w-5 rounded object-cover"
              />
              <span className="text-xs font-medium text-[#86868B]">
                CMC 全国大学生数学竞赛模拟练习平台
              </span>
            </div>
            <div className="flex gap-6">
              <Link href="/leaderboard" className="text-xs text-[#6E6E73] hover:text-[#2563EB]">
                排行榜
              </Link>
              <Link href="/profile" className="text-xs text-[#6E6E73] hover:text-[#2563EB]">
                我的记录
              </Link>
              <Link href="/wrong-book" className="text-xs text-[#6E6E73] hover:text-[#2563EB]">
                错题本
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

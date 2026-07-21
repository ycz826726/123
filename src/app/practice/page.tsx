'use client';

import { useEffect, useState, useCallback } from 'react';
import { getWrongQuestions } from '@/lib/store';
import { getSimilarQuestionsForWrongQuestion } from '@/lib/similar-questions';
import type { WrongQuestion, Question } from '@/lib/types';
import { CHAPTER_NAMES, DIFFICULTY_NAMES } from '@/lib/types';
import Navigation from '@/components/navigation';
import MathRenderer from '@/components/math-renderer';
import { Sparkles, ExternalLink } from 'lucide-react';

interface PracticeGroup {
  wrongQuestion: WrongQuestion;
  similarQuestions: Question[];
}

export default function PracticePage() {
  const [practiceGroups, setPracticeGroups] = useState<PracticeGroup[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  // Summary states
  const [summaryTexts, setSummaryTexts] = useState<Record<string, string>>({});
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [aiResults, setAiResults] = useState<Record<string, string>>({});

  // TTS states
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  // Chat history states
  const [chatHistory, setChatHistory] = useState<Record<string, Array<{summary: string; analysis: string}>>>({});

  useEffect(() => {
    // Get wrong questions and their similar questions
    const wrongQuestions = getWrongQuestions();
    const groups: PracticeGroup[] = [];

    wrongQuestions.forEach((wq) => {
      // Use the new function that can generate similar questions dynamically
      const similar = getSimilarQuestionsForWrongQuestion(wq.question);
      groups.push({
        wrongQuestion: wq,
        similarQuestions: similar,
      });
    });

    setPracticeGroups(groups);
  }, []);

  // Cleanup audio when component unmounts
  useEffect(() => {
    return () => {
      if (audioElement) {
        audioElement.pause();
        audioElement.currentTime = 0;
        audioElement.remove();
      }
    };
  }, [audioElement]);

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = (questionId: string) => {
    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
  };

  const isCorrect = (question: Question) => {
    return answers[question.id] === question.answer;
  };

  // AI Analysis handler
  const handleAnalyze = useCallback(
    async (key: string, wq: WrongQuestion) => {
      const summary = summaryTexts[key]?.trim();
      if (!summary) return;

      setAnalyzingId(key);

      try {
        const questionText = wq.question.content;
        let correctAnswerText = wq.question.answer;
        if (wq.question.type === 'choice' && wq.question.options) {
          const correctOpt = wq.question.options.find(
            (o) => o.label === wq.question.answer
          );
          if (correctOpt) correctAnswerText = `${correctOpt.label}. ${correctOpt.content}`;
        }

        const response = await fetch('/api/analyze-summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: questionText,
            correctAnswer: correctAnswerText,
            studentSummary: summary,
          }),
        });

        if (!response.ok || !response.body) {
          throw new Error('AI 分析服务暂时不可用');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = decoder.decode(value, { stream: true });
          const lines = text.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  fullContent += data.content;
                  setAiResults((prev) => ({ ...prev, [key]: fullContent }));
                }
                if (data.error) {
                  throw new Error(data.error);
                }
              } catch {
                // skip malformed JSON
              }
            }
          }
        }

        // Add to chat history
        setChatHistory((prev: Record<string, Array<{summary: string; analysis: string}>>) => ({
          ...prev,
          [key]: [...(prev[key] || []), { summary, analysis: fullContent }]
        }));
        
        // Clear the current aiResults for this key (now shown in chat history)
        setAiResults((prev) => {
          const newResults = { ...prev };
          delete newResults[key];
          return newResults;
        });
      } catch (error) {
        const errMsg =
          error instanceof Error ? error.message : 'AI 分析出错，请重试';
        setAiResults((prev) => ({ ...prev, [key]: `⚠️ ${errMsg}` }));
      } finally {
        setAnalyzingId(null);
      }
    },
    [summaryTexts]
  );

  // TTS handler - toggle play/pause with caching
  const handleTTS = useCallback(
    async (key: string, text: string) => {
      // Validate text before making API call
      if (!text || typeof text !== 'string' || text.trim().length === 0) {
        console.error('TTS: Invalid text parameter', text);
        return;
      }

      // If already playing this item, pause/resume instantly
      if (playingId === key && audioElement) {
        if (!audioElement.paused) {
          audioElement.pause();
          // Keep the playingId to show "继续播放" state
        } else {
          // Resume playing instantly
          audioElement.play();
        }
        return;
      }

      // Stop any currently playing audio
      if (audioElement) {
        audioElement.pause();
        audioElement.currentTime = 0;
        audioElement.remove();
      }

      try {
        setPlayingId(key);
        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: text.trim() }),
        });

        if (!response.ok) {
          throw new Error('TTS request failed');
        }

        const data = await response.json();
        const audio = new Audio(data.audioUri);
        audio.onended = () => {
          setPlayingId(null);
          setAudioElement(null);
        };
        audio.onerror = () => {
          setPlayingId(null);
          setAudioElement(null);
        };

        setAudioElement(audio);
        await audio.play();
      } catch (error) {
        console.error('TTS error:', error);
        setPlayingId(null);
        setAudioElement(null);
      }
    },
    [playingId, audioElement]
  );

  // Stats
  const totalQuestions = practiceGroups.reduce(
    (sum, g) => sum + g.similarQuestions.length,
    0
  );
  const answeredQuestions = Object.keys(submitted).length;
  const correctQuestions = Object.keys(submitted).filter((id) => {
    const group = practiceGroups.find((g) =>
      g.similarQuestions.some((q) => q.id === id)
    );
    if (!group) return false;
    const question = group.similarQuestions.find((q) => q.id === id);
    return question && isCorrect(question);
  }).length;

  return (
    <>
      <Navigation />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1D1D1F]">同类练习</h1>
          <p className="mt-1 text-sm text-[#86868B]">
            针对错题的专项练习，共 {practiceGroups.length} 组 {totalQuestions} 道题
          </p>
        </div>

        {/* Stats */}
        {answeredQuestions > 0 && (
          <div className="mb-6 flex gap-4">
            <div className="rounded-xl bg-white px-4 py-3 shadow-sm">
              <div className="text-2xl font-bold text-[#2563EB]">
                {answeredQuestions}
              </div>
              <div className="text-xs text-[#86868B]">已答题</div>
            </div>
            <div className="rounded-xl bg-white px-4 py-3 shadow-sm">
              <div className="text-2xl font-bold text-[#34C759]">
                {correctQuestions}
              </div>
              <div className="text-xs text-[#86868B]">正确</div>
            </div>
            <div className="rounded-xl bg-white px-4 py-3 shadow-sm">
              <div className="text-2xl font-bold text-[#FF9500]">
                {answeredQuestions > 0
                  ? Math.round((correctQuestions / answeredQuestions) * 100)
                  : 0}
                %
              </div>
              <div className="text-xs text-[#86868B]">正确率</div>
            </div>
          </div>
        )}

        {/* Practice groups */}
        {practiceGroups.length === 0 ? (
          <div className="rounded-3xl border border-black/[0.04] bg-white py-20 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="text-5xl">📝</div>
            <h3 className="mt-4 text-lg font-semibold text-[#1D1D1F]">
              暂无同类练习
            </h3>
            <p className="mt-2 text-sm text-[#86868B]">
              完成竞赛或练习后，答错的题目会生成同类练习。
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {practiceGroups.map((group) => {
              const wq = group.wrongQuestion;
              const key = wq.question.id + wq.wrongAt;
              const isExpanded = expandedId === key;
              const isAnalyzing = analyzingId === key;
              const aiResult = aiResults[key];
              const summaryText = summaryTexts[key] || '';

              return (
                <div
                  key={key}
                  className="overflow-hidden rounded-2xl border border-black/[0.04] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                >
                  {/* Header - Wrong question info */}
                  <div
                    className="flex cursor-pointer items-center gap-3 p-5"
                    onClick={() => setExpandedId(isExpanded ? null : key)}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF3B30]/10 text-sm text-[#FF3B30]">
                      ✗
                    </span>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-[#1D1D1F]">
                        原题：<MathRenderer content={wq.question.content} />
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
                          {CHAPTER_NAMES[wq.question.chapter]}
                        </span>
                        <span className="text-xs text-[#86868B]">
                          {group.similarQuestions.length} 道同类练习
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-[#86868B]">
                      {isExpanded ? '▲' : '▼'}
                    </span>
                  </div>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="border-t border-black/[0.04] p-5">
                      {/* Wrong question details */}
                      <div className="mb-4 rounded-xl bg-[#F0F5FA] p-4">
                        <div className="text-sm font-medium text-[#1D1D1F]">
                          错题解析
                        </div>
                        <div className="mt-2 text-sm text-[#6E6E73]">
                          <MathRenderer content={wq.question.explanation} />
                        </div>
                      </div>

                      {/* Similar questions */}
                      <div className="mb-4">
                        <h4 className="mb-3 text-sm font-medium text-[#1D1D1F]">
                          同类练习 ({group.similarQuestions.length} 道)
                        </h4>
                        <div className="space-y-3">
                          {group.similarQuestions.map((q, idx) => (
                            <div
                              key={q.id}
                              className="rounded-xl border border-black/[0.04] p-4"
                            >
                              <div className="mb-2 flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB]/10 text-xs text-[#2563EB]">
                                  {idx + 1}
                                </span>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-xs ${
                                    q.difficulty === 'basic'
                                      ? 'bg-[#34C759]/10 text-[#34C759]'
                                      : q.difficulty === 'advanced'
                                        ? 'bg-[#FF9500]/10 text-[#FF9500]'
                                        : 'bg-[#FF3B30]/10 text-[#FF3B30]'
                                  }`}
                                >
                                  {DIFFICULTY_NAMES[q.difficulty]}
                                </span>
                              </div>
                              <div className="mb-3 text-sm text-[#1D1D1F]">
                                <MathRenderer content={q.content} />
                              </div>

                              {/* Options for choice questions */}
                              {q.type === 'choice' && q.options && (
                                <div className="mb-3 space-y-1.5">
                                  {q.options.map((opt) => (
                                    <button
                                      key={opt.label}
                                      onClick={() => handleAnswer(q.id, opt.label)}
                                      disabled={submitted[q.id]}
                                      className={`flex w-full items-center gap-2 rounded-lg p-2.5 text-left text-sm transition-all ${
                                        submitted[q.id]
                                          ? opt.label === q.answer
                                            ? 'bg-[#34C759]/[0.06] text-[#34C759]'
                                            : opt.label === answers[q.id]
                                              ? 'bg-[#FF3B30]/[0.06] text-[#FF3B30]'
                                              : 'text-[#6E6E73]'
                                          : answers[q.id] === opt.label
                                            ? 'bg-[#2563EB]/[0.06] text-[#2563EB]'
                                            : 'text-[#6E6E73] hover:bg-black/[0.02]'
                                      }`}
                                    >
                                      <span className="font-medium">{opt.label}.</span>
                                      <MathRenderer content={opt.content} />
                                      {submitted[q.id] && opt.label === q.answer && (
                                        <span className="ml-auto text-xs">✓</span>
                                      )}
                                      {submitted[q.id] &&
                                        opt.label === answers[q.id] &&
                                        opt.label !== q.answer && (
                                          <span className="ml-auto text-xs">✗</span>
                                        )}
                                    </button>
                                  ))}
                                </div>
                              )}

                              {/* Fill question input */}
                              {q.type === 'fill' && (
                                <div className="mb-3">
                                  <input
                                    type="text"
                                    value={answers[q.id] || ''}
                                    onChange={(e) => handleAnswer(q.id, e.target.value)}
                                    disabled={submitted[q.id]}
                                    placeholder="输入答案..."
                                    className="w-full rounded-lg border border-black/[0.06] px-3 py-2 text-sm focus:border-[#2563EB]/30 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
                                  />
                                </div>
                              )}

                              {/* Submit button */}
                              {!submitted[q.id] ? (
                                <button
                                  onClick={() => handleSubmit(q.id)}
                                  disabled={!answers[q.id]}
                                  className="rounded-full bg-[#2563EB] px-4 py-1.5 text-sm font-medium text-white transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  提交答案
                                </button>
                              ) : (
                                <div className="rounded-lg bg-[#F0F5FA] p-3 text-sm">
                                  <div className="font-medium text-[#1D1D1F]">
                                    {isCorrect(q) ? '✓ 回答正确' : '✗ 回答错误'}
                                  </div>
                                  <div className="mt-1 text-[#6E6E73]">
                                    <MathRenderer content={q.explanation} />
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Chat-like summary input for practice */}
                      <div className="mt-4">
                        <label className="mb-2 block text-sm font-medium text-[#1D1D1F]">
                          我的练习总结
                        </label>
                        
                        {/* Chat history */}
                        {chatHistory[key] && chatHistory[key].length > 0 && (
                          <div className="mb-3 space-y-3 rounded-xl bg-[#F5F5F7] p-3">
                            {chatHistory[key].map((msg: {summary: string; analysis: string}, idx: number) => (
                              <div key={idx} className="space-y-2">
                                {/* User message */}
                                <div className="flex justify-end">
                                  <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-[#2563EB] px-3 py-2 text-sm text-white">
                                    {msg.summary}
                                  </div>
                                </div>
                                {/* AI response */}
                                {msg.analysis && (
                                  <div className="flex justify-start">
                                    <div className="max-w-[80%] space-y-2">
                                      <div className="rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm text-[#1D1D1F] shadow-sm">
                                        <div className="mb-1 flex items-center gap-1">
                                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB]/10 text-[10px] text-[#2563EB]">AI</span>
                                          <span className="text-xs font-medium text-[#2563EB]">AI 助教</span>
                                        </div>
                                        <MathRenderer content={msg.analysis} />
                                        {/* Small TTS button inside AI bubble, at bottom */}
                                        <div className="mt-2 pt-2 border-t border-gray-100">
                                          <button
                                            onClick={() => handleTTS(key + idx, msg.analysis)}
                                            className="flex items-center gap-1 text-xs text-[#6E6E73] transition-all hover:text-[#2563EB] active:scale-95"
                                            title="点击朗读"
                                          >
                                            {playingId === key + idx && audioElement && !audioElement.paused ? (
                                              <>
                                                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                                                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                                                </svg>
                                                <span>暂停</span>
                                              </>
                                            ) : playingId === key + idx && audioElement && audioElement.paused ? (
                                              <>
                                                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                                                  <path d="M8 5v14l11-7z"/>
                                                </svg>
                                                <span>继续</span>
                                              </>
                                            ) : (
                                              <>
                                                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                                                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                                                </svg>
                                                <span>朗读</span>
                                              </>
                                            )}
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Input area */}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={summaryText}
                            onChange={(e) =>
                              setSummaryTexts((prev) => ({
                                ...prev,
                                [key]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey && summaryText.trim() && !isAnalyzing) {
                                e.preventDefault();
                                handleAnalyze(key, wq);
                              }
                            }}
                            placeholder="写下你的练习总结，按回车发送..."
                            className="flex-1 rounded-full border border-black/[0.06] bg-white px-4 py-2 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#2563EB]/30 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
                          />
                          <button
                            onClick={() => handleAnalyze(key, wq)}
                            disabled={!summaryText.trim() || isAnalyzing}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {isAnalyzing ? (
                              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                            ) : (
                              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* AI Summary Image Link */}
                      {chatHistory[key] && chatHistory[key].length > 0 && (
                        <div className="mt-4">
                          <a
                            href={`/summary-image/${encodeURIComponent(wq.question.id)}?wrongAt=${wq.wrongAt}&fromPractice=true`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/[0.02] p-3 text-sm text-[#2563EB] transition-all hover:bg-[#2563EB]/[0.05] hover:border-[#2563EB]/40"
                          >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="font-medium">AI 图片总结</span>
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {/* CMC 祝福语 */}
        {practiceGroups.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-br from-red-50 via-orange-50 via-yellow-50 via-green-50 via-cyan-50 via-blue-50 to-purple-50 rounded-2xl p-8 border border-purple-100/50 max-w-2xl mx-auto">
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                专项练习，逐个击破。愿你每一分努力都不被辜负，CMC 赛场见真章。
              </p>
              <a
                href="https://space.bilibili.com/1420232343"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-semibold rainbow-text hover:opacity-80 transition-opacity"
              >
                <Sparkles className="w-4 h-4 text-pink-500" />
                涛神 CMC 加油视频
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

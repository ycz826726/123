'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  getWrongQuestions,
  removeWrongQuestion,
  clearWrongQuestions,
  updateWrongQuestionSummary,
} from '@/lib/store';
import type { WrongQuestion } from '@/lib/types';
import { CHAPTER_NAMES, DIFFICULTY_NAMES } from '@/lib/types';
import Navigation from '@/components/navigation';
import MathRenderer from '@/components/math-renderer';
import { Sparkles, ExternalLink } from 'lucide-react';

export default function WrongBookPage() {
  const [wrongQuestions, setWrongQuestions] = useState<WrongQuestion[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Summary states
  const [summaryTexts, setSummaryTexts] = useState<Record<string, string>>({});
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [aiResults, setAiResults] = useState<Record<string, string>>({});

  // TTS states
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  // Summary image states
  const [summaryImages, setSummaryImages] = useState<Record<string, string>>({});
  const [generatingImageId, setGeneratingImageId] = useState<string | null>(null);

  // Chat history states
  const [chatHistory, setChatHistory] = useState<Record<string, Array<{summary: string; analysis: string}>>>({});

  useEffect(() => {
    const questions = getWrongQuestions();
    setWrongQuestions(questions);
    // Initialize summary texts from saved data
    const texts: Record<string, string> = {};
    const results: Record<string, string> = {};
    questions.forEach((w) => {
      const key = w.question.id + w.wrongAt;
      if (w.summary) texts[key] = w.summary;
      if (w.aiAnalysis) results[key] = w.aiAnalysis;
    });
    setSummaryTexts(texts);
    setAiResults(results);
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

  // Initialize summary images from saved data
  useEffect(() => {
    const images: Record<string, string> = {};
    wrongQuestions.forEach((w) => {
      const key = w.question.id + w.wrongAt;
      if (w.summaryImage) images[key] = w.summaryImage;
    });
    setSummaryImages(images);
  }, [wrongQuestions]);

  const handleGenerateImage = async (w: WrongQuestion, analysisContent?: string) => {
    const key = w.question.id + w.wrongAt;
    setGeneratingImageId(key);

    try {
      // Use analysis content if provided, otherwise use question content
      const topicDescription = analysisContent 
        ? `AI分析总结：${analysisContent}`
        : `${CHAPTER_NAMES[w.question.chapter]} - ${DIFFICULTY_NAMES[w.question.difficulty]}难度题目：${w.question.content}`;

      const response = await fetch('/api/generate-summary-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topicDescription }),
      });

      if (!response.ok) {
        throw new Error('图片生成失败');
      }

      const data = await response.json();
      const imageUrl = data.url;

      // Save the image URL
      setSummaryImages((prev) => ({ ...prev, [key]: imageUrl }));
      updateWrongQuestionSummary(w.question.id, w.wrongAt, {
        summaryImage: imageUrl,
      });
    } catch (err) {
      console.error('Failed to generate image:', err);
    } finally {
      setGeneratingImageId(null);
    }
  };

  const handleRemove = (questionId: string) => {
    removeWrongQuestion(questionId);
    setWrongQuestions(getWrongQuestions());
  };

  const handleClearAll = () => {
    clearWrongQuestions();
    setWrongQuestions([]);
    setShowClearConfirm(false);
  };

  const handleAnalyze = useCallback(
    async (w: WrongQuestion) => {
      const key = w.question.id + w.wrongAt;
      const summary = summaryTexts[key]?.trim();
      if (!summary) return;

      setAnalyzingId(key);

      try {
        const questionText = w.question.content;
        let correctAnswerText = w.question.answer;
        if (w.question.type === 'choice' && w.question.options) {
          const correctOpt = w.question.options.find(
            (o) => o.label === w.question.answer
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

        // Save to localStorage
        updateWrongQuestionSummary(w.question.id, w.wrongAt, { summary, aiAnalysis: fullContent });
        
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

  // TTS handler
  const handleTTS = useCallback(
    async (key: string, text: string) => {
      // If already playing this item, stop it completely
      if (playingId === key && audioElement) {
        audioElement.pause();
        audioElement.currentTime = 0; // Reset to beginning
        audioElement.remove(); // Remove the audio element
        setPlayingId(null);
        setAudioElement(null);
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
          body: JSON.stringify({ text }),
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

  const chapters = [
    ...new Set(wrongQuestions.map((w) => w.question.chapter)),
  ];

  const filtered =
    filter === 'all'
      ? wrongQuestions
      : wrongQuestions.filter((w) => w.question.chapter === filter);

  // Stats
  const chapterStats: Record<string, number> = {};
  wrongQuestions.forEach((w) => {
    const ch = CHAPTER_NAMES[w.question.chapter];
    chapterStats[ch] = (chapterStats[ch] || 0) + 1;
  });

  return (
    <>
      <Navigation />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#1D1D1F]">错题本</h1>
            <p className="mt-1 text-sm text-[#86868B]">
              共 {wrongQuestions.length} 道错题
            </p>
          </div>
          {wrongQuestions.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="rounded-full border border-[#FF3B30]/20 px-4 py-1.5 text-sm text-[#FF3B30] transition-all hover:bg-[#FF3B30]/[0.04]"
            >
              清空错题
            </button>
          )}
        </div>

        {/* Chapter stats */}
        {wrongQuestions.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                filter === 'all'
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-black/[0.04] text-[#6E6E73] hover:bg-black/[0.06]'
              }`}
            >
              全部 ({wrongQuestions.length})
            </button>
            {chapters.map((ch) => (
              <button
                key={ch}
                onClick={() => setFilter(ch)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === ch
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-black/[0.04] text-[#6E6E73] hover:bg-black/[0.06]'
                }`}
              >
                {CHAPTER_NAMES[ch as keyof typeof CHAPTER_NAMES]} (
                {chapterStats[CHAPTER_NAMES[ch as keyof typeof CHAPTER_NAMES]] || 0})
              </button>
            ))}
          </div>
        )}

        {/* Wrong questions list */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-black/[0.04] bg-white py-20 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="text-5xl">📝</div>
            <h3 className="mt-4 text-lg font-semibold text-[#1D1D1F]">
              {wrongQuestions.length === 0 ? '还没有错题' : '该章节暂无错题'}
            </h3>
            <p className="mt-2 text-sm text-[#86868B]">
              {wrongQuestions.length === 0
                ? '完成一场竞赛或练习后，答错的题目会自动收录到这里。'
                : '试试选择其他章节查看。'}
            </p>
            <Link
              href="/"
              className="mt-6 inline-block rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#1D4ED8]"
            >
              去做题
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((w) => {
              const key = w.question.id + w.wrongAt;
              const isExpanded = expandedId === key;
              const isAnalyzing = analyzingId === key;
              const aiResult = aiResults[key];
              const summaryText = summaryTexts[key] || '';
              const summaryImage = summaryImages[key] || '';
              const isGeneratingImage = generatingImageId === key;

              return (
                <div
                  key={key}
                  className="overflow-hidden rounded-2xl border border-black/[0.04] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                >
                  <div
                    className="flex cursor-pointer items-center gap-3 p-5"
                    onClick={() => setExpandedId(isExpanded ? null : key)}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF3B30]/10 text-sm text-[#FF3B30]">
                      ✗
                    </span>
                    <div className="flex-1 text-sm text-[#1D1D1F]">
                      <MathRenderer content={w.question.content} />
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs text-[#6E6E73]">
                        {CHAPTER_NAMES[w.question.chapter]}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs ${
                          w.question.difficulty === 'basic'
                            ? 'bg-[#34C759]/10 text-[#34C759]'
                            : w.question.difficulty === 'advanced'
                              ? 'bg-[#FF9500]/10 text-[#FF9500]'
                              : 'bg-[#FF3B30]/10 text-[#FF3B30]'
                        }`}
                      >
                        {DIFFICULTY_NAMES[w.question.difficulty]}
                      </span>
                      <span className="text-xs text-[#86868B]">
                        {isExpanded ? '▲' : '▼'}
                      </span>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-black/[0.04] p-5">
                      {/* Options for choice questions */}
                      {w.question.type === 'choice' && w.question.options && (
                        <div className="mb-4 space-y-1.5">
                          {w.question.options.map((opt) => (
                            <div
                              key={opt.label}
                              className={`flex items-center gap-2 rounded-xl p-2.5 text-sm ${
                                opt.label === w.question.answer
                                  ? 'bg-[#34C759]/[0.06] text-[#34C759]'
                                  : opt.label === w.userAnswer
                                    ? 'bg-[#FF3B30]/[0.06] text-[#FF3B30]'
                                    : 'text-[#6E6E73]'
                              }`}
                            >
                              <span className="font-medium">{opt.label}.</span>
                              <MathRenderer content={opt.content} />
                              {opt.label === w.question.answer && (
                                <span className="ml-auto text-xs font-medium text-[#34C759]">
                                  正确答案
                                </span>
                              )}
                              {opt.label === w.userAnswer &&
                                opt.label !== w.question.answer && (
                                  <span className="ml-auto text-xs font-medium text-[#FF3B30]">
                                    你的答案
                                  </span>
                                )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Fill question answers */}
                      {w.question.type === 'fill' && (
                        <div className="mb-4 space-y-2 text-sm">
                          <div>
                            <span className="text-[#86868B]">你的答案：</span>
                            <span className="text-[#FF3B30]">
                              {w.userAnswer || '（未作答）'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#86868B]">正确答案：</span>
                            <span className="font-medium text-[#34C759]">
                              {w.correctAnswer}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Explanation */}
                      <div className="rounded-xl bg-[#F0F5FA] p-4 text-sm">
                        <span className="font-medium text-[#1D1D1F]">
                          解析：
                        </span>
                        <div className="mt-1.5 text-[#6E6E73]">
                          <MathRenderer content={w.question.explanation} />
                        </div>
                      </div>

                      {/* Chat-like summary input */}
                      <div className="mt-4">
                        <label className="mb-2 block text-sm font-medium text-[#1D1D1F]">
                          我的错题总结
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
                                handleAnalyze(w);
                              }
                            }}
                            placeholder="写下你的错题总结，按回车发送..."
                            className="flex-1 rounded-full border border-black/[0.06] bg-white px-4 py-2 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#2563EB]/30 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
                          />
                          <button
                            onClick={() => handleAnalyze(w)}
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

                      {/* AI Summary Image Link is shown below */}

                      {/* AI Summary Image Link - opens in new window */}
                      {chatHistory[key] && chatHistory[key].length > 0 && (
                        <div className="mt-4">
                          <a
                            href={`/summary-image/${encodeURIComponent(w.question.id)}?wrongAt=${w.wrongAt}`}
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

                      <div className="mt-4 flex justify-end">
                        <button
                          onClick={() => handleRemove(w.question.id)}
                          className="rounded-full border border-black/[0.06] px-4 py-1.5 text-xs font-medium text-[#6E6E73] transition-all hover:bg-black/[0.02]"
                        >
                          标记为已掌握
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Clear confirm */}
        {showClearConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
              <h3 className="text-lg font-semibold text-[#1D1D1F]">
                确认清空
              </h3>
              <p className="mt-2 text-sm text-[#6E6E73]">
                确定要清空所有错题吗？此操作不可恢复。
              </p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="rounded-full border border-black/[0.06] px-4 py-1.5 text-sm font-medium text-[#6E6E73] transition-all hover:bg-black/[0.02]"
                >
                  取消
                </button>
                <button
                  onClick={handleClearAll}
                  className="rounded-full bg-[#FF3B30] px-4 py-1.5 text-sm font-medium text-white transition-all hover:bg-[#FF3B30]/90"
                >
                  确认清空
                </button>
              </div>
            </div>
          </div>
        )}
        {/* CMC 祝福语 */}
        {wrongQuestions.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-br from-red-50 via-orange-50 via-yellow-50 via-green-50 via-cyan-50 via-blue-50 to-purple-50 rounded-2xl p-8 border border-purple-100/50 max-w-2xl mx-auto">
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                每一道错题都是进步的阶梯，坚持下去，赛场之上你就是最亮的那颗星。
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

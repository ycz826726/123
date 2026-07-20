'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { getWrongQuestions } from '@/lib/store';
import { getSimilarQuestionsForWrongQuestion } from '@/lib/similar-questions';

export default function SummaryImagePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const questionId = params.questionId as string;
  const wrongAt = searchParams.get('wrongAt');
  const fromPractice = searchParams.get('fromPractice') === 'true';

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [textSummary, setTextSummary] = useState<string>('');
  const [userContent, setUserContent] = useState<string>('');
  const [blessing, setBlessing] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [phase, setPhase] = useState<'text' | 'image' | 'blessing' | 'done'>('text');
  const [progress, setProgress] = useState(0);
  const [isGeneratingBlessing, setIsGeneratingBlessing] = useState(false);
  const [wrongItemData, setWrongItemData] = useState<any>(null);
  const abortRef = useRef(false);

  useEffect(() => {
    const loadAndGenerate = async () => {
      if (!questionId || !wrongAt) return;

      const wrongQuestions = getWrongQuestions();
      const wrongItem = wrongQuestions.find(
        (w) => w.question.id === decodeURIComponent(questionId) && String(w.wrongAt) === wrongAt
      );

      if (!wrongItem) {
        setIsLoading(false);
        return;
      }

      setWrongItemData(wrongItem);

      // If we already have saved data, use it
      if (wrongItem.summaryImage && wrongItem.aiAnalysis) {
        setImageUrl(wrongItem.summaryImage);
        setTextSummary(wrongItem.aiAnalysis);
        setPhase('blessing');
        setIsLoading(false);
        generateBlessing(wrongItem.question.content);
        return;
      }

      // Phase 1: Generate text summary with progress
      setPhase('text');
      setProgress(0);
      
      // Simulate initial thinking (1 second)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      try {
        // If from practice, include all 5 similar questions in the summary
        const similarQuestions = fromPractice ? getSimilarQuestionsForWrongQuestion(wrongItem.question) : [];
        
        const requestBody: any = {
          chapter: wrongItem.question.chapter,
        };
        
        if (fromPractice && similarQuestions.length > 0) {
          // For practice: summarize all 5 similar questions
          requestBody.questions = similarQuestions.map((q) => ({
            content: q.content,
            answer: q.answer,
            type: q.type,
          }));
        } else {
          // For wrong book: summarize single question
          requestBody.question = wrongItem.question.content;
          requestBody.correctAnswer = wrongItem.correctAnswer;
        }
        
        const response = await fetch('/api/generate-text-summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody),
        });

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let summary = '';

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done || abortRef.current) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split('\n');

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6);
                if (data === '[DONE]') continue;
                try {
                  const parsed = JSON.parse(data);
                  if (parsed.content) {
                    summary += parsed.content;
                    setTextSummary(summary);
                    // Update progress (text is 0-40%)
                    const textProgress = Math.min(40, summary.length / 10);
                    setProgress(textProgress);
                  }
                } catch {
                  // Ignore parse errors
                }
              }
            }
          }
        }

        // Save text summary
        const { updateWrongQuestionSummary } = await import('@/lib/store');
        updateWrongQuestionSummary(wrongItem.question.id, wrongItem.wrongAt, { aiAnalysis: summary });
      } catch (error) {
        console.error('Failed to generate text summary:', error);
        setTextSummary('总结生成失败，请重试。');
      }

      // Phase 2: Generate image (40-90%)
      setPhase('image');
      setProgress(40);

      // Simulate thinking phase (1-2 seconds)
      await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));
      setProgress(50);

      try {
        const response = await fetch('/api/generate-summary-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            questionContent: wrongItem.question.content,
            chapter: wrongItem.question.chapter,
            questionType: wrongItem.question.type,
          }),
        });

        // Simulate progress during image generation
        const progressInterval = setInterval(() => {
          setProgress((prev) => Math.min(85, prev + 2));
        }, 200);

        const data = await response.json();
        clearInterval(progressInterval);

        if (data.imageUrl) {
          setImageUrl(data.imageUrl);
          setProgress(90);
          // Save to store
          const { updateWrongQuestionSummary } = await import('@/lib/store');
          updateWrongQuestionSummary(wrongItem.question.id, wrongItem.wrongAt, { summaryImage: data.imageUrl });
        }
      } catch (error) {
        console.error('Failed to generate image:', error);
      }

      // Phase 3: Generate blessing (90-100%)
      setPhase('blessing');
      setProgress(95);
      await generateBlessing(wrongItem.question.content);
      setProgress(100);
      setPhase('done');
      setIsLoading(false);
    };

    loadAndGenerate();

    return () => {
      abortRef.current = true;
    };
  }, [questionId, wrongAt]);

  const generateBlessing = async (questionContent: string) => {
    setIsGeneratingBlessing(true);
    try {
      const response = await fetch('/api/generate-blessing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionContent }),
      });

      const data = await response.json();
      if (data.blessing) {
        setBlessing(data.blessing);
      }
    } catch (error) {
      console.error('Failed to generate blessing:', error);
      setBlessing('加油！你一定可以的！');
    } finally {
      setIsGeneratingBlessing(false);
    }
  };

  if (isLoading && !textSummary && !imageUrl) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">正在加载...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        {phase !== 'done' && (
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>
                {phase === 'text' && '正在生成文字总结...'}
                {phase === 'image' && '正在生成图片总结...'}
                {phase === 'blessing' && '正在生成祝福语...'}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Text Summary */}
        {textSummary && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              题目总结
            </h2>
            <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
              {textSummary}
            </div>
          </div>
        )}

        {/* User Content Input */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            我的总结
          </h2>
          <textarea
            value={userContent}
            onChange={(e) => setUserContent(e.target.value)}
            placeholder="在这里写下你对这道题的总结和理解..."
            className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={async () => {
                if (!userContent.trim()) return;
                setPhase('image');
                setProgress(40);
                await new Promise((resolve) => setTimeout(resolve, 1000));
                setProgress(50);
                try {
                  const response = await fetch('/api/generate-summary-image', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      questionContent: userContent,
                      chapter: wrongItemData?.question.chapter || '',
                      questionType: wrongItemData?.question.type || 'choice',
                    }),
                  });
                  const progressInterval = setInterval(() => {
                    setProgress((prev) => Math.min(85, prev + 2));
                  }, 200);
                  const data = await response.json();
                  clearInterval(progressInterval);
                  if (data.imageUrl) {
                    setImageUrl(data.imageUrl);
                    setProgress(90);
                  }
                } catch (error) {
                  console.error('Failed to generate image:', error);
                }
                setProgress(100);
                setPhase('done');
              }}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-medium transition-colors"
            >
              生成图片总结
            </button>
          </div>
        </div>

        {/* Original Question */}
        {wrongItemData?.question && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              原题
            </h2>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {wrongItemData.question.content}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-500">正确答案：</span>
                <span className="text-sm font-medium text-green-600">{wrongItemData.correctAnswer}</span>
              </div>
            </div>
          </div>
        )}

        {/* Image Summary */}
        {imageUrl && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              图片总结
            </h2>
            <div className="flex justify-center">
              <img
                src={imageUrl}
                alt="AI 题目总结图"
                className="max-w-full rounded-xl shadow-md"
              />
            </div>
          </div>
        )}

        {/* Blessing */}
        {blessing && (
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl shadow-lg p-8 text-white">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              CMC 祝福语
            </h2>
            <p className="text-lg leading-relaxed italic">
              &ldquo;{blessing}&rdquo;
            </p>
          </div>
        )}

        {/* Loading States */}
        {isGeneratingBlessing && !blessing && (
          <div className="bg-gray-100 rounded-2xl p-8 text-center">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-gray-600">正在生成祝福语...</p>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => window.close()}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-medium transition-colors"
          >
            关闭页面
          </button>
        </div>
      </div>
    </div>
  );
}

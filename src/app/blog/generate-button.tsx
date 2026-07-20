'use client';

import { useState } from 'react';

interface GenerateButtonProps {
  onGenerated?: () => void;
}

export function GenerateButton({ onGenerated }: GenerateButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState('');

  const handleGenerate = async () => {
    setIsGenerating(true);
    setMessage('');

    try {
      const response = await fetch('/api/blog/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: 'CMC数学竞赛' })
      });

      const data = await response.json();

      if (data.success) {
        setMessage(`✅ 已生成新文章: ${data.article.title}`);
        setTimeout(() => {
          onGenerated?.();
          setMessage('');
        }, 2000);
      } else {
        setMessage('❌ 生成失败: ' + (data.error || '请检查 AI 环境配置'));
      }
    } catch (error) {
      setMessage('❌ 生成失败，请检查网络连接');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className={`group relative px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
          isGenerating
            ? 'bg-gray-400 text-white cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl'
        }`}
      >
        <span className="flex items-center gap-2">
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              AI 正在创作中...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              AI 帮我写一篇 CMC 文章
            </>
          )}
        </span>
      </button>
      {message && (
        <p className={`mt-4 text-sm font-medium ${
          message.startsWith('✅') ? 'text-green-600' : 'text-red-600'
        }`}>
          {message}
        </p>
      )}
    </div>
  );
}

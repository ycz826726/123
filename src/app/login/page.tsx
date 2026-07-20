'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // 登录/注册成功，立即跳转首页
        window.location.href = '/';
      } else {
        setError(data.error || '操作失败');
      }
    } catch {
      setError('网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E8F4FD] via-[#F0F7FF] to-[#E0F0FE] p-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#DBEAFE]/30 rounded-full blur-3xl" />
      </div>

      {/* Floating Math Symbols */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[10%] text-4xl text-[#2563EB]/10 font-serif animate-float"></div>
        <div className="absolute top-[25%] right-[15%] text-3xl text-[#3B82F6]/10 font-serif animate-float-delay">∑</div>
        <div className="absolute bottom-[20%] left-[20%] text-5xl text-[#2563EB]/8 font-serif animate-float">π</div>
        <div className="absolute bottom-[30%] right-[10%] text-4xl text-[#3B82F6]/10 font-serif animate-float-delay">∞</div>
        <div className="absolute top-[60%] left-[5%] text-3xl text-[#2563EB]/10 font-serif animate-float">√</div>
        <div className="absolute top-[10%] right-[30%] text-2xl text-[#3B82F6]/8 font-serif animate-float-delay">Δ</div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-[0_4px_20px_rgba(37,99,235,0.15)] mb-4">
            <img src="/logo.png" alt="CMC" className="w-10 h-10 rounded-xl object-cover" />
          </div>
          <h1 className="text-2xl font-bold text-[#1D1D1F]">
            全国大学生数学竞赛
          </h1>
          <p className="text-sm text-[#6E6E73] mt-1">模拟练习平台</p>
        </div>

        {/* Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-white/50 p-8">
          {/* Tab Switch */}
          <div className="flex gap-1 p-1 bg-[#F0F5FA] rounded-xl mb-6">
            <button
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isLogin
                  ? 'bg-white text-[#2563EB] shadow-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              登录
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                !isLogin
                  ? 'bg-white text-[#2563EB] shadow-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              注册
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1D1D1F] mb-1.5">
                用户名
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名"
                required
                className="w-full h-11 px-4 rounded-xl border border-[#D2D2D7] bg-white text-sm text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1D1D1F] mb-1.5">
                密码
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                required
                className="w-full h-11 px-4 rounded-xl border border-[#D2D2D7] bg-white text-sm text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-[#FF3B30]/10 border border-[#FF3B30]/20 text-sm text-[#FF3B30]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_2px_12px_rgba(37,99,235,0.3)] hover:shadow-[0_4px_16px_rgba(37,99,235,0.4)]"
            >
              {loading ? '处理中...' : isLogin ? '登录' : '注册'}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-[#6E6E73] hover:text-[#2563EB] transition-colors"
            >
              返回首页
            </Link>
          </div>
        </div>

        {/* Bottom Text */}
        <p className="text-center text-xs text-[#86868B] mt-6">
          登录后即可保存答题记录、查看错题本
        </p>
      </div>
    </div>
  );
}

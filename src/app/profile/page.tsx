'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/navigation';

interface GameRecord {
  id: number;
  userId: number;
  scenario: string;
  finalScore: number;
  result: string;
  playedAt: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: number; username: string } | null>(null);
  const [records, setRecords] = useState<GameRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 获取用户信息
        const userRes = await fetch('/api/auth/me', { credentials: 'include' });
        const userData = await userRes.json();

        if (!userData.user) {
          window.location.href = '/login';
          return;
        }

        setUser(userData.user);

        // 获取答题记录
        const recordsRes = await fetch('/api/game-records', { credentials: 'include' });
        const recordsData = await recordsRes.json();

        if (recordsRes.ok) {
          setRecords(recordsData.records || []);
        }
      } catch (error) {
        console.error('获取数据失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center bg-[#F0F5FA]">
          <div className="text-[#6E6E73]">加载中...</div>
        </div>
      </>
    );
  }

  if (!user) {
    return null;
  }

  // 统计数据
  const totalGames = records.length;
  const passedGames = records.filter(r => r.result === 'passed').length;
  const avgScore = totalGames > 0 
    ? Math.round(records.reduce((sum, r) => sum + r.finalScore, 0) / totalGames) 
    : 0;
  const highScore = totalGames > 0 
    ? Math.max(...records.map(r => r.finalScore)) 
    : 0;

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#F0F5FA] py-8">
        <div className="mx-auto max-w-4xl px-6">
          {/* 用户信息卡片 */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#D2D2D7]/50 p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-2xl font-bold">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-xl font-bold text-[#1D1D1F]">{user.username}</h1>
                  <p className="text-sm text-[#6E6E73]">CMC 模拟练习系统</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-[#6E6E73] hover:text-red-600 transition-colors"
              >
                退出登录
              </button>
            </div>

            {/* 统计数据 */}
            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 rounded-xl bg-[#F0F5FA]">
                <div className="text-2xl font-bold text-[#1D1D1F]">{totalGames}</div>
                <div className="text-xs text-[#6E6E73]">答题次数</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-green-50">
                <div className="text-2xl font-bold text-[#34C759]">{passedGames}</div>
                <div className="text-xs text-[#6E6E73]">通关次数</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-blue-50">
                <div className="text-2xl font-bold text-[#2563EB]">{avgScore}</div>
                <div className="text-xs text-[#6E6E73]">平均分</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-orange-50">
                <div className="text-2xl font-bold text-[#FF9500]">{highScore}</div>
                <div className="text-xs text-[#6E6E73]">最高分</div>
              </div>
            </div>
          </div>

          {/* 答题记录列表 */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#D2D2D7]/50 p-6">
            <h2 className="text-lg font-bold text-[#1D1D1F] mb-4">答题记录</h2>

            {records.length === 0 ? (
              <div className="text-center py-12 text-[#6E6E73]">
                <p>暂无答题记录</p>
                <p className="text-sm mt-2">完成答题后记录将显示在这里</p>
              </div>
            ) : (
              <div className="space-y-3">
                {records.map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-[#F0F5FA] hover:bg-[#E8F0FE] transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-medium text-[#1D1D1F]">{record.scenario}</h3>
                      <p className="text-sm text-[#6E6E73]">
                        {new Date(record.playedAt).toLocaleString('zh-CN')}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#1D1D1F]">{record.finalScore}分</div>
                        <div className={`text-xs font-medium ${record.result === 'passed' ? 'text-[#34C759]' : 'text-[#FF9500]'}`}>
                          {record.result === 'passed' ? '通关' : '失败'}
                        </div>
                      </div>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${record.result === 'passed' ? 'bg-green-100' : 'bg-orange-100'}`}>
                        {record.result === 'passed' ? (
                          <svg className="w-5 h-5 text-[#34C759]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-[#FF9500]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
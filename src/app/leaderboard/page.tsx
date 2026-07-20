'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/navigation';

interface LeaderboardEntry {
  rank: number;
  userId: number;
  username: string;
  score: number;
  playedAt: string;
  scenario: string;
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch('/api/leaderboard');
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setLeaderboard(data.leaderboard || []);
      } catch (error) {
        console.error('获取排行榜失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();

    const interval = setInterval(() => {
      fetchLeaderboard();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const getRankStyle = (rank: number) => {
    if (rank === 1) return 'bg-yellow-100 text-yellow-700';
    if (rank === 2) return 'bg-gray-100 text-gray-600';
    if (rank === 3) return 'bg-orange-100 text-orange-700';
    return 'bg-[#F0F5FA] text-[#6E6E73]';
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return null;
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#F0F5FA] py-8">
        <div className="mx-auto max-w-4xl px-6">
          {/* 标题 */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#1D1D1F]">排行榜</h1>
            <p className="text-[#6E6E73] mt-2">展示最高分前 20 名</p>
          </div>

          {/* 排行榜卡片 */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#D2D2D7]/50 overflow-hidden">
            {loading ? (
              <div className="text-center py-12 text-[#6E6E73]">加载中...</div>
            ) : leaderboard.length === 0 ? (
              <div className="text-center py-12 text-[#6E6E73]">
                <p>暂无排行数据</p>
                <p className="text-sm mt-2">答题后即可上榜</p>
              </div>
            ) : (
              <div>
                {/* 表头 */}
                <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-[#F0F5FA] text-xs font-medium text-[#6E6E73] uppercase tracking-wider">
                  <div className="col-span-1">排名</div>
                  <div className="col-span-4">用户</div>
                  <div className="col-span-3 text-right">最高分</div>
                  <div className="col-span-4 text-right">达成时间</div>
                </div>

                {/* 列表 */}
                <div className="divide-y divide-[#D2D2D7]/50">
                  {leaderboard.map((entry) => (
                    <div
                      key={entry.userId}
                      className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-[#F0F5FA]/50 transition-colors"
                    >
                      {/* 排名 */}
                      <div className="col-span-1">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${getRankStyle(entry.rank)}`}
                        >
                          {getRankIcon(entry.rank) || entry.rank}
                        </span>
                      </div>

                      {/* 用户名 */}
                      <div className="col-span-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#2563EB] flex items-center justify-center text-white font-bold">
                          {entry.username.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-[#1D1D1F]">{entry.username}</span>
                      </div>

                      {/* 最高分 */}
                      <div className="col-span-3 text-right">
                        <span className="text-xl font-bold text-[#2563EB]">{entry.score}</span>
                        <span className="text-sm text-[#6E6E73] ml-1">分</span>
                      </div>

                      {/* 达成时间 */}
                      <div className="col-span-4 text-right text-sm text-[#6E6E73]">
                        {formatDate(entry.playedAt)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 提示 */}
          <p className="text-center text-xs text-[#86868B] mt-6">
            排行榜根据用户历史最高分实时更新
          </p>
        </div>
      </main>
    </>
  );
}
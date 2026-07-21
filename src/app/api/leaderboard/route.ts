import { NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { gameRecords, users } from '@/storage/database/shared/schema';
import { desc, inArray } from 'drizzle-orm';

export async function GET() {
  try {
    const records = await db
      .select({
        id: gameRecords.id,
        userId: gameRecords.userId,
        scenario: gameRecords.scenario,
        finalScore: gameRecords.finalScore,
        result: gameRecords.result,
        playedAt: gameRecords.playedAt,
      })
      .from(gameRecords)
      .orderBy(desc(gameRecords.finalScore));

    if (records.length === 0) {
      return NextResponse.json({ leaderboard: [] });
    }

    const userIds = [...new Set(records.map(r => r.userId))];
    
    const foundUsers = await db
      .select({ id: users.id, username: users.username })
      .from(users)
      .where(inArray(users.id, userIds));

    const userMap = new Map(foundUsers.map(u => [u.id, u.username]));

    const userBestScores = new Map<number, { score: number; playedAt: string; scenario: string }>();
    
    for (const record of records) {
      const existing = userBestScores.get(record.userId);
      if (!existing || record.finalScore > existing.score) {
        userBestScores.set(record.userId, {
          score: record.finalScore,
          playedAt: record.playedAt || '',
          scenario: record.scenario,
        });
      }
    }

    const leaderboard = Array.from(userBestScores.entries())
      .map(([userId, data]) => ({
        userId,
        username: userMap.get(userId) || '未知用户',
        score: data.score,
        playedAt: data.playedAt,
        scenario: data.scenario,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 20)
      .map((item, index) => ({
        rank: index + 1,
        ...item,
      }));

    return NextResponse.json({ leaderboard });
  } catch (error) {
    console.error('获取排行榜错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

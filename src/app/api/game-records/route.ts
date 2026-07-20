import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { gameRecords } from '@/storage/database/shared/schema';
import { eq, desc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const userId = request.cookies.get('user_id')?.value;

    if (!userId) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const records = await db
      .select()
      .from(gameRecords)
      .where(eq(gameRecords.userId, parseInt(userId)))
      .orderBy(desc(gameRecords.playedAt));

    return NextResponse.json({ records });
  } catch (error) {
    console.error('获取答题记录错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = request.cookies.get('user_id')?.value;

    if (!userId) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { scenario, finalScore } = await request.json();

    if (!scenario || finalScore === undefined) {
      return NextResponse.json({ error: '参数不完整' }, { status: 400 });
    }

    const result = finalScore >= 60 ? 'passed' : 'failed';

    const insertedRecords = await db
      .insert(gameRecords)
      .values({
        userId: parseInt(userId),
        scenario,
        finalScore,
        result,
      })
      .returning();

    if (insertedRecords.length === 0) {
      return NextResponse.json({ error: '保存失败' }, { status: 500 });
    }

    return NextResponse.json({ success: true, record: insertedRecords[0] });
  } catch (error) {
    console.error('保存答题记录错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

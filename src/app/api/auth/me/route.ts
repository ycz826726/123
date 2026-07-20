import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { users } from '@/storage/database/shared/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const userId = request.cookies.get('user_id')?.value;

    if (!userId) {
      return NextResponse.json({ user: null });
    }

    const foundUsers = await db
      .select({ id: users.id, username: users.username, createdAt: users.createdAt })
      .from(users)
      .where(eq(users.id, parseInt(userId)))
      .limit(1);

    if (foundUsers.length === 0) {
      return NextResponse.json({ user: null });
    }

    const user = foundUsers[0];

    return NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
      },
    });
  } catch (error) {
    console.error('获取用户信息错误:', error);
    return NextResponse.json({ user: null });
  }
}

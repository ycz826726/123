import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { blogPosts } from '@/storage/database/shared/schema';
import { desc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const posts = await db
      .select({ id: blogPosts.id, title: blogPosts.title, summary: blogPosts.summary, createdAt: blogPosts.createdAt })
      .from(blogPosts)
      .orderBy(desc(blogPosts.createdAt));
    
    return NextResponse.json({ posts });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, summary, content } = body;
    
    if (!title || !content) {
      return NextResponse.json({ error: '标题和内容不能为空' }, { status: 400 });
    }
    
    const insertedPosts = await db
      .insert(blogPosts)
      .values({ title, summary: summary || '', content })
      .returning();
    
    if (insertedPosts.length === 0) {
      return NextResponse.json({ error: '创建失败' }, { status: 500 });
    }
    
    return NextResponse.json({ post: insertedPosts[0] });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { blogPosts as blogPostsTable } from '@/storage/database/shared/schema';
import { blogPosts } from '@/lib/blog-data';
import { eq } from 'drizzle-orm';

export async function POST() {
  const results = [];
  
  for (const post of blogPosts) {
    const existingPosts = await db
      .select({ id: blogPostsTable.id })
      .from(blogPostsTable)
      .where(eq(blogPostsTable.title, post.title))
      .limit(1);
    
    if (existingPosts.length > 0) {
      results.push({ title: post.title, status: '已存在', id: existingPosts[0].id });
      continue;
    }
    
    const insertedPosts = await db
      .insert(blogPostsTable)
      .values({
        title: post.title,
        summary: post.summary,
        content: post.content,
      })
      .returning({ id: blogPostsTable.id });
    
    if (insertedPosts.length === 0) {
      results.push({ title: post.title, status: '失败', error: '插入失败' });
    } else {
      results.push({ title: post.title, status: '成功', id: insertedPosts[0].id });
    }
  }
  
  return NextResponse.json({
    message: '迁移完成',
    results
  });
}

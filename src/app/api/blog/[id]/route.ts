import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { blogPosts } from '@/storage/database/shared/schema';
import { eq } from 'drizzle-orm';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const foundPosts = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.id, parseInt(id, 10)))
      .limit(1);
    
    if (foundPosts.length === 0) {
      return NextResponse.json({ error: '文章不存在' }, { status: 404 });
    }
    
    return NextResponse.json({ post: foundPosts[0] });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await db
      .delete(blogPosts)
      .where(eq(blogPosts.id, parseInt(id, 10)));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

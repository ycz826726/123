import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/drizzle-client';
import { blogPosts } from '@/storage/database/shared/schema';
import { eq } from 'drizzle-orm';

interface BlogPost {
  id: number;
  title: string;
  summary: string;
  content: string;
  createdAt: string;
}

async function getBlogPost(id: number): Promise<BlogPost | null> {
  const foundPosts = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.id, id))
    .limit(1);
  
  if (foundPosts.length === 0) {
    return null;
  }
  
  return foundPosts[0];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function calculateReadTime(content: string): string {
  const words = content.length;
  const minutes = Math.ceil(words / 500);
  return `${minutes} 分钟阅读`;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  
  if (isNaN(postId)) {
    notFound();
  }
  
  const post = await getBlogPost(postId);
  
  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F5FA] via-[#E8F0FE] to-[#F0F5FA] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <Link 
            href="/blog" 
            className="text-blue-600 hover:underline text-sm mb-4 inline-block"
          >
            ← 返回博客列表
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-4 mt-4">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>CMC 学习助手</span>
            <span>·</span>
            <span>{formatDate(post.createdAt)}</span>
            <span>·</span>
            <span>{calculateReadTime(post.content)}</span>
          </div>
        </header>

        <article className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="prose prose-gray max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        <div className="mt-8 text-center">
          <Link href="/blog" className="text-blue-600 hover:underline">
            返回博客列表
          </Link>
        </div>
      </div>
    </div>
  );
}

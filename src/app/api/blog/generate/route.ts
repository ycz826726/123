import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { blogPosts } from '@/storage/database/shared/schema';

type Message = { role: 'system' | 'user' | 'assistant'; content: string };

const generateMockArticle = () => {
  const topics = [
    {
      title: 'CMC 竞赛备考秘籍：从零基础到获奖',
      summary: '分享我的 CMC 竞赛备考经验，帮你快速入门高等数学竞赛！',
      content: `## 为什么要参加 CMC？

全国大学生高等数学竞赛（CMC）是国内最高水平的数学竞赛之一，参加 CMC 不仅可以锻炼数学思维，还能为简历加分。

## 备考阶段

### 第一阶段：基础夯实（1-2个月）
- 系统复习高等数学教材
- 重点掌握极限、微分、积分等核心概念
- 做课后习题巩固

### 第二阶段：专题突破（1个月）
- 针对竞赛题型进行专项训练
- 学习竞赛常用技巧和方法
- 刷历年真题

### 第三阶段：模拟冲刺（2周）
- 参加模拟考试
- 查漏补缺
- 调整心态

## 必备资料

1. **教材**：高等数学（同济版）
2. **习题集**：吉米多维奇习题集
3. **真题**：历年 CMC 真题解析
4. **网课**：B站优秀数学竞赛视频

## 考试技巧

- 先易后难，合理分配时间
- 注意书写规范，步骤清晰
- 检查计算，避免低级错误

## 总结

CMC 竞赛不仅是一场考试，更是一次提升数学素养的旅程。祝大家都能取得好成绩！🚀`
    },
    {
      title: '微积分学习心得：如何攻克高等数学的难关',
      summary: '分享我在学习微积分过程中的心得体会和实用技巧',
      content: `## 微积分的魅力

微积分是高等数学的核心，它不仅是一门学科，更是一种思维方式。掌握微积分，你将拥有解决实际问题的强大工具。

## 学习方法

### 理解概念比做题更重要

不要急于做题，先花时间理解极限、导数、积分的本质含义。

### 多画图，直观理解

几何图形能帮助你直观理解微积分概念，比如导数的几何意义是切线斜率。

### 做笔记，建立知识体系

整理公式、定理和解题方法，形成自己的知识网络。

## 常见误区

❌ **只背公式不理解**：公式是工具，理解背后的原理才能灵活运用

❌ **题海战术**：精做一道题比泛做十道题更有收获

❌ **忽视证明**：定理的证明过程能帮助你深刻理解

## 推荐资源

- **教材**：《微积分》（James Stewart）
- **网课**：MIT 单变量微积分公开课
- **工具**：Desmos 图形计算器

## 结语

学习微积分需要耐心和坚持，但当你豁然开朗的那一刻，一切努力都值得！💡`
    },
    {
      title: '数学竞赛中的那些有趣定理',
      summary: '介绍数学竞赛中一些有趣的定理，让你感受数学的魅力',
      content: `## 数学之美

数学不仅仅是枯燥的计算，它蕴含着无穷的魅力和惊喜。

## 有趣的定理

### 1. 中值定理家族

罗尔定理、拉格朗日中值定理、柯西中值定理，它们是微积分的基石。

**拉格朗日中值定理**：如果函数 f(x) 在 [a,b] 上连续，在 (a,b) 内可导，则存在 ξ ∈ (a,b)，使得 f'(ξ) = (f(b)-f(a))/(b-a)

### 2. 泰勒展开

用多项式逼近任意函数，数学中的"以直代曲"思想。

### 3. 格林公式

将平面区域上的二重积分转化为边界曲线的曲线积分，太神奇了！

### 4. 高斯公式

三维空间中的格林公式，揭示了散度与通量的关系。

## 定理背后的故事

每个定理都有它的发现者和历史背景，了解这些故事能让学习更有趣。

## 数学竞赛小贴士

- 记住常见的不等式：柯西不等式、均值不等式、排序不等式
- 掌握常用的变换技巧：变量替换、分部积分
- 多积累经典例题，建立解题思路库

## 最后

数学是一门需要不断探索的学科，保持好奇心，你会发现更多精彩！🎯`
    }
  ];
  
  return topics[Math.floor(Math.random() * topics.length)];
};

export async function POST(request: NextRequest) {
  try {
    try {
      const { LLMClient, Config, HeaderUtils } = await import('coze-coding-dev-sdk');
      const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
      const config = new Config();
      const client = new LLMClient(config, customHeaders);
      
      const systemPrompt = `你是一位风趣幽默的数学学习博主，专注于高等数学竞赛（CMC）相关内容。

请写一篇关于高等数学竞赛或数学学习的文章，要求：
1. 标题吸引人，有趣味性
2. 内容轻松幽默，但知识点准确
3. 字数控制在 300-500 字
4. 使用 Markdown 格式，包含小标题
5. 可以包含一些学习建议或趣味故事

输出格式：
## 标题
[文章标题]

## 摘要
[文章摘要，50字以内]

## 正文
[文章正文内容]`;

      const userMessage = `请写一篇关于全国大学生高等数学竞赛（CMC）的新文章。

主题可以是：
- 竞赛备考经验
- 数学学习技巧
- 有趣的数学概念
- 竞赛趣闻轶事

请发挥创意，写出一篇有趣又有料的文章！`;

      const messages: Message[] = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ];

      const stream = client.stream(messages, {
        model: 'doubao-seed-2-0-mini-260215',
        temperature: 0.8,
      });

      let fullContent = '';
      for await (const chunk of stream) {
        if (chunk.content) {
          fullContent += chunk.content;
        }
      }

      const titleMatch = fullContent.match(/## 标题\s*\n([^\n]+)/);
      const summaryMatch = fullContent.match(/## 摘要\s*\n([^\n]+)/);
      const contentMatch = fullContent.match(/## 正文\s*\n([\s\S]+)/);

      const title = titleMatch ? titleMatch[1].trim() : '无标题';
      const summary = summaryMatch ? summaryMatch[1].trim() : fullContent.substring(0, 100) + '...';
      const content = contentMatch ? contentMatch[1].trim() : fullContent;

      const insertedPosts = await db
        .insert(blogPosts)
        .values({
          title,
          summary,
          content,
        })
        .returning();

      if (insertedPosts.length === 0) {
        return NextResponse.json({ error: '保存失败' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        article: insertedPosts[0]
      });

    } catch (sdkError) {
      console.warn('coze SDK 调用失败，使用降级方案:', sdkError);
      
      const mockArticle = generateMockArticle();
      
      const insertedPosts = await db
        .insert(blogPosts)
        .values({
          title: mockArticle.title,
          summary: mockArticle.summary,
          content: mockArticle.content,
        })
        .returning();

      if (insertedPosts.length === 0) {
        return NextResponse.json({ error: '保存失败' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        article: insertedPosts[0]
      });
    }

  } catch (error) {
    console.error('Generate blog error:', error);
    return NextResponse.json({ error: '生成失败' }, { status: 500 });
  }
}

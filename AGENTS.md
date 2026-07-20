# AGENTS.md

## 项目概览

CMC 全国高等数学竞赛实时模拟练习系统 — 网页版 Demo。

## 技术栈

- Next.js 16 (App Router) + React 19 + TypeScript 5
- shadcn/ui + Tailwind CSS 4
- KaTeX（数学公式渲染）
- 数据存储：localStorage（Demo 无后端数据库）

## 目录结构

```
src/
├── app/
│   ├── page.tsx              # 首页 — 竞赛/练习列表
│   ├── layout.tsx            # 根布局
│   ├── globals.css           # 全局样式
│   ├── exam/[id]/page.tsx    # 答题页（单题/试卷模式、计时、自动保存）
│   ├── result/[id]/page.tsx  # 结果页（成绩、排名、答题详情、解析）
│   ├── wrong-book/page.tsx   # 错题本（含 AI 总结、TTS 朗读、图片总结）
│   ├── practice/page.tsx     # 同类练习（针对错题的专项练习，含 AI 总结、TTS）
│   ├── summary-image/[questionId]/page.tsx  # AI 图片总结页
│   └── api/                  # API 路由
│       ├── analyze-summary/route.ts    # AI 分析学生总结
│       ├── generate-summary-image/route.ts  # AI 生成总结图片
│       ├── generate-text-summary/route.ts   # AI 生成文字总结
│       ├── generate-blessing/route.ts       # AI 生成祝福语
│       └── tts/route.ts                     # TTS 语音合成
├── components/
│   ├── math-renderer.tsx     # KaTeX 公式渲染组件
│   ├── timer.tsx             # 倒计时组件
│   └── navigation.tsx        # 顶部导航
└── lib/
    ├── types.ts              # 类型定义
    ├── data.ts               # 题库数据（15 道题，6 场竞赛/练习）
    ├── similar-questions.ts  # 同类练习题库（每道错题对应 5 道同类题）
    ├── store.ts              # localStorage 存取 + 模拟排行榜
    └── utils.ts              # cn 工具函数
```

## 核心流程

1. 首页选择竞赛/练习 → 进入答题页
2. 答题页支持单题/试卷模式切换，倒计时，题目导航
3. 交卷后自动判分（选择题精确匹配，填空题灵活匹配）
4. 结果页展示成绩、排名、章节分析、每题解析
5. 错题自动收录到错题本
6. 错题本支持 AI 总结（聊天式交互）、TTS 语音朗读、AI 图片总结
7. 同类练习：根据错题自动匹配同章节同类型题目（每道 5 题），支持答题、AI 总结、TTS 朗读

## 开发命令

```bash
pnpm dev          # 开发模式
pnpm build        # 构建
pnpm ts-check     # TypeScript 检查
pnpm lint         # ESLint 检查
```

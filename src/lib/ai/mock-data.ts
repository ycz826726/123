export const generateMockTextSummary = (chapter: string, questions: any[] | undefined) => {
  const questionCount = questions?.length || 1;
  return `## 📌 题目核心

本题（或本组题目）主要考查**${chapter || '高等数学'}**章节的核心知识点。这类题目通常涉及基本概念的理解和公式的灵活应用。

## 🛠️ 解题思路

1. **仔细审题**：明确题目要求，找出关键条件和限制
2. **选择方法**：根据题目类型选择合适的解题方法
3. **分步计算**：按照步骤逐步推导，避免跳跃
4. **验证结果**：检查答案是否合理，是否满足题目条件

## ⚠️ 易错点

- 计算失误：注意符号和运算顺序
- 公式记错：建议多做公式默写练习
- 审题不清：仔细阅读题目要求
- 遗漏条件：注意题目中的隐含条件

## 💡 举一反三

${questionCount > 1 ? '这类题目通常有多种变体形式，掌握核心方法后可以灵活应对不同的出题角度。' : '掌握这道题后，可以尝试类似的题目进行巩固练习，加深对知识点的理解。'}

## 🎯 复习建议

- 针对错题进行专项练习
- 建立错题本，定期复习
- 多做真题，熟悉题型
- 掌握基础概念和公式，提高计算准确性和速度`;
};

export const generateMockAnalysis = (question: string, correctAnswer: string, studentSummary: string) => {
  return `### ✅ 判断：正确

你的总结思路是正确的！以下是一些补充建议：

📝 **补充解析**：
本题主要考查极限计算相关知识。在计算过程中，需要注意以下几点：
1. 正确应用极限运算法则
2. 注意等价无穷小替换的条件
3. 检查分母是否为零的情况

💡 **学习建议**：
- 多做极限计算的练习，熟悉各种解题技巧
- 整理常用的等价无穷小公式
- 建立错题本，定期复习错误类型

希望这些建议对你有帮助！继续加油！🚀`;
};

export const generateMockReview = (questions: any[]) => {
  const chapterMap = new Map<string, any[]>();
  
  questions.forEach(q => {
    const chapter = q.chapter || '未分类';
    if (!chapterMap.has(chapter)) {
      chapterMap.set(chapter, []);
    }
    chapterMap.get(chapter)!.push(q);
  });

  let chapterSection = '';
  chapterMap.forEach((chapterQuestions, chapterName) => {
    chapterSection += `### ${chapterName}\n`;
    chapterSection += `- **考察知识点**：${chapterQuestions.map(q => q.type).join('、')}\n`;
    chapterSection += `- **解题方法**：根据题目类型选择合适的解题思路\n`;
    chapterSection += `- **易错点**：注意计算细节和公式应用\n\n`;
  });

  return `## 📊 整体分析
本次练习共完成 ${questions.length} 道题目。请继续努力，加强薄弱环节的练习。

## 📚 分章节知识点总结
${chapterSection}

## ⚠️ 常见错误分析
- 计算失误：注意符号和运算顺序
- 公式记错：建议多做公式默写练习
- 审题不清：仔细阅读题目要求

## 💡 学习建议
- 针对错题进行专项练习
- 建立错题本，定期复习
- 多做真题，熟悉题型

## 🎯 复习重点
- 掌握基础概念和公式
- 熟悉各种题型的解题方法
- 提高计算准确性和速度
`;
};

export const generateMockBlessing = () => {
  const blessings = [
    '愿你在数学的海洋中乘风破浪，CMC 竞赛旗开得胜！每一道题都是通往梦想的阶梯，加油！',
    '数学是思维的体操，愿你在 CMC 赛场上展现最美的身姿。相信自己，你一定可以！',
    '笔尖划过的是智慧，心中铭记的是坚持。CMC 学子，愿你光芒万丈，不负韶华！',
    '愿公式成为你的铠甲，定理成为你的武器。CMC 竞赛，等你来战！',
  ];
  return blessings[Math.floor(Math.random() * blessings.length)];
};

export const generateMockArticle = () => {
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

export const getMockImageUrl = () => {
  const images = [
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=educational%20mathematics%20infographic%20with%20calculus%20formulas%20and%20mathematical%20symbols%20light%20blue%20white%20background%20minimalist%20clean%20style&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20math%20education%20diagram%20with%20limits%20derivatives%20integrals%20concepts%20professional%20educational%20style&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mathematical%20problem%20solving%20flowchart%20with%20equations%20and%20formulas%20clean%20modern%20design&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=calculus%20concept%20visualization%20with%20graphs%20and%20functions%20educational%20illustration%20blue%20theme&image_size=landscape_16_9',
  ];
  return images[Math.floor(Math.random() * images.length)];
};

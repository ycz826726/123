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

const articleTopics = [
  { prefix: 'CMC 竞赛', subjects: ['备考指南', '答题技巧', '真题解析', '复习计划', '经验分享', '常见误区'] },
  { prefix: '微积分', subjects: ['学习心得', '核心概念', '解题方法', '公式记忆', '难点突破', '应用实例'] },
  { prefix: '高等数学', subjects: ['学习方法', '知识点梳理', '习题推荐', '考试技巧', '思维训练', '趣味数学'] },
  { prefix: '数学竞赛', subjects: ['准备策略', '获奖经验', '心态调整', '时间管理', '资源推荐', '竞赛趣事'] },
  { prefix: '极限与连续', subjects: ['核心考点', '解题技巧', '常见错误', '真题分析', '复习建议', '概念理解'] },
  { prefix: '导数与微分', subjects: ['应用技巧', '计算方法', '中值定理', '单调性分析', '极值问题', '几何意义'] },
  { prefix: '积分学', subjects: ['换元积分', '分部积分', '定积分应用', '反常积分', '重积分', '曲线积分'] },
  { prefix: '级数', subjects: ['敛散性判别', '幂级数展开', '傅里叶级数', '典型例题', '复习重点', '应用场景'] },
];

const contentTemplates = [
  `### ${''}

${''}在数学学习中占据着重要地位，无论是日常学习还是竞赛备考，都是绕不开的核心内容。理解${''}的本质，掌握其解题方法，是提高数学能力的关键一步。

### 学习要点

1. **理解概念**：${''}的核心是要明白其背后的数学思想，而不仅仅是记住公式。多问几个为什么，深入思考概念的本质。

2. **掌握方法**：${''}有多种解题方法，每种方法都有其适用场景。通过大量练习，积累解题经验，学会根据题目特点选择合适的方法。

3. **注重细节**：在计算过程中，要特别注意符号、系数和边界条件，这些往往是出错的地方。养成检查的习惯，避免低级错误。

### 实用技巧

- **数形结合**：借助几何图形理解${''}的意义，往往能事半功倍
- **类比学习**：将${''}与相关概念进行对比，找出异同点
- **错题整理**：建立错题本，分析错误原因，避免重复犯错

### 总结

${''}虽然有一定难度，但只要掌握了正确的学习方法，持之以恒，就一定能够攻克难关。加油！💪`,

  `### ${''}的魅力

${''}是数学中最具魅力的部分之一，它不仅有着严谨的逻辑体系，更蕴含着深刻的数学思想。学习${''}，就像开启一扇通往数学深处的大门。

### 核心知识点

${''}主要包括以下几个方面：

- **基础概念**：理解${''}的定义、性质和基本定理
- **计算方法**：掌握${''}的各种计算技巧和方法
- **应用拓展**：学会运用${''}解决实际问题

### 学习建议

1. **循序渐进**：从基础开始，逐步深入，不要急于求成
2. **多做练习**：通过练习巩固知识，提高解题能力
3. **总结归纳**：定期总结学习内容，形成知识体系

### 竞赛备战

在数学竞赛中，${''}常常是重点考查内容。建议：
- 多做竞赛真题，熟悉题型
- 总结解题套路，提高答题速度
- 关注热点问题，把握考试方向

### 结语

数学学习是一个不断探索的过程，${''}只是其中的一部分。保持好奇心，享受学习的乐趣，你会发现数学的无限精彩！🎯`,

  `### 为什么要学习${''}？

${''}是高等数学的重要组成部分，掌握${''}不仅能提高数学成绩，更能培养逻辑思维能力和问题解决能力。

### 学习方法分享

#### 阶段一：基础入门
- 通读教材，理解基本概念
- 做课后习题，巩固基础知识
- 观看教学视频，加深理解

#### 阶段二：强化训练
- 针对薄弱环节进行专项练习
- 学习解题技巧和方法
- 尝试独立解决较难题目

#### 阶段三：综合提升
- 做模拟试题，检验学习效果
- 参加讨论交流，拓宽思路
- 总结经验教训，不断改进

### 常见问题解答

**Q：${''}太难了，学不会怎么办？**
A：不要灰心，数学学习需要时间和耐心。可以尝试从简单的题目开始，逐步建立信心。

**Q：如何提高解题速度？**
A：熟能生巧。通过大量练习，熟悉各种题型，自然就能提高解题速度。

### 鼓励的话

学习数学就像攀登一座山峰，每一步都不容易，但当你到达山顶时，眼前的风景一定会让你觉得一切都值得。坚持下去，你就是最棒的！🚀`,
];

const adjectives = ['实用的', '有趣的', '全面的', '深入的', '轻松的', '高效的', '系统的', '独特的'];

export const generateMockArticle = () => {
  const topic = articleTopics[Math.floor(Math.random() * articleTopics.length)];
  const subject = topic.subjects[Math.floor(Math.random() * topic.subjects.length)];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  
  const title = `${adjective}${topic.prefix}${subject}`;
  const summary = `分享关于${topic.prefix}的${subject}，帮助你更好地掌握数学知识！`;
  
  const templateIndex = Math.floor(Math.random() * contentTemplates.length);
  let content = contentTemplates[templateIndex];
  
  content = content.replace(/\${''}/g, topic.prefix);
  
  const targetLength = 300 + Math.floor(Math.random() * 200);
  const currentLength = content.length;
  
  if (currentLength < targetLength) {
    const extraParagraphs = [
      '\n\n### 额外建议\n\n学习数学最重要的是保持热情和耐心。遇到困难不要退缩，多思考、多练习，相信你一定能够克服困难，取得进步！',
      '\n\n### 资源推荐\n\n推荐一些学习${topic.prefix}的优质资源：教材推荐同济版高等数学，网课可以观看B站上的数学竞赛系列视频，习题集推荐吉米多维奇习题集。',
      '\n\n### 学习心态\n\n保持积极的学习心态非常重要。数学学习是一个长期的过程，不要因为一时的困难而放弃。相信自己，你一定可以！',
      '\n\n### 实践应用\n\n${topic.prefix}在实际生活中有着广泛的应用，无论是物理、经济还是工程领域，都离不开${topic.prefix}的知识。学好${topic.prefix}，受益无穷！',
    ];
    
    while (content.length < targetLength && extraParagraphs.length > 0) {
      const extra = extraParagraphs.shift()!.replace(/\${topic.prefix}/g, topic.prefix);
      content += extra;
    }
  } else if (currentLength > targetLength + 100) {
    content = content.substring(0, targetLength) + '\n\n...';
  }
  
  return { title, summary, content };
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

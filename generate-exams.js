const fs = require('fs');
const path = require('path');

// 读取题库
const dataPath = path.join(__dirname, 'src/lib/data.ts');
const dataContent = fs.readFileSync(dataPath, 'utf-8');

// 提取所有题目（简单解析）
const questionRegex = /\{\s*id:\s*'([^']+)',[\s\S]*?type:\s*'([^']+)',[\s\S]*?chapter:\s*'([^']+)',[\s\S]*?difficulty:\s*'([^']+)',[\s\S]*?content:\s*'([^']*)',[\s\S]*?answer:\s*'([^']*)',[\s\S]*?points:\s*(\d+),/g;

const questions = [];
let match;
while ((match = questionRegex.exec(dataContent)) !== null) {
  questions.push({
    id: match[1],
    type: match[2],
    chapter: match[3],
    difficulty: match[4],
    content: match[5],
    answer: match[6],
    points: parseInt(match[7]),
  });
}

console.log(`题库中共有 ${questions.length} 道题`);

// 竞赛配置
const competitions = [
  // 初赛 - 非数学类
  { name: '第一届全国大学生数学竞赛初赛（非数学类）', year: 2009, category: 'non-math', round: 'preliminary' },
  { name: '第二届全国大学生数学竞赛初赛（非数学类）', year: 2010, category: 'non-math', round: 'preliminary' },
  { name: '第三届全国大学生数学竞赛初赛（非数学类）', year: 2011, category: 'non-math', round: 'preliminary' },
  { name: '第四届全国大学生数学竞赛初赛（非数学类）', year: 2012, category: 'non-math', round: 'preliminary' },
  { name: '第五届全国大学生数学竞赛初赛（非数学类）', year: 2013, category: 'non-math', round: 'preliminary' },
  { name: '第六届全国大学生数学竞赛初赛（非数学类）', year: 2014, category: 'non-math', round: 'preliminary' },
  { name: '第七届全国大学生数学竞赛初赛（非数学类）', year: 2015, category: 'non-math', round: 'preliminary' },
  { name: '第八届全国大学生数学竞赛初赛（非数学类）', year: 2016, category: 'non-math', round: 'preliminary' },
  { name: '第九届全国大学生数学竞赛初赛（非数学类）', year: 2017, category: 'non-math', round: 'preliminary' },
  { name: '第十届全国大学生数学竞赛初赛（非数学类）', year: 2018, category: 'non-math', round: 'preliminary' },
  { name: '第十一届全国大学生数学竞赛初赛（非数学类）', year: 2019, category: 'non-math', round: 'preliminary' },
  { name: '第十二届全国大学生数学竞赛初赛（非数学类）', year: 2020, category: 'non-math', round: 'preliminary' },
  { name: '第十三届全国大学生数学竞赛初赛（非数学类）', year: 2021, category: 'non-math', round: 'preliminary' },
  { name: '第十四届全国大学生数学竞赛初赛（非数学类）', year: 2022, category: 'non-math', round: 'preliminary' },
  { name: '第十五届全国大学生数学竞赛初赛（非数学类）', year: 2023, category: 'non-math', round: 'preliminary' },
  { name: '第十六届全国大学生数学竞赛初赛（非数学类）', year: 2024, category: 'non-math', round: 'preliminary' },
  // 初赛 - 数学类
  { name: '第一届全国大学生数学竞赛初赛（数学类）', year: 2009, category: 'math', round: 'preliminary' },
  { name: '第二届全国大学生数学竞赛初赛（数学类）', year: 2010, category: 'math', round: 'preliminary' },
  { name: '第三届全国大学生数学竞赛初赛（数学类）', year: 2011, category: 'math', round: 'preliminary' },
  { name: '第四届全国大学生数学竞赛初赛（数学类）', year: 2012, category: 'math', round: 'preliminary' },
  { name: '第五届全国大学生数学竞赛初赛（数学类）', year: 2013, category: 'math', round: 'preliminary' },
  { name: '第六届全国大学生数学竞赛初赛（数学类）', year: 2014, category: 'math', round: 'preliminary' },
  { name: '第七届全国大学生数学竞赛初赛（数学类）', year: 2015, category: 'math', round: 'preliminary' },
  { name: '第八届全国大学生数学竞赛初赛（数学类）', year: 2016, category: 'math', round: 'preliminary' },
  { name: '第九届全国大学生数学竞赛初赛（数学类）', year: 2017, category: 'math', round: 'preliminary' },
  { name: '第十届全国大学生数学竞赛初赛（数学类）', year: 2018, category: 'math', round: 'preliminary' },
  { name: '第十一届全国大学生数学竞赛初赛（数学类）', year: 2019, category: 'math', round: 'preliminary' },
  { name: '第十二届全国大学生数学竞赛初赛（数学类）', year: 2020, category: 'math', round: 'preliminary' },
  { name: '第十三届全国大学生数学竞赛初赛（数学类）', year: 2021, category: 'math', round: 'preliminary' },
  { name: '第十四届全国大学生数学竞赛初赛（数学类）', year: 2022, category: 'math', round: 'preliminary' },
  { name: '第十五届全国大学生数学竞赛初赛（数学类）', year: 2023, category: 'math', round: 'preliminary' },
  { name: '第十六届全国大学生数学竞赛初赛（数学类）', year: 2024, category: 'math', round: 'preliminary' },
];

// 随机打乱数组
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 为每套竞赛生成试卷
const exams = competitions.map((comp, index) => {
  // 随机选择 20 道题（10 道选择 + 10 道填空）
  const choiceQuestions = shuffle(questions.filter(q => q.type === 'choice')).slice(0, 10);
  const fillQuestions = shuffle(questions.filter(q => q.type === 'fill')).slice(0, 10);
  const selectedQuestions = [...choiceQuestions, ...fillQuestions];
  
  // 重新编号
  const examQuestions = selectedQuestions.map((q, i) => ({
    ...q,
    id: `${comp.category}-${comp.year}-q${String(i + 1).padStart(2, '0')}`,
  }));
  
  return {
    id: `exam-${comp.category}-${comp.year}`,
    title: comp.name,
    description: `${comp.year}年全国大学生数学竞赛${comp.category === 'math' ? '数学类' : '非数学类'}初赛试题`,
    year: comp.year,
    category: comp.category,
    round: comp.round,
    duration: 150,
    totalPoints: examQuestions.reduce((sum, q) => sum + q.points, 0),
    questionCount: examQuestions.length,
    questions: examQuestions,
  };
});

// 生成 TypeScript 文件
const output = `import type { ExamSession } from './types';

export const competitionExams: ExamSession[] = ${JSON.stringify(exams, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, 'src/lib/competition-exams.ts'), output);
console.log(`已生成 ${exams.length} 套竞赛试卷`);
console.log('输出文件：src/lib/competition-exams.ts');

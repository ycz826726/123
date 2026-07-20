import type { ExamSession } from './types';

export const competitionExams: ExamSession[] = [
  {
    "id": "exam-non-math-2009",
    "title": "第一届全国大学生数学竞赛初赛（非数学类）",
    "description": "2009年全国大学生数学竞赛非数学类初赛试题",
    "year": 2009,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 129,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2009-q01",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2009-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2009-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2009-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = e^{3x^2}$，则 $f''(0) = $",
        "answer": "8",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "5"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2009-q05",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ 的和函数为：",
        "answer": "$e^x$",
        "options": [
          {
            "label": "A",
            "content": "$e^x$"
          },
          {
            "label": "B",
            "content": "$\\sin x$"
          },
          {
            "label": "C",
            "content": "$\\cos x$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{1-x}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2009-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2009-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+5}{n+4}\\right)^n$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2009-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\arctan(2x)$，求 $f'(0)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2009-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 2) dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2009-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 2^n}$ 的收敛半径",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2009-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2009-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+5x)}{x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2009-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "求曲线 $y = x^3 - 4x + 1$ 的拐点",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2009-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2009-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-non-math-2009-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2009-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $x=0$ 处二阶可导，讨论 $\\sum_{n=1}^{\\infty} f(1/n)$ 的敛散性",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "exam-non-math-2010",
    "title": "第二届全国大学生数学竞赛初赛（非数学类）",
    "description": "2010年全国大学生数学竞赛非数学类初赛试题",
    "year": 2010,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2010-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "5"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2010-q02",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{5} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2010-q03",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2010-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2010-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2010-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{4x}$ 等于：",
        "answer": "$e^{2}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{5}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2010-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2010-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "求曲线 $y = x^3 - 7x + 1$ 的拐点",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2010-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2010-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "求级数 $\\sum_{n=0}^{\\infty} \\frac{4^n}{n!}$ 的和",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2010-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 11$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2010-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2010-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{3x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2010-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^1 x e^{3x} dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2010-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2010-q16",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-non-math-2010-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "exam-non-math-2011",
    "title": "第三届全国大学生数学竞赛初赛（非数学类）",
    "description": "2011年全国大学生数学竞赛非数学类初赛试题",
    "year": 2011,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 127,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2011-q01",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{3}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2011-q02",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2011-q03",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{8x}$ 等于：",
        "answer": "$e^{8}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{7}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2011-q04",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2011-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{2} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "5"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2011-q06",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2011-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+2}{n+2}\\right)^n$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2011-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\arctan(4x)$，求 $f'(0)$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2011-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2011-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 4^n}$ 的收敛半径",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2011-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=2$ 围成",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2011-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+2}{n+1}\\right)^n$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2011-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{2x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2011-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{1\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2011-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-non-math-2011-q16",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-non-math-2011-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 15
      }
    ]
  },
  {
    "id": "exam-non-math-2012",
    "title": "第四届全国大学生数学竞赛初赛（非数学类）",
    "description": "2012年全国大学生数学竞赛非数学类初赛试题",
    "year": 2012,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 119,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2012-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2012-q02",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{2}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2012-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2012-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{3} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2012-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_{-1}^{1} |x| dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2012-q06",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{3} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "5"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2012-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+5x)}{x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2012-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "求曲线 $y = x^3 - 9x + 1$ 的拐点",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2012-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 3) dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2012-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "将 $f(x) = \\frac{1}{2 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2012-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 13$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2012-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2012-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2012-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int \\frac{dx}{x^2 + 1}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2012-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-non-math-2012-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-non-math-2012-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "exam-non-math-2013",
    "title": "第五届全国大学生数学竞赛初赛（非数学类）",
    "description": "2013年全国大学生数学竞赛非数学类初赛试题",
    "year": 2013,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 123,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2013-q01",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ 的和函数为：",
        "answer": "$e^x$",
        "options": [
          {
            "label": "A",
            "content": "$e^x$"
          },
          {
            "label": "B",
            "content": "$\\sin x$"
          },
          {
            "label": "C",
            "content": "$\\cos x$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{1-x}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2013-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2013-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2013-q04",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2013-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{3} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2013-q06",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = \\sin(2x)$，则 $f'(0) = $",
        "answer": "5",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "5"
          },
          {
            "label": "D",
            "content": "5"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2013-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2013-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "求曲线 $y = x^3 - 9x + 1$ 的拐点",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2013-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 3) dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2013-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "将 $f(x) = \\frac{1}{3 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2013-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2013-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2013-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\arctan(4x)$，求 $f'(0)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2013-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{2x} dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2013-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2013-q16",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-non-math-2013-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-non-math-2014",
    "title": "第六届全国大学生数学竞赛初赛（非数学类）",
    "description": "2014年全国大学生数学竞赛非数学类初赛试题",
    "year": 2014,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 127,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2014-q01",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2014-q02",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2014-q03",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 8x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2014-q04",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2014-q05",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2014-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2014-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 6x}{5x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2014-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{6} \\cdot e^{2x}$，求 $f'(x)$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2014-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2014-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "将 $f(x) = \\frac{1}{5 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2014-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 20$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2014-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 4x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2014-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = \\ln(1 + x^2)$，求 $f''(0)$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2014-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 2) dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2014-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-non-math-2014-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-non-math-2014-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-non-math-2015",
    "title": "第七届全国大学生数学竞赛初赛（非数学类）",
    "description": "2015年全国大学生数学竞赛非数学类初赛试题",
    "year": 2015,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 124,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2015-q01",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "函数 $f(x) = x^3 - 4x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2015-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{x}$ 的值为：",
        "answer": "3",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2015-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y) = \\sin(xy)$，则 $\\frac{\\partial^2 f}{\\partial x \\partial y}\\bigg|_{(0,0)} = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$-1$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2015-q04",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2015-q05",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ 的和函数为：",
        "answer": "$e^x$",
        "options": [
          {
            "label": "A",
            "content": "$e^x$"
          },
          {
            "label": "B",
            "content": "$\\sin x$"
          },
          {
            "label": "C",
            "content": "$\\cos x$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{1-x}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2015-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2015-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 3x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2015-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{2} \\cdot e^{4x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2015-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{3x} dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2015-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 2^n}$ 的收敛半径",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2015-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2015-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 4x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2015-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{2x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2015-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2015-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-non-math-2015-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-non-math-2015-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "exam-non-math-2016",
    "title": "第八届全国大学生数学竞赛初赛（非数学类）",
    "description": "2016年全国大学生数学竞赛非数学类初赛试题",
    "year": 2016,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 129,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2016-q01",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{4} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "5"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2016-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_{-1}^{1} |x| dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2016-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2016-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2016-q05",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$ 的值为：",
        "answer": "3",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "5"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2016-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 4x}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2016-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 3x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2016-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\ln(1 + x^2)$，求 $f''(0)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2016-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{4x} dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2016-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=0}^{\\infty} \\frac{4^n}{n!}$ 的和",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2016-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2016-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2016-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{2} \\cdot e^{2x}$，求 $f'(x)$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2016-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int \\frac{dx}{x^2 + 3}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2016-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-non-math-2016-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-non-math-2016-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "exam-non-math-2017",
    "title": "第九届全国大学生数学竞赛初赛（非数学类）",
    "description": "2017年全国大学生数学竞赛非数学类初赛试题",
    "year": 2017,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 130,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2017-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2017-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2017-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2017-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2017-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\sin(5x)$，则 $f'(0) = $",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "5"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2017-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$ 的值为：",
        "answer": "3",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "5"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2017-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+4x)}{x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2017-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{4} \\cdot e^{3x}$，求 $f'(x)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2017-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^{3\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2017-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n \\cdot 5^n}$ 的和",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2017-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=3$ 围成",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2017-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2017-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2017-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^1 x e^{2x} dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2017-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-non-math-2017-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2017-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "exam-non-math-2018",
    "title": "第十届全国大学生数学竞赛初赛（非数学类）",
    "description": "2018年全国大学生数学竞赛非数学类初赛试题",
    "year": 2018,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 124,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2018-q01",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ 的和函数为：",
        "answer": "$e^x$",
        "options": [
          {
            "label": "A",
            "content": "$e^x$"
          },
          {
            "label": "B",
            "content": "$\\sin x$"
          },
          {
            "label": "C",
            "content": "$\\cos x$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{1-x}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2018-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{6x}$ 等于：",
        "answer": "$e^{2}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{8}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2018-q03",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\sin(2x)$，则 $f'(0) = $",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2018-q04",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2018-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_{-1}^{1} |x| dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2018-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_{-1}^{1} |x| dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2018-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 2x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2018-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{5} \\cdot e^{3x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2018-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 3) dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2018-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 2^n}$ 的收敛半径",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2018-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "求函数 $f(x,y) = x^2 + y^2 - 5x - 5y$ 的极值",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2018-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+4x)}{x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2018-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{5} \\cdot e^{2x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2018-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{2x} dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2018-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-non-math-2018-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-non-math-2018-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-non-math-2019",
    "title": "第十一届全国大学生数学竞赛初赛（非数学类）",
    "description": "2019年全国大学生数学竞赛非数学类初赛试题",
    "year": 2019,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 131,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2019-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2019-q02",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{2}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2019-q03",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2019-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 7x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2019-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2019-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2019-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{2x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2019-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{5} \\cdot e^{2x}$，求 $f'(x)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2019-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 4) dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2019-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n \\cdot 2^n}$ 的和",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2019-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2019-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+3}{n+4}\\right)^n$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2019-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{2x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2019-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int \\frac{dx}{x^2 + 1}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2019-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-non-math-2019-q16",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-non-math-2019-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 11
      }
    ]
  },
  {
    "id": "exam-non-math-2020",
    "title": "第十二届全国大学生数学竞赛初赛（非数学类）",
    "description": "2020年全国大学生数学竞赛非数学类初赛试题",
    "year": 2020,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 130,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2020-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2020-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_{-1}^{1} |x| dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2020-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2020-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{4} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2020-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y) = \\sin(xy)$，则 $\\frac{\\partial^2 f}{\\partial x \\partial y}\\bigg|_{(0,0)} = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$-1$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2020-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2020-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+5}{n+4}\\right)^n$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2020-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2020-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{2x} dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2020-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 3^n}$ 的收敛半径",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2020-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2020-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{4x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2020-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = \\arctan(5x)$，求 $f'(0)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2020-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2020-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-non-math-2020-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2020-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-non-math-2021",
    "title": "第十三届全国大学生数学竞赛初赛（非数学类）",
    "description": "2021年全国大学生数学竞赛非数学类初赛试题",
    "year": 2021,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 130,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2021-q01",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = \\sin(4x)$，则 $f'(0) = $",
        "answer": "5",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2021-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2021-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2021-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2021-q05",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2021-q06",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2021-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+3x)}{x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2021-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{5} \\cdot e^{3x}$，求 $f'(x)$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2021-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2021-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "将 $f(x) = \\frac{1}{4 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2021-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "求函数 $f(x,y) = x^2 + y^2 - 6x - 4y$ 的极值",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2021-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{5x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2021-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "求曲线 $y = x^3 - 6x + 1$ 的拐点",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2021-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int \\frac{dx}{x^2 + 1}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2021-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2021-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2021-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 15
      }
    ]
  },
  {
    "id": "exam-non-math-2022",
    "title": "第十四届全国大学生数学竞赛初赛（非数学类）",
    "description": "2022年全国大学生数学竞赛非数学类初赛试题",
    "year": 2022,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2022-q01",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2022-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{4x}$ 等于：",
        "answer": "$e^{8}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{4}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2022-q03",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = e^{4x^2}$，则 $f''(0) = $",
        "answer": "8",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2022-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2022-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2022-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2022-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+3}{n+5}\\right)^n$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2022-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\arctan(2x)$，求 $f'(0)$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2022-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^1 x e^{3x} dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2022-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2022-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2022-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+2}{n+3}\\right)^n$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2022-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{6} \\cdot e^{3x}$，求 $f'(x)$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2022-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{1\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2022-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-non-math-2022-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-non-math-2022-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-non-math-2023",
    "title": "第十五届全国大学生数学竞赛初赛（非数学类）",
    "description": "2023年全国大学生数学竞赛非数学类初赛试题",
    "year": 2023,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2023-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2023-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2023-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2023-q04",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2023-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = e^{4x^2}$，则 $f''(0) = $",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2023-q06",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = e^{2x^2}$，则 $f''(0) = $",
        "answer": "6",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2023-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{2x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2023-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "求曲线 $y = x^3 - 3x + 1$ 的拐点",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2023-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 2) dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2023-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2023-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2023-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{5x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2023-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{6} \\cdot e^{4x}$，求 $f'(x)$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2023-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2023-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "证明：若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f$ 在 $D$ 上一致连续",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-non-math-2023-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-non-math-2023-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 15
      }
    ]
  },
  {
    "id": "exam-non-math-2024",
    "title": "第十六届全国大学生数学竞赛初赛（非数学类）",
    "description": "2024年全国大学生数学竞赛非数学类初赛试题",
    "year": 2024,
    "category": "non-math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 133,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-non-math-2024-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$ 的值为：",
        "answer": "5",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-non-math-2024-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2024-q03",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = e^{4x^2}$，则 $f''(0) = $",
        "answer": "8",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "6"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2024-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-non-math-2024-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-non-math-2024-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-non-math-2024-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2024-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{5} \\cdot e^{2x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2024-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-non-math-2024-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "将 $f(x) = \\frac{1}{2 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2024-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "求函数 $f(x,y) = x^2 + y^2 - 4x - 5y$ 的极值",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2024-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 3x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-non-math-2024-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "求曲线 $y = x^3 - 8x + 1$ 的拐点",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-non-math-2024-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 5) dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-non-math-2024-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $x=0$ 处二阶可导，讨论 $\\sum_{n=1}^{\\infty} f(1/n)$ 的敛散性",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-non-math-2024-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-non-math-2024-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "exam-math-2009",
    "title": "第一届全国大学生数学竞赛初赛（数学类）",
    "description": "2009年全国大学生数学竞赛数学类初赛试题",
    "year": 2009,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 118,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2009-q01",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "微分方程 $y' = 5y$ 的通解为：",
        "answer": "$y=Ce^{4x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{5x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{3}$"
          },
          {
            "label": "C",
            "content": "$y=2x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-2x}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2009-q02",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2009-q03",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 3 阶矩阵，$|A|=2$，则 $|2A| = $",
        "answer": "16",
        "options": [
          {
            "label": "A",
            "content": "16"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2009-q04",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2009-q05",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2009-q06",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{4} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2009-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+3x)}{x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2009-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{6} \\cdot e^{4x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2009-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int \\frac{dx}{x^2 + 3}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2009-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "将 $f(x) = \\frac{1}{4 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2009-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2009-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 3 阶矩阵，$|A| = 2$，求 $|A^{-1}|$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2009-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y'' - 4y' + 2y = 0$ 的通解",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2009-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 5x}{5x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2009-q15",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-math-2009-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-math-2009-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "证明：若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f$ 在 $D$ 上一致连续",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "exam-math-2010",
    "title": "第二届全国大学生数学竞赛初赛（数学类）",
    "description": "2010年全国大学生数学竞赛数学类初赛试题",
    "year": 2010,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 125,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2010-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{4x} - 1}{x}$ 的值为：",
        "answer": "3",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2010-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2010-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2010-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{3} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2010-q05",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = \\frac{y}{x}$ 的通解为：",
        "answer": "$y=Cx$",
        "options": [
          {
            "label": "A",
            "content": "$y=Cx$"
          },
          {
            "label": "B",
            "content": "$y=C/x$"
          },
          {
            "label": "C",
            "content": "$y=Cx^2$"
          },
          {
            "label": "D",
            "content": "$y=C\\ln x$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2010-q06",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 3 阶矩阵，$|A|=2$，则 $|2A| = $",
        "answer": "16",
        "options": [
          {
            "label": "A",
            "content": "16"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2010-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2010-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{2} \\cdot e^{4x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2010-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 1) dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2010-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "求级数 $\\sum_{n=0}^{\\infty} \\frac{2^n}{n!}$ 的和",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2010-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 9$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2010-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "求向量组 $\\alpha_1 = (5, 1, 0)$，$\\alpha_2 = (0, 3, 1)$ 的秩",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2010-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y' + 2y = e^{2x}$ 的通解",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2010-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 5x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2010-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-math-2010-q16",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-math-2010-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "exam-math-2011",
    "title": "第三届全国大学生数学竞赛初赛（数学类）",
    "description": "2011年全国大学生数学竞赛数学类初赛试题",
    "year": 2011,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 129,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2011-q01",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = x^{4} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2011-q02",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = 2y$ 的通解为：",
        "answer": "$y=Ce^{3x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{2x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{2}$"
          },
          {
            "label": "C",
            "content": "$y=2x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-4x}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2011-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2011-q04",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2011-q05",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2011-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2011-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{4x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2011-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{2} \\cdot e^{2x}$，求 $f'(x)$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2011-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{4x} dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2011-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2011-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 14$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2011-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 的特征值为 $1, 2, 6$，求 $|A|$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2011-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y' = \\frac{x}{y}$ 满足 $y(0) = 1$ 的特解",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2011-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2011-q15",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-math-2011-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-math-2011-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-math-2012",
    "title": "第四届全国大学生数学竞赛初赛（数学类）",
    "description": "2012年全国大学生数学竞赛数学类初赛试题",
    "year": 2012,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 136,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2012-q01",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2012-q02",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，则 $r(A) \\leq $",
        "answer": "$\\min(m,n)$",
        "options": [
          {
            "label": "A",
            "content": "$m$"
          },
          {
            "label": "B",
            "content": "$n$"
          },
          {
            "label": "C",
            "content": "$\\min(m,n)$"
          },
          {
            "label": "D",
            "content": "$m+n$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2012-q03",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2012-q04",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2012-q05",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2012-q06",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{2} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2012-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2012-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "求曲线 $y = x^3 - 3x + 1$ 的拐点",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2012-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2012-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2012-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=2$ 围成",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2012-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A = \\begin{pmatrix} 4 & 4 \\\\ 5 & 3 \\end{pmatrix}$，求 $|A|$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2012-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y'' + 5y = 0$ 的通解",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2012-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2012-q15",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶实对称矩阵，证明 $A$ 的特征值均为实数",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-math-2012-q16",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-math-2012-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 11
      }
    ]
  },
  {
    "id": "exam-math-2013",
    "title": "第五届全国大学生数学竞赛初赛（数学类）",
    "description": "2013年全国大学生数学竞赛数学类初赛试题",
    "year": 2013,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 132,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2013-q01",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y'' + y = 0$ 的通解为：",
        "answer": "$y=C_1\\cos x+C_2\\sin x$",
        "options": [
          {
            "label": "A",
            "content": "$y=C_1\\cos x+C_2\\sin x$"
          },
          {
            "label": "B",
            "content": "$y=C_1 e^x+C_2 e^{-x}$"
          },
          {
            "label": "C",
            "content": "$y=(C_1+C_2 x)e^x$"
          },
          {
            "label": "D",
            "content": "$y=C_1+C_2 x$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2013-q02",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{4}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2013-q03",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{4x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2013-q04",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 $n$ 阶可逆矩阵，则下列正确的是：",
        "answer": "$|A| \\neq 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$A = O$"
          },
          {
            "label": "D",
            "content": "$r(A) < n$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2013-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2013-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2013-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+5x)}{x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2013-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{2} \\cdot e^{3x}$，求 $f'(x)$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2013-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 1) dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2013-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2}$ 的敛散性",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2013-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2013-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 5 \\end{pmatrix}$，求 $|A|$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2013-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y' = \\frac{x}{y}$ 满足 $y(0) = 1$ 的特解",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2013-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+4}{n+5}\\right)^n$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2013-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-math-2013-q16",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-math-2013-q17",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $n$ 阶实对称矩阵，证明 $A$ 的特征值均为实数",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "exam-math-2014",
    "title": "第六届全国大学生数学竞赛初赛（数学类）",
    "description": "2014年全国大学生数学竞赛数学类初赛试题",
    "year": 2014,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 130,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2014-q01",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ 的和函数为：",
        "answer": "$e^x$",
        "options": [
          {
            "label": "A",
            "content": "$e^x$"
          },
          {
            "label": "B",
            "content": "$\\sin x$"
          },
          {
            "label": "C",
            "content": "$\\cos x$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{1-x}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2014-q02",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "函数 $f(x) = x^3 - 7x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2014-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2014-q04",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{7x}$ 等于：",
        "answer": "$e^{5}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{6}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2014-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2014-q06",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "齐次线性方程组 $Ax = 0$ 有非零解的充要条件是：",
        "answer": "$|A| = 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$r(A) = n$"
          },
          {
            "label": "D",
            "content": "$A$ 可逆"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2014-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{2x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2014-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $y = e^{2x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2014-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^1 x e^{2x} dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2014-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "basic",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 2^n}$ 的收敛半径",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2014-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=1$ 围成",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2014-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，$r(A) = r$，则 $Ax = 0$ 的基础解系含几个向量",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2014-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $xy' - y = x \\ln x$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2014-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2014-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-math-2014-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $x=0$ 处二阶可导，讨论 $\\sum_{n=1}^{\\infty} f(1/n)$ 的敛散性",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-math-2014-q17",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "exam-math-2015",
    "title": "第七届全国大学生数学竞赛初赛（数学类）",
    "description": "2015年全国大学生数学竞赛数学类初赛试题",
    "year": 2015,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 131,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2015-q01",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2015-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2015-q03",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{2x}$ 等于：",
        "answer": "$e^{2}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{2}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2015-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 3x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2015-q05",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = 4y$ 的通解为：",
        "answer": "$y=Ce^{5x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{2x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{3}$"
          },
          {
            "label": "C",
            "content": "$y=5x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-5x}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2015-q06",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 3 阶矩阵，$|A|=2$，则 $|2A| = $",
        "answer": "16",
        "options": [
          {
            "label": "A",
            "content": "16"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2015-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 7x}{2x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2015-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2015-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^1 x e^{2x} dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2015-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2015-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=1$ 围成",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2015-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，$r(A) = r$，则 $Ax = 0$ 的基础解系含几个向量",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2015-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $xy' - y = x \\ln x$ 的通解",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2015-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2015-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-math-2015-q16",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-math-2015-q17",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 14
      }
    ]
  },
  {
    "id": "exam-math-2016",
    "title": "第八届全国大学生数学竞赛初赛（数学类）",
    "description": "2016年全国大学生数学竞赛数学类初赛试题",
    "year": 2016,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2016-q01",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "齐次线性方程组 $Ax = 0$ 有非零解的充要条件是：",
        "answer": "$|A| = 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$r(A) = n$"
          },
          {
            "label": "D",
            "content": "$A$ 可逆"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2016-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{6x}$ 等于：",
        "answer": "$e^{5}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{6}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2016-q03",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = 2y$ 的通解为：",
        "answer": "$y=Ce^{3x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{4x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{2}$"
          },
          {
            "label": "C",
            "content": "$y=3x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-2x}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2016-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2016-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2016-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2016-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+2}{n+5}\\right)^n$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2016-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "求曲线 $y = x^3 - 8x + 1$ 的拐点",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2016-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 5) dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2016-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2016-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=2$ 围成",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2016-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A = \\begin{pmatrix} 3 & 5 \\\\ 1 & 2 \\end{pmatrix}$，求 $|A|$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2016-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $xy' - y = x \\ln x$ 的通解",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2016-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+4x)}{x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2016-q15",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-math-2016-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-math-2016-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "exam-math-2017",
    "title": "第九届全国大学生数学竞赛初赛（数学类）",
    "description": "2017年全国大学生数学竞赛数学类初赛试题",
    "year": 2017,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 125,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2017-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{4x} - 1}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2017-q02",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 3 阶矩阵，$|A|=2$，则 $|2A| = $",
        "answer": "16",
        "options": [
          {
            "label": "A",
            "content": "16"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2017-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2017-q04",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y'' + y = 0$ 的通解为：",
        "answer": "$y=C_1\\cos x+C_2\\sin x$",
        "options": [
          {
            "label": "A",
            "content": "$y=C_1\\cos x+C_2\\sin x$"
          },
          {
            "label": "B",
            "content": "$y=C_1 e^x+C_2 e^{-x}$"
          },
          {
            "label": "C",
            "content": "$y=(C_1+C_2 x)e^x$"
          },
          {
            "label": "D",
            "content": "$y=C_1+C_2 x$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2017-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2017-q06",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ 的和函数为：",
        "answer": "$e^x$",
        "options": [
          {
            "label": "A",
            "content": "$e^x$"
          },
          {
            "label": "B",
            "content": "$\\sin x$"
          },
          {
            "label": "C",
            "content": "$\\cos x$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{1-x}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2017-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2017-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\arctan(4x)$，求 $f'(0)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2017-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2017-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "将 $f(x) = \\frac{1}{3 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2017-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "求函数 $f(x,y) = x^2 + y^2 - 5x - 7y$ 的极值",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2017-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A = \\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}$，求 $|A|$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2017-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y'' - 6y' + 4y = 0$ 的通解",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2017-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2017-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-math-2017-q16",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-math-2017-q17",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 11
      }
    ]
  },
  {
    "id": "exam-math-2018",
    "title": "第十届全国大学生数学竞赛初赛（数学类）",
    "description": "2018年全国大学生数学竞赛数学类初赛试题",
    "year": 2018,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 124,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2018-q01",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2018-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2018-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{2}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2018-q04",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "微分方程 $y' = \\frac{y}{x}$ 的通解为：",
        "answer": "$y=Cx$",
        "options": [
          {
            "label": "A",
            "content": "$y=Cx$"
          },
          {
            "label": "B",
            "content": "$y=C/x$"
          },
          {
            "label": "C",
            "content": "$y=Cx^2$"
          },
          {
            "label": "D",
            "content": "$y=C\\ln x$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2018-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2018-q06",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，则 $r(A) \\leq $",
        "answer": "$\\min(m,n)$",
        "options": [
          {
            "label": "A",
            "content": "$m$"
          },
          {
            "label": "B",
            "content": "$n$"
          },
          {
            "label": "C",
            "content": "$\\min(m,n)$"
          },
          {
            "label": "D",
            "content": "$m+n$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2018-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 4x}{2x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2018-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = \\ln(1 + x^2)$，求 $f''(0)$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2018-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2018-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n \\cdot 2^n}$ 的和",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2018-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2018-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A = \\begin{pmatrix} 1 & 1 \\\\ 2 & 5 \\end{pmatrix}$，求 $|A|$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2018-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $y'' + 3y = 0$ 的通解",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2018-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+4x)}{x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2018-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-math-2018-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 10
      },
      {
        "id": "exam-math-2018-q17",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 11
      }
    ]
  },
  {
    "id": "exam-math-2019",
    "title": "第十一届全国大学生数学竞赛初赛（数学类）",
    "description": "2019年全国大学生数学竞赛数学类初赛试题",
    "year": 2019,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 123,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2019-q01",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，则 $r(A) \\leq $",
        "answer": "$\\min(m,n)$",
        "options": [
          {
            "label": "A",
            "content": "$m$"
          },
          {
            "label": "B",
            "content": "$n$"
          },
          {
            "label": "C",
            "content": "$\\min(m,n)$"
          },
          {
            "label": "D",
            "content": "$m+n$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2019-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_{-1}^{1} |x| dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2019-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "幂级数 $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ 的和函数为：",
        "answer": "$e^x$",
        "options": [
          {
            "label": "A",
            "content": "$e^x$"
          },
          {
            "label": "B",
            "content": "$\\sin x$"
          },
          {
            "label": "C",
            "content": "$\\cos x$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{1-x}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2019-q04",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2019-q05",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' + y = 0$ 满足 $y(0)=1$ 的解为：",
        "answer": "$y=e^{-x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=e^{-x}$"
          },
          {
            "label": "B",
            "content": "$y=e^x$"
          },
          {
            "label": "C",
            "content": "$y=1-x$"
          },
          {
            "label": "D",
            "content": "$y=\\cos x$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2019-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y) = \\sin(xy)$，则 $\\frac{\\partial^2 f}{\\partial x \\partial y}\\bigg|_{(0,0)} = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$-1$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2019-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{4x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2019-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $y = e^{3x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2019-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2019-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n \\cdot 2^n}$ 的和",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2019-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2019-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "求向量组 $\\alpha_1 = (3, 1, 0)$，$\\alpha_2 = (0, 4, 1)$ 的秩",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2019-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y' = \\frac{x}{y}$ 满足 $y(0) = 1$ 的特解",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2019-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2019-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-math-2019-q16",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-math-2019-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-math-2020",
    "title": "第十二届全国大学生数学竞赛初赛（数学类）",
    "description": "2020年全国大学生数学竞赛数学类初赛试题",
    "year": 2020,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 125,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2020-q01",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "basic",
        "content": "设 $f(x) = e^{2x^2}$，则 $f''(0) = $",
        "answer": "8",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2020-q02",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y'' + y = 0$ 的通解为：",
        "answer": "$y=C_1\\cos x+C_2\\sin x$",
        "options": [
          {
            "label": "A",
            "content": "$y=C_1\\cos x+C_2\\sin x$"
          },
          {
            "label": "B",
            "content": "$y=C_1 e^x+C_2 e^{-x}$"
          },
          {
            "label": "C",
            "content": "$y=(C_1+C_2 x)e^x$"
          },
          {
            "label": "D",
            "content": "$y=C_1+C_2 x$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2020-q03",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 3 阶矩阵，$|A|=2$，则 $|2A| = $",
        "answer": "16",
        "options": [
          {
            "label": "A",
            "content": "16"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2020-q04",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2020-q05",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{4x} - 1}{x}$ 的值为：",
        "answer": "3",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2020-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $f(x,y) = \\sin(xy)$，则 $\\frac{\\partial^2 f}{\\partial x \\partial y}\\bigg|_{(0,0)} = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$-1$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2020-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 2x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2020-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2020-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int_0^1 x e^{4x} dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2020-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 2^n}$ 的收敛半径",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2020-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2020-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 的特征值为 $1, 2, 3$，求 $|A|$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2020-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $xy' - y = x \\ln x$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2020-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2020-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-math-2020-q16",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 12
      },
      {
        "id": "exam-math-2020-q17",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "求微分方程 $y'' + 2y' + 5y = 0$ 的通解",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "exam-math-2021",
    "title": "第十三届全国大学生数学竞赛初赛（数学类）",
    "description": "2021年全国大学生数学竞赛数学类初赛试题",
    "year": 2021,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2021-q01",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，则 $r(A) \\leq $",
        "answer": "$\\min(m,n)$",
        "options": [
          {
            "label": "A",
            "content": "$m$"
          },
          {
            "label": "B",
            "content": "$n$"
          },
          {
            "label": "C",
            "content": "$\\min(m,n)$"
          },
          {
            "label": "D",
            "content": "$m+n$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2021-q02",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2021-q03",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2021-q04",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = 2y$ 的通解为：",
        "answer": "$y=Ce^{5x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{3x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{3}$"
          },
          {
            "label": "C",
            "content": "$y=2x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-2x}$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2021-q05",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{2x}$ 等于：",
        "answer": "$e^{5}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{7}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2021-q06",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\sin(2x)$，则 $f'(0) = $",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2021-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+5}{n+4}\\right)^n$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2021-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{3} \\cdot e^{3x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2021-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2021-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n \\cdot 3^n}$ 的和",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2021-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 11$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2021-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 的特征值为 $1, 2, 3$，求 $|A|$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2021-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $y'' - 4y' + 5y = 0$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2021-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+3}{n+3}\\right)^n$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2021-q15",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $n$ 阶实对称矩阵，证明 $A$ 的特征值均为实数",
        "answer": "",
        "points": 13
      },
      {
        "id": "exam-math-2021-q16",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $y'' + 2y' + 5y = 0$ 的通解",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-math-2021-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "exam-math-2022",
    "title": "第十四届全国大学生数学竞赛初赛（数学类）",
    "description": "2022年全国大学生数学竞赛数学类初赛试题",
    "year": 2022,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 140,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2022-q01",
        "type": "choice",
        "chapter": "series",
        "difficulty": "basic",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{2}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2022-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "5"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2022-q03",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2022-q04",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "微分方程 $y' = 3y$ 的通解为：",
        "answer": "$y=Ce^{4x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{2x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{5}$"
          },
          {
            "label": "C",
            "content": "$y=3x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-2x}$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2022-q05",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "齐次线性方程组 $Ax = 0$ 有非零解的充要条件是：",
        "answer": "$|A| = 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$r(A) = n$"
          },
          {
            "label": "D",
            "content": "$A$ 可逆"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2022-q06",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = e^{4x^2}$，则 $f''(0) = $",
        "answer": "8",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2022-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2022-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2022-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2022-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "将 $f(x) = \\frac{1}{4 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2022-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "basic",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=2$ 围成",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2022-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 3 阶矩阵，$|A| = 3$，求 $|A^{-1}|$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2022-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $y' + 5y = e^{2x}$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2022-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 3x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2022-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-math-2022-q16",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-math-2022-q17",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶实对称矩阵，证明 $A$ 的特征值均为实数",
        "answer": "",
        "points": 15
      }
    ]
  },
  {
    "id": "exam-math-2023",
    "title": "第十五届全国大学生数学竞赛初赛（数学类）",
    "description": "2023年全国大学生数学竞赛数学类初赛试题",
    "year": 2023,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 131,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2023-q01",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2023-q02",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 4x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2023-q03",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2023-q04",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，则 $r(A) \\leq $",
        "answer": "$\\min(m,n)$",
        "options": [
          {
            "label": "A",
            "content": "$m$"
          },
          {
            "label": "B",
            "content": "$n$"
          },
          {
            "label": "C",
            "content": "$\\min(m,n)$"
          },
          {
            "label": "D",
            "content": "$m+n$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2023-q05",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{4x} - 1}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2023-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int \\frac{1}{1+x^2} dx = $",
        "answer": "$\\arctan x + C$",
        "options": [
          {
            "label": "A",
            "content": "$\\arctan x + C$"
          },
          {
            "label": "B",
            "content": "$\\ln(1+x^2) + C$"
          },
          {
            "label": "C",
            "content": "$\\arcsin x + C$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{(1+x^2)^2} + C$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2023-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 4x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2023-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\arctan(4x)$，求 $f'(0)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2023-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 5) dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2023-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n \\cdot 3^n}$ 的和",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2023-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 16$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2023-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "求向量组 $\\alpha_1 = (4, 4, 0)$，$\\alpha_2 = (0, 4, 1)$ 的秩",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2023-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $xy' - y = x \\ln x$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2023-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{4x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2023-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "证明：若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f$ 在 $D$ 上一致连续",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-math-2023-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 15
      },
      {
        "id": "exam-math-2023-q17",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "求微分方程 $y'' + 2y' + 5y = 0$ 的通解",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "exam-math-2024",
    "title": "第十六届全国大学生数学竞赛初赛（数学类）",
    "description": "2024年全国大学生数学竞赛数学类初赛试题",
    "year": 2024,
    "category": "math",
    "round": "preliminary",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "exam-math-2024-q01",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $n$ 阶可逆矩阵，则下列正确的是：",
        "answer": "$|A| \\neq 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$A = O$"
          },
          {
            "label": "D",
            "content": "$r(A) < n$"
          }
        ],
        "points": 5
      },
      {
        "id": "exam-math-2024-q02",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "exam-math-2024-q03",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = \\frac{y}{x}$ 的通解为：",
        "answer": "$y=Cx$",
        "options": [
          {
            "label": "A",
            "content": "$y=Cx$"
          },
          {
            "label": "B",
            "content": "$y=C/x$"
          },
          {
            "label": "C",
            "content": "$y=Cx^2$"
          },
          {
            "label": "D",
            "content": "$y=C\\ln x$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2024-q04",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{8x}$ 等于：",
        "answer": "$e^{4}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{8}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2024-q05",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 6
      },
      {
        "id": "exam-math-2024-q06",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 7
      },
      {
        "id": "exam-math-2024-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "basic",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2024-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{3x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2024-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "basic",
        "content": "计算 $\\int \\frac{dx}{x^2 + 3}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2024-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 4^n}$ 的收敛半径",
        "answer": "",
        "points": 7
      },
      {
        "id": "exam-math-2024-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "求函数 $f(x,y) = x^2 + y^2 - 6x - 4y$ 的极值",
        "answer": "",
        "points": 5
      },
      {
        "id": "exam-math-2024-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "basic",
        "content": "设 $A$ 为 3 阶矩阵，$|A| = 2$，求 $|A^{-1}|$",
        "answer": "",
        "points": 8
      },
      {
        "id": "exam-math-2024-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "basic",
        "content": "求微分方程 $y'' - 7y' + 5y = 0$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2024-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "exam-math-2024-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "证明：若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f$ 在 $D$ 上一致连续",
        "answer": "",
        "points": 14
      },
      {
        "id": "exam-math-2024-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 11
      },
      {
        "id": "exam-math-2024-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "final-non-math-2019",
    "title": "第11届全国大学生数学竞赛决赛（非数学类）",
    "description": "2019年全国大学生数学竞赛非数学类决赛试题",
    "year": 2019,
    "category": "non-math",
    "round": "final",
    "duration": 150,
    "totalPoints": 137,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-non-math-2019-q01",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2019-q02",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-non-math-2019-q03",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{4x} - 1}{x}$ 的值为：",
        "answer": "3",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "5"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2019-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "competition",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "final-non-math-2019-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 5x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 5
      },
      {
        "id": "final-non-math-2019-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2019-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 2x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2019-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{2} \\cdot e^{2x}$，求 $f'(x)$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2019-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 2) dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2019-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2019-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2019-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2019-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\ln(1 + x^2)$，求 $f''(0)$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2019-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^1 x e^{4x} dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2019-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 15
      },
      {
        "id": "final-non-math-2019-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 12
      },
      {
        "id": "final-non-math-2019-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "final-non-math-2020",
    "title": "第12届全国大学生数学竞赛决赛（非数学类）",
    "description": "2020年全国大学生数学竞赛非数学类决赛试题",
    "year": 2020,
    "category": "non-math",
    "round": "final",
    "duration": 150,
    "totalPoints": 127,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-non-math-2020-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$ 的值为：",
        "answer": "2",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "9"
          }
        ],
        "points": 7
      },
      {
        "id": "final-non-math-2020-q02",
        "type": "choice",
        "chapter": "series",
        "difficulty": "competition",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "final-non-math-2020-q03",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 6
      },
      {
        "id": "final-non-math-2020-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{4} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 6
      },
      {
        "id": "final-non-math-2020-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-non-math-2020-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-non-math-2020-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 3x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2020-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $f(x) = \\arctan(5x)$，求 $f'(0)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2020-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 2) dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2020-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2}$ 的敛散性",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2020-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 11$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2020-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2020-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "求曲线 $y = x^3 - 7x + 1$ 的拐点",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2020-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2020-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 11
      },
      {
        "id": "final-non-math-2020-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 13
      },
      {
        "id": "final-non-math-2020-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 12
      }
    ]
  },
  {
    "id": "final-non-math-2021",
    "title": "第13届全国大学生数学竞赛决赛（非数学类）",
    "description": "2021年全国大学生数学竞赛非数学类决赛试题",
    "year": 2021,
    "category": "non-math",
    "round": "final",
    "duration": 150,
    "totalPoints": 133,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-non-math-2021-q01",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2021-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2021-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "competition",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-non-math-2021-q04",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "$\\int_0^{\\pi} \\sin^2 x \\, dx = $",
        "answer": "$\\frac{\\pi}{2}$",
        "options": [
          {
            "label": "A",
            "content": "$\\frac{\\pi}{4}$"
          },
          {
            "label": "B",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "C",
            "content": "$\\pi$"
          },
          {
            "label": "D",
            "content": "$2\\pi$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2021-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 5x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 6
      },
      {
        "id": "final-non-math-2021-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-non-math-2021-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{4x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2021-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $f(x) = \\ln(1 + x^2)$，求 $f''(0)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2021-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{4x} dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2021-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2021-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2021-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2021-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $f(x) = x^{3} \\cdot e^{3x}$，求 $f'(x)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2021-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int \\frac{dx}{x^2 + 1}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2021-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 12
      },
      {
        "id": "final-non-math-2021-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 13
      },
      {
        "id": "final-non-math-2021-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "证明：若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f$ 在 $D$ 上一致连续",
        "answer": "",
        "points": 15
      }
    ]
  },
  {
    "id": "final-non-math-2022",
    "title": "第14届全国大学生数学竞赛决赛（非数学类）",
    "description": "2022年全国大学生数学竞赛非数学类决赛试题",
    "year": 2022,
    "category": "non-math",
    "round": "final",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-non-math-2022-q01",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "二重积分 $\\iint_D dxdy$（$D$ 为单位圆）$= $",
        "answer": "$\\pi$",
        "options": [
          {
            "label": "A",
            "content": "$\\pi$"
          },
          {
            "label": "B",
            "content": "$2\\pi$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{\\pi}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-non-math-2022-q02",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{3} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "7"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2022-q03",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{4x}$ 等于：",
        "answer": "$e^{7}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{8}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 6
      },
      {
        "id": "final-non-math-2022-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "competition",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{3}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 6
      },
      {
        "id": "final-non-math-2022-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2022-q06",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2022-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 2x}{2x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2022-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $y = e^{3x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2022-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2022-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "将 $f(x) = \\frac{1}{2 - x}$ 展开为 $x$ 的幂级数",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2022-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2022-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2022-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-non-math-2022-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_{-1}^{1} (x^2 + 4) dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2022-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "计算曲面积分 $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=R^2$ 的外侧",
        "answer": "",
        "points": 13
      },
      {
        "id": "final-non-math-2022-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $x=0$ 处二阶可导，讨论 $\\sum_{n=1}^{\\infty} f(1/n)$ 的敛散性",
        "answer": "",
        "points": 10
      },
      {
        "id": "final-non-math-2022-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^{+\\infty} \\frac{\\sin x}{x} dx$",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "final-non-math-2023",
    "title": "第15届全国大学生数学竞赛决赛（非数学类）",
    "description": "2023年全国大学生数学竞赛非数学类决赛试题",
    "year": 2023,
    "category": "non-math",
    "round": "final",
    "duration": 150,
    "totalPoints": 127,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-non-math-2023-q01",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "函数 $f(x,y) = x^2 + y^2$ 在点 $(1,1)$ 处的梯度为：",
        "answer": "$(2,2)$",
        "options": [
          {
            "label": "A",
            "content": "$(2,2)$"
          },
          {
            "label": "B",
            "content": "$(1,1)$"
          },
          {
            "label": "C",
            "content": "$(0,0)$"
          },
          {
            "label": "D",
            "content": "$(1,2)$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2023-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 4x}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2023-q03",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-non-math-2023-q04",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "final-non-math-2023-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = x^{3} \\ln x$，则 $f'(1) = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 7
      },
      {
        "id": "final-non-math-2023-q06",
        "type": "choice",
        "chapter": "series",
        "difficulty": "competition",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-non-math-2023-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+5}{n+1}\\right)^n$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2023-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $f(x) = \\arctan(4x)$，求 $f'(0)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2023-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2023-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 2^n}$ 的收敛半径",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2023-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2023-q12",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 4x}{5x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-non-math-2023-q13",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $f(x) = \\ln(1 + x^2)$，求 $f''(0)$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-non-math-2023-q14",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^1 x e^{4x} dx$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-non-math-2023-q15",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 10
      },
      {
        "id": "final-non-math-2023-q16",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$ 的和函数",
        "answer": "",
        "points": 12
      },
      {
        "id": "final-non-math-2023-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "final-math-2019",
    "title": "第11届全国大学生数学竞赛决赛（数学类）",
    "description": "2019年全国大学生数学竞赛数学类决赛试题",
    "year": 2019,
    "category": "math",
    "round": "final",
    "duration": 150,
    "totalPoints": 128,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-math-2019-q01",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "$\\int_{-1}^{1} |x| dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2019-q02",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶可逆矩阵，则下列正确的是：",
        "answer": "$|A| \\neq 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$A = O$"
          },
          {
            "label": "D",
            "content": "$r(A) < n$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2019-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n^{4}}$ 的敛散性为：",
        "answer": "收敛",
        "options": [
          {
            "label": "A",
            "content": "发散"
          },
          {
            "label": "B",
            "content": "收敛"
          },
          {
            "label": "C",
            "content": "条件收敛"
          },
          {
            "label": "D",
            "content": "不确定"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2019-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 8x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2019-q05",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = 4y$ 的通解为：",
        "answer": "$y=Ce^{4x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{2x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{3}$"
          },
          {
            "label": "C",
            "content": "$y=2x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-4x}$"
          }
        ],
        "points": 6
      },
      {
        "id": "final-math-2019-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{7x}$ 等于：",
        "answer": "$e^{2}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{5}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 5
      },
      {
        "id": "final-math-2019-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+1}{n+1}\\right)^n$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2019-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $f(x) = \\ln(1 + x^2)$，求 $f''(0)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2019-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^1 x e^{2x} dx$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2019-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^1}$ 的敛散性",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-math-2019-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = x^2 y + e^{xy}$，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2019-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 3 阶矩阵，$|A| = 4$，求 $|A^{-1}|$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2019-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "求微分方程 $y'' + 2y = 0$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2019-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+2x)}{x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2019-q15",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 14
      },
      {
        "id": "final-math-2019-q16",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 12
      },
      {
        "id": "final-math-2019-q17",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 13
      }
    ]
  },
  {
    "id": "final-math-2020",
    "title": "第12届全国大学生数学竞赛决赛（数学类）",
    "description": "2020年全国大学生数学竞赛数学类决赛试题",
    "year": 2020,
    "category": "math",
    "round": "final",
    "duration": 150,
    "totalPoints": 125,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-math-2020-q01",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2020-q02",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y) = \\sin(xy)$，则 $\\frac{\\partial^2 f}{\\partial x \\partial y}\\bigg|_{(0,0)} = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$-1$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 6
      },
      {
        "id": "final-math-2020-q03",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "齐次线性方程组 $Ax = 0$ 有非零解的充要条件是：",
        "answer": "$|A| = 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$r(A) = n$"
          },
          {
            "label": "D",
            "content": "$A$ 可逆"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2020-q04",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "微分方程 $y' = \\frac{y}{x}$ 的通解为：",
        "answer": "$y=Cx$",
        "options": [
          {
            "label": "A",
            "content": "$y=Cx$"
          },
          {
            "label": "B",
            "content": "$y=C/x$"
          },
          {
            "label": "C",
            "content": "$y=Cx^2$"
          },
          {
            "label": "D",
            "content": "$y=C\\ln x$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-math-2020-q05",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2020-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "6"
          }
        ],
        "points": 5
      },
      {
        "id": "final-math-2020-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 6x}{4x}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2020-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = \\arctan(4x)$，求 $f'(0)$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2020-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int_0^{\\pi/2} \\cos^3 x \\, dx$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2020-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "判断级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2}$ 的敛散性",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-math-2020-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "计算曲线积分 $\\int_L (x^2 + y^2) ds$，其中 $L$ 为单位圆",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2020-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，$r(A) = r$，则 $Ax = 0$ 的基础解系含几个向量",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2020-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $y' + 4y = e^{3x}$ 的通解",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2020-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} (1 + 4x)^{\\frac{1}{x}}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2020-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 11
      },
      {
        "id": "final-math-2020-q16",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "设 $y_1, y_2$ 是 $y'' + p(x)y' + q(x)y = 0$ 的两个线性无关解，证明任意解可表示为 $y = C_1 y_1 + C_2 y_2$",
        "answer": "",
        "points": 12
      },
      {
        "id": "final-math-2020-q17",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶矩阵，证明 $r(A) + r(A - E) \\geq n$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "final-math-2021",
    "title": "第13届全国大学生数学竞赛决赛（数学类）",
    "description": "2021年全国大学生数学竞赛数学类决赛试题",
    "year": 2021,
    "category": "math",
    "round": "final",
    "duration": 150,
    "totalPoints": 130,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-math-2021-q01",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2021-q02",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{4x} - 1}{x}$ 的值为：",
        "answer": "4",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "4"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 6
      },
      {
        "id": "final-math-2021-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "competition",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2021-q04",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "微分方程 $y' = \\frac{y}{x}$ 的通解为：",
        "answer": "$y=Cx$",
        "options": [
          {
            "label": "A",
            "content": "$y=Cx$"
          },
          {
            "label": "B",
            "content": "$y=C/x$"
          },
          {
            "label": "C",
            "content": "$y=Cx^2$"
          },
          {
            "label": "D",
            "content": "$y=C\\ln x$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-math-2021-q05",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A$ 为 3 阶矩阵，$|A|=2$，则 $|2A| = $",
        "answer": "16",
        "options": [
          {
            "label": "A",
            "content": "16"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "2"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2021-q06",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2021-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{e^{x^2} - 1}{\\sin x^2}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2021-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $y = e^{3x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2021-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "计算 $\\int \\frac{dx}{x^2 + 4}$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2021-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "求级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n \\cdot 5^n}$ 的和",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2021-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "求函数 $f(x,y) = x^2 + y^2 - 5x - 7y$ 的极值",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-math-2021-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 5 \\end{pmatrix}$，求 $|A|$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2021-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $y'' - 5y' + 2y = 0$ 的通解",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2021-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+3}{n+2}\\right)^n$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2021-q15",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "求微分方程 $y'' + 2y' + 5y = 0$ 的通解",
        "answer": "",
        "points": 10
      },
      {
        "id": "final-math-2021-q16",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶实对称矩阵，证明 $A$ 的特征值均为实数",
        "answer": "",
        "points": 13
      },
      {
        "id": "final-math-2021-q17",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $a_n > 0$，$\\sum a_n$ 收敛，证明 $\\sum \\frac{\\sqrt{a_n}}{n}$ 收敛",
        "answer": "",
        "points": 14
      }
    ]
  },
  {
    "id": "final-math-2022",
    "title": "第14届全国大学生数学竞赛决赛（数学类）",
    "description": "2022年全国大学生数学竞赛数学类决赛试题",
    "year": 2022,
    "category": "math",
    "round": "final",
    "duration": 150,
    "totalPoints": 124,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-math-2022-q01",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2022-q02",
        "type": "choice",
        "chapter": "series",
        "difficulty": "competition",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ 的和为：",
        "answer": "$-\\ln 2$",
        "options": [
          {
            "label": "A",
            "content": "$\\ln 2$"
          },
          {
            "label": "B",
            "content": "$-\\ln 2$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2022-q03",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $m \\times n$ 矩阵，则 $r(A) \\leq $",
        "answer": "$\\min(m,n)$",
        "options": [
          {
            "label": "A",
            "content": "$m$"
          },
          {
            "label": "B",
            "content": "$n$"
          },
          {
            "label": "C",
            "content": "$\\min(m,n)$"
          },
          {
            "label": "D",
            "content": "$m+n$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2022-q04",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $f(x) = e^{2x^2}$，则 $f''(0) = $",
        "answer": "8",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "4"
          },
          {
            "label": "C",
            "content": "3"
          },
          {
            "label": "D",
            "content": "8"
          }
        ],
        "points": 6
      },
      {
        "id": "final-math-2022-q05",
        "type": "choice",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = e^{xy}$，则 $\\frac{\\partial z}{\\partial x} = $",
        "answer": "$ye^{xy}$",
        "options": [
          {
            "label": "A",
            "content": "$ye^{xy}$"
          },
          {
            "label": "B",
            "content": "$xe^{xy}$"
          },
          {
            "label": "C",
            "content": "$e^{xy}$"
          },
          {
            "label": "D",
            "content": "$xye^{xy}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2022-q06",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的值为：",
        "answer": "$\\frac{1}{2}$",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "C",
            "content": "1"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{3}$"
          }
        ],
        "points": 5
      },
      {
        "id": "final-math-2022-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\sin 6x}{4x}$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-math-2022-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "competition",
        "content": "设 $y = e^{2x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2022-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^1 x e^{3x} dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2022-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求级数 $\\sum_{n=0}^{\\infty} \\frac{3^n}{n!}$ 的和",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-math-2022-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "计算 $\\iint_D (x+y) dxdy$，其中 $D$ 由 $y=x, y=0, x=1$ 围成",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2022-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "求向量组 $\\alpha_1 = (4, 2, 0)$，$\\alpha_2 = (0, 3, 5)$ 的秩",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2022-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "求微分方程 $y'' - 4y' + 2y = 0$ 的通解",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2022-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{n \\to \\infty} \\left(\\frac{n+1}{n+3}\\right)^n$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-math-2022-q15",
        "type": "fill",
        "chapter": "series",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $x=0$ 处二阶可导，讨论 $\\sum_{n=1}^{\\infty} f(1/n)$ 的敛散性",
        "answer": "",
        "points": 11
      },
      {
        "id": "final-math-2022-q16",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "competition",
        "content": "设 $A$ 为 $n$ 阶实对称矩阵，证明 $A$ 的特征值均为实数",
        "answer": "",
        "points": 10
      },
      {
        "id": "final-math-2022-q17",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[a,b]$ 上连续且恒正，证明 $\\int_a^b f(x) dx \\cdot \\int_a^b \\frac{1}{f(x)} dx \\geq (b-a)^2$",
        "answer": "",
        "points": 10
      }
    ]
  },
  {
    "id": "final-math-2023",
    "title": "第15届全国大学生数学竞赛决赛（数学类）",
    "description": "2023年全国大学生数学竞赛数学类决赛试题",
    "year": 2023,
    "category": "math",
    "round": "final",
    "duration": 150,
    "totalPoints": 125,
    "questionCount": 17,
    "questions": [
      {
        "id": "final-math-2023-q01",
        "type": "choice",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "极限 $\\lim_{x \\to \\infty}\\left(1+\\frac{1}{x}\\right)^{5x}$ 等于：",
        "answer": "$e^{8}$",
        "options": [
          {
            "label": "A",
            "content": "$e$"
          },
          {
            "label": "B",
            "content": "$e^{6}$"
          },
          {
            "label": "C",
            "content": "$\\infty$"
          },
          {
            "label": "D",
            "content": "1"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2023-q02",
        "type": "choice",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "齐次线性方程组 $Ax = 0$ 有非零解的充要条件是：",
        "answer": "$|A| = 0$",
        "options": [
          {
            "label": "A",
            "content": "$|A| = 0$"
          },
          {
            "label": "B",
            "content": "$|A| \\neq 0$"
          },
          {
            "label": "C",
            "content": "$r(A) = n$"
          },
          {
            "label": "D",
            "content": "$A$ 可逆"
          }
        ],
        "points": 5
      },
      {
        "id": "final-math-2023-q03",
        "type": "choice",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "级数 $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的和为：",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "1"
          },
          {
            "label": "B",
            "content": "2"
          },
          {
            "label": "C",
            "content": "$\\frac{1}{2}$"
          },
          {
            "label": "D",
            "content": "$\\infty$"
          }
        ],
        "points": 6
      },
      {
        "id": "final-math-2023-q04",
        "type": "choice",
        "chapter": "integral",
        "difficulty": "advanced",
        "content": "$\\int_0^1 \\frac{x}{\\sqrt{1-x^2}} dx = $",
        "answer": "1",
        "options": [
          {
            "label": "A",
            "content": "0"
          },
          {
            "label": "B",
            "content": "1"
          },
          {
            "label": "C",
            "content": "$\\frac{\\pi}{2}$"
          },
          {
            "label": "D",
            "content": "$\\frac{1}{2}$"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2023-q05",
        "type": "choice",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "函数 $f(x) = x^3 - 3x$ 的极小值点为：",
        "answer": "$\\sqrt{3}$",
        "options": [
          {
            "label": "A",
            "content": "$\\sqrt{3}$"
          },
          {
            "label": "B",
            "content": "$-\\sqrt{3}$"
          },
          {
            "label": "C",
            "content": "0"
          },
          {
            "label": "D",
            "content": "3"
          }
        ],
        "points": 8
      },
      {
        "id": "final-math-2023-q06",
        "type": "choice",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "微分方程 $y' = 2y$ 的通解为：",
        "answer": "$y=Ce^{3x}$",
        "options": [
          {
            "label": "A",
            "content": "$y=Ce^{5x}$"
          },
          {
            "label": "B",
            "content": "$y=Cx^{2}$"
          },
          {
            "label": "C",
            "content": "$y=3x+C$"
          },
          {
            "label": "D",
            "content": "$y=Ce^{-5x}$"
          }
        ],
        "points": 7
      },
      {
        "id": "final-math-2023-q07",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "competition",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+5x)}{x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2023-q08",
        "type": "fill",
        "chapter": "differential",
        "difficulty": "advanced",
        "content": "设 $y = e^{4x} \\sin x$，求 $dy$",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2023-q09",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "计算 $\\int_0^{2\\pi} \\sin^2 x \\, dx$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2023-q10",
        "type": "fill",
        "chapter": "series",
        "difficulty": "advanced",
        "content": "求幂级数 $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 4^n}$ 的收敛半径",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2023-q11",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "advanced",
        "content": "设 $z = f(x,y)$ 由方程 $x^2 + y^2 + z^2 = 18$ 确定，求 $\\frac{\\partial z}{\\partial x}$",
        "answer": "",
        "points": 6
      },
      {
        "id": "final-math-2023-q12",
        "type": "fill",
        "chapter": "linalg",
        "difficulty": "advanced",
        "content": "设 $A = \\begin{pmatrix} 5 & 4 \\\\ 2 & 3 \\end{pmatrix}$，求 $|A|$",
        "answer": "",
        "points": 8
      },
      {
        "id": "final-math-2023-q13",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "advanced",
        "content": "求微分方程 $xy' - y = x \\ln x$ 的通解",
        "answer": "",
        "points": 7
      },
      {
        "id": "final-math-2023-q14",
        "type": "fill",
        "chapter": "limits",
        "difficulty": "advanced",
        "content": "求极限 $\\lim_{x \\to 0} \\frac{\\ln(1+4x)}{x}$",
        "answer": "",
        "points": 5
      },
      {
        "id": "final-math-2023-q15",
        "type": "fill",
        "chapter": "multivariable",
        "difficulty": "competition",
        "content": "设 $f(x,y)$ 在 $\\mathbb{R}^2$ 上具有连续偏导数，$f(0,0)=0$，$f_x(0,0)=1$，$f_y(0,0)=2$，求 $\\lim_{t \\to 0} \\frac{f(t, 2t)}{t}$",
        "answer": "",
        "points": 10
      },
      {
        "id": "final-math-2023-q16",
        "type": "fill",
        "chapter": "integral",
        "difficulty": "competition",
        "content": "设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\\int_0^1 f(x) dx \\cdot \\int_0^1 \\frac{1}{f(x)} dx \\geq 1$",
        "answer": "",
        "points": 12
      },
      {
        "id": "final-math-2023-q17",
        "type": "fill",
        "chapter": "ode",
        "difficulty": "competition",
        "content": "求微分方程 $y'' + 2y' + 5y = 0$ 的通解",
        "answer": "",
        "points": 11
      }
    ]
  }
];

'use client';

import { useEffect, useRef } from 'react';

interface MathRendererProps {
  content: string | undefined;
  className?: string;
}

// 上标数字映射
const superscriptMap: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  'n': 'ⁿ', 'i': 'ⁱ',
};

// 下标数字映射
const subscriptMap: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
  'a': 'ₐ', 'e': 'ₑ', 'o': 'ₒ', 'x': 'ₓ',
};

function toSuperscript(s: string): string {
  return s.split('').map(c => superscriptMap[c] || c).join('');
}

function toSubscript(s: string): string {
  return s.split('').map(c => subscriptMap[c] || c).join('');
}

// LaTeX 符号到文字的映射
const latexSymbols: Record<string, string> = {
  // 希腊字母
  '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ',
  '\\epsilon': 'ε', '\\zeta': 'ζ', '\\eta': 'η', '\\theta': 'θ',
  '\\iota': 'ι', '\\kappa': 'κ', '\\lambda': 'λ', '\\mu': 'μ',
  '\\nu': 'ν', '\\xi': 'ξ', '\\pi': 'π', '\\rho': 'ρ',
  '\\sigma': 'σ', '\\tau': 'τ', '\\phi': 'φ', '\\chi': 'χ',
  '\\psi': 'ψ', '\\omega': 'ω',
  '\\Gamma': 'Γ', '\\Delta': 'Δ', '\\Theta': 'Θ', '\\Lambda': 'Λ',
  '\\Xi': 'Ξ', '\\Pi': 'Π', '\\Sigma': 'Σ', '\\Phi': 'Φ',
  '\\Psi': 'Ψ', '\\Omega': 'Ω',

  // 数学符号
  '\\cdot': '·', '\\times': '×', '\\div': '÷', '\\pm': '±', '\\mp': '∓',
  '\\infty': '∞', '\\neq': '≠', '\\approx': '≈', '\\equiv': '≡',
  '\\leq': '≤', '\\geq': '≥', '\\lt': '<', '\\gt': '>',
  '\\le': '≤', '\\ge': '≥',
  '\\subset': '⊂', '\\supset': '⊃', '\\subseteq': '', '\\supseteq': '⊇',
  '\\in': '∈', '\\notin': '∉', '\\cup': '∪', '\\cap': '∩',
  '\\emptyset': '∅', '\\forall': '∀', '\\exists': '∃',
  '\\nabla': '∇', '\\partial': '∂',
  '\\sum': '∑', '\\prod': '∏', '\\int': '∫', '\\iint': '∬', '\\iiint': '',

  // 箭头
  '\\to': '→', '\\rightarrow': '→', '\\leftarrow': '←',
  '\\Rightarrow': '⇒', '\\Leftarrow': '⇐',
  '\\leftrightarrow': '↔', '\\Leftrightarrow': '⇔',
  '\\uparrow': '↑', '\\downarrow': '↓',

  // 函数
  '\\sin': 'sin', '\\cos': 'cos', '\\tan': 'tan', '\\cot': 'cot',
  '\\sec': 'sec', '\\csc': 'csc',
  '\\arcsin': 'arcsin', '\\arccos': 'arccos', '\\arctan': 'arctan',
  '\\ln': 'ln', '\\log': 'log', '\\exp': 'exp',
  '\\lim': 'lim', '\\max': 'max', '\\min': 'min',
  '\\sup': 'sup', '\\inf': 'inf',

  // 其他
  '\\vec': '', '\\mathbf': '', '\\mathrm': '', '\\text': '',
  '\\textbf': '', '\\textit': '',
  '\\sqrt': '√',
  '\\left': '', '\\right': '',
  '\\quad': '  ', '\\qquad': '    ',
  '\\,': ' ', '\\;': '  ', '\\!': '', '\\ ': ' ',
  '\\{': '{', '\\}': '}', '\\&': '&', '\\%': '%',
  '\\#': '#', '\\_': '_', '\\$': '$',
  '\\displaystyle': '', '\\limits': '',
  '\\mathit': '', '\\mathcal': '',
  '\\hat': '', '\\bar': '', '\\dot': '', '\\ddot': '',
  '\\widetilde': '', '\\widehat': '', '\\overline': '',
  '\\underline': '', '\\overbrace': '', '\\underbrace': '',
  '\\begin': '', '\\end': '',
  '\\cases': '', '\\aligned': '', '\\array': '',
  '\\nonumber': '', '\\notag': '',
};

function convertLatexToText(tex: string): string {
  let result = tex.trim();

  // 1. 处理矩阵环境
  result = result.replace(/\\begin\{vmatrix\}([\s\S]*?)\\end\{vmatrix\}/g, '|$1|');
  result = result.replace(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g, '($1)');
  result = result.replace(/\\begin\{bmatrix\}([\s\S]*?)\\end\{bmatrix\}/g, '[$1]');
  result = result.replace(/\\begin\{matrix\}([\s\S]*?)\\end\{matrix\}/g, '$1');
  result = result.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, '{$1}');
  result = result.replace(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/g, '$1');

  // 矩阵分隔符
  result = result.replace(/\\\\/g, '；');
  result = result.replace(/&/g, '  ');

  // 2. 处理 \frac{a}{b} -> a/b（先处理，避免花括号干扰）
  result = result.replace(/\\d?frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)');

  // 3. 处理 \sqrt
  result = result.replace(/\\sqrt\[(\d+)\]\{([^}]*)\}/g, '$1次√($2)');
  result = result.replace(/\\sqrt\{([^}]*)\}/g, '√($1)');

  // 4. 处理 \vec{x} -> x⃗
  result = result.replace(/\\vec\{([^}]*)\}/g, '$1⃗');

  // 5. 处理 \mathbf{x}, \mathrm{x} 等 -> x
  result = result.replace(/\\(mathbf|mathrm|text|textbf|textit|mathit|mathcal)\{([^}]*)\}/g, '$2');

  // 6. 处理 \hat{x}, \bar{x} 等
  result = result.replace(/\\(hat|bar|dot|ddot)\{([^}]*)\}/g, '$2');
  result = result.replace(/\\(widetilde|widehat|overline|underline)\{([^}]*)\}/g, '$2');

  // 7. 处理 \lim_{x \to 0} -> lim(x→0)
  result = result.replace(/\\lim\s*_\{([^}]*)\}/g, (_, sub: string) => {
    let processed = sub.replace(/\\to/g, '→').replace(/\\rightarrow/g, '→');
    processed = processed.replace(/\\infty/g, '');
    return `lim(${processed})`;
  });

  // 8. 处理 \sum_{i=1}^{n} -> (i=1到n)
  result = result.replace(/\\sum\s*_\{([^}]*)\}\s*\^\{([^}]*)\}/g, (_, sub: string, sup: string) => {
    let pSub = sub.replace(/\\to/g, '→').replace(/\\infty/g, '∞');
    let pSup = sup.replace(/\\to/g, '→').replace(/\\infty/g, '∞');
    return `∑(${pSub}到${pSup})`;
  });
  result = result.replace(/\\sum\s*_\{([^}]*)\}/g, (_, sub: string) => {
    let pSub = sub.replace(/\\to/g, '→').replace(/\\infty/g, '∞');
    return `∑(${pSub})`;
  });

  // 9. 处理 \int_{a}^{b} -> ∫(a到b)
  result = result.replace(/\\int\s*_\{([^}]*)\}\s*\^\{([^}]*)\}/g, (_, sub: string, sup: string) => {
    let pSub = sub.replace(/\\to/g, '→').replace(/\\infty/g, '∞');
    let pSup = sup.replace(/\\to/g, '→').replace(/\\infty/g, '∞');
    return `∫(${pSub}到${pSup})`;
  });
  result = result.replace(/\\int\s*_\{([^}]*)\}/g, (_, sub: string) => {
    let pSub = sub.replace(/\\to/g, '→').replace(/\\infty/g, '∞');
    return `∫(${pSub})`;
  });
  result = result.replace(/\\int\s*_(\w+)\s*\^(\w+)/g, '∫($1到$2)');
  result = result.replace(/\\int\s*_(\w+)/g, '∫($1)');
  result = result.replace(/\\iint/g, '∬');
  result = result.replace(/\\iiint/g, '');
  result = result.replace(/\\int/g, '∫');

  // 10. 处理 \prod
  result = result.replace(/\\prod\s*_\{([^}]*)\}\s*\^\{([^}]*)\}/g, (_, sub: string, sup: string) => {
    return `∏(${sub}到${sup})`;
  });

  // 11. 处理上标（带花括号）-> 用上标字符
  result = result.replace(/\^\{([^}]*)\}/g, (_, s: string) => {
    return toSuperscript(s);
  });

  // 12. 处理下标（带花括号）-> 用下标字符
  result = result.replace(/_\{([^}]*)\}/g, (_, s: string) => {
    return toSubscript(s);
  });

  // 13. 处理上标（单个字符）
  result = result.replace(/\^([a-zA-Z0-9])/g, (_, c: string) => toSuperscript(c));

  // 14. 处理下标（单个字符）
  result = result.replace(/_([a-zA-Z0-9])/g, (_, c: string) => toSubscript(c));

  // 15. 替换 LaTeX 符号
  for (const [latex, text] of Object.entries(latexSymbols)) {
    const escapedLatex = latex.replace(/\\/g, '\\\\');
    result = result.replace(new RegExp(escapedLatex, 'g'), text);
  }

  // 16. 清理多余的花括号
  result = result.replace(/\{([^}]*)\}/g, '$1');

  // 17. 清理多余的反斜杠
  result = result.replace(/\\/g, '');

  // 18. 清理多余空格
  result = result.replace(/\s{3,}/g, '  ');
  result = result.replace(/\(\s+/g, '(');
  result = result.replace(/\s+\)/g, ')');

  return result;
}

function renderMath(text: string): string {
  // Replace display math $$...$$
  let result = text.replace(/\$\$(.*?)\$\$/g, (_match, tex: string) => {
    return `<div class="latex-display">${convertLatexToText(tex)}</div>`;
  });

  // Replace inline math $...$
  result = result.replace(/\$(.*?)\$/g, (_match, tex: string) => {
    return `<span class="latex-inline">${convertLatexToText(tex)}</span>`;
  });

  // Replace \n with <br>
  result = result.replace(/\n/g, '<br>');

  return result;
}

export default function MathRenderer({ content, className = '' }: MathRendererProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = renderMath(content || '');
    }
  }, [content]);

  return <div ref={ref} className={className} />;
}

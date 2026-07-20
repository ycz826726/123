# DESIGN.md

## 品牌与视觉方向

### 气质与意象
- 关键词：克制、精确、学术感、呼吸感
- 意象：清晨的大学数学楼，落地窗洒入柔和自然光，白色桌面上摊开一本 LaTeX 排版的试卷，旁边放着一杯黑咖啡。一切安静而有序。

### 视觉策略
- 摄影/图像方向：无摄影图，使用极简几何图形和数学符号作为装饰元素
- 图形语言：大量留白，细线条分隔，圆角卡片，微阴影

## Design Tokens

### 色彩
- 主背景色：淡蓝灰 `#F0F5FA` ~ `#E8F0FE`
- 卡片/内容区：纯白 `#FFFFFF`
- 主色（品牌蓝）：`#2563EB`（蓝色 600）
- 辅助蓝：`#3B82F6`（蓝色 500），`#DBEAFE`（蓝色 100，用于 hover/背景）
- 文字主色：`#1D1D1F`（Apple 黑）
- 文字次要：`#6E6E73`（Apple 灰）
- 文字最弱：`#86868B`
- 分割线/边框：`#D2D2D7`
- 成功色：`#34C759`
- 警告色：`#FF9500`
- 错误色：`#FF3B30`

### 字体
- 标题字体：系统默认（PingFang SC / -apple-system），weight 600-700
- 正文字体：系统默认，weight 400
- 数字/代码：SF Mono / Menlo
- 字号节奏：
  - Hero 标题：clamp(2.5rem, 5vw, 3.5rem)，letter-spacing: -0.02em
  - Section 标题：clamp(1.5rem, 3vw, 2rem)，letter-spacing: -0.015em
  - 正文：1rem / 1.6 line-height
  - 辅助文字：0.875rem

### 间距
- Section 间距：py-24 ~ py-32（大留白）
- 卡片内间距：p-8 ~ p-12
- 元素间距：gap-6 ~ gap-8

### 圆角
- 卡片：rounded-2xl (1rem)
- 按钮：rounded-full (全圆角) 或 rounded-xl
- 小元素：rounded-lg

### 阴影
- 卡片：极轻阴影 `shadow-sm` 或 `shadow-[0_1px_3px_rgba(0,0,0,0.04)]`
- 悬浮：`shadow-[0_4px_12px_rgba(0,0,0,0.08)]`

## 动效与交互
- 过渡：`transition-all duration-300 ease-out`
- 悬停：卡片微微上浮 `translateY(-2px)` + 阴影加深
- 按钮：背景色渐变过渡
- 滚动：各 section 渐入（fade-in-up）

## 设计禁忌
- 不要用渐变背景（蓝紫渐变等）
- 不要用粗重阴影
- 不要用饱和度过高的颜色做大面积填充
- 不要使用装饰性插画或无意义的 stock photo
- 不要使用超过 2 种字体
- 不要密集排列，保持呼吸感

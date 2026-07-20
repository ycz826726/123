import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CMC 高等数学竞赛模拟练习',
  description:
    '在线模拟 CMC 全国高等数学竞赛，支持实时竞赛、专项练习、自动判分与错题分析',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}

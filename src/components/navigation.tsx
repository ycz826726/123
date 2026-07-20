'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface User {
  id: number;
  username: string;
}

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const links = [
    { href: '/', label: '首页' },
    { href: '/blog', label: '知识复盘' },
    { href: '/wrong-book', label: '错题本' },
    { href: '/practice', label: '同类练习' },
    { href: '/profile', label: '历史记录' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setUser(data.user);
        }
      })
      .catch(() => {
        // Not logged in
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-black/[0.04] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="CMC"
            className="h-6 w-6 rounded-md object-cover"
          />
          <span className="text-sm font-semibold tracking-tight text-[#1D1D1F]">
            CMC 模拟练习
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                isActive(link.href)
                  ? 'bg-[#2563EB]/10 text-[#2563EB]'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contests"
            className="ml-2 rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-medium text-white transition-all hover:bg-[#1D4ED8]"
          >
            开始练习
          </Link>
          {!loading && (
            <>
              {user ? (
                <div className="ml-2 flex items-center gap-2">
                  <Link
                    href="/profile"
                    className="text-xs font-medium text-[#1D1D1F] hover:text-[#2563EB] transition-colors"
                  >
                    {user.username}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="rounded-full px-3 py-1.5 text-xs font-medium text-[#6E6E73] transition-colors hover:text-red-600"
                  >
                    退出
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="ml-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                  >
                    登录
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-full border border-[#D2D2D7] px-3 py-1.5 text-xs font-medium text-[#1D1D1F] transition-all hover:bg-[#F5F5F7]"
                  >
                    注册
                  </Link>
                </>
              )}
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-8 w-8 items-center justify-center rounded-md md:hidden"
          aria-label="菜单"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {mobileOpen ? (
              <path d="M4 4l10 10M14 4L4 14" />
            ) : (
              <path d="M2 5h14M2 9h14M2 13h14" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/[0.04] bg-white/95 px-6 py-3 backdrop-blur-xl md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm text-[#1D1D1F]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/profile"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-[#1D1D1F]"
          >
            个人中心
          </Link>
          <div className="mt-2 flex gap-2">
            {user ? (
              <button
                onClick={handleLogout}
                className="flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-[#1D1D1F]"
              >
                退出登录
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-[#2563EB] px-4 py-2 text-center text-sm font-medium text-white"
                >
                  登录
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-[#D2D2D7] px-4 py-2 text-center text-sm font-medium text-[#1D1D1F]"
                >
                  注册
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
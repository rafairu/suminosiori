"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// 模拟浏览记录数据
const mockHistory = [
  {
    id: '1',
    title: '鹿柴',
    type: '诗词',
    date: '2026-03-05',
    time: '14:30'
  },
  {
    id: '2',
    title: '風',
    type: '书法',
    date: '2026-03-04',
    time: '09:15'
  },
  {
    id: '3',
    title: '王維と松尾芭蕉 ── 自然への眼差し',
    type: '文化',
    date: '2026-03-03',
    time: '16:45'
  },
  {
    id: '4',
    title: '春暁',
    type: '诗词',
    date: '2026-03-02',
    time: '11:20'
  }
];

export default function HistoryPage() {
  const [user, setUser] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const router = useRouter();

  useEffect(() => {
    // 从localStorage获取用户信息
    const userInfo = localStorage.getItem('user');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    } else {
      router.push('/auth/signin');
    }
  }, [router]);

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">加载中...</div>;
  }

  const filteredHistory = activeFilter === 'all' 
    ? mockHistory 
    : mockHistory.filter(item => item.type === activeFilter);

  return (
    <div className="min-h-screen bg-warm-cream py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← 返回
          </button>
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-2xl font-light tracking-wider text-foreground">
              浏览记录
            </h1>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 侧边导航 */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border/50 p-6">
              <div className="flex flex-col items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center text-xl font-medium text-foreground/70">
                  {user.avatar || user.name?.[0]}
                </div>
                <h2 className="text-lg tracking-wider text-foreground">
                  {user.name}
                </h2>
              </div>

              <nav className="space-y-2">
                <a
                  href="/profile"
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <span>账号设置</span>
                </a>
                <a
                  href="/profile/uploads"
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <span>我的上传</span>
                </a>
                <a
                  href="/profile/history"
                  className="flex items-center gap-3 p-3 bg-secondary text-foreground"
                >
                  <span>浏览记录</span>
                </a>
                <a
                  href="/profile/interactions"
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <span>互动记录</span>
                </a>
              </nav>
            </div>
          </div>

          {/* 主要内容 */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border/50 p-8">
              {/* 筛选器 */}
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-4 py-2 text-sm transition-colors ${
                    activeFilter === 'all'
                      ? 'text-foreground border-b-2 border-cinnabar'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  全部
                </button>
                <button
                  onClick={() => setActiveFilter('诗词')}
                  className={`px-4 py-2 text-sm transition-colors ${
                    activeFilter === '诗词'
                      ? 'text-foreground border-b-2 border-cinnabar'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  诗词
                </button>
                <button
                  onClick={() => setActiveFilter('书法')}
                  className={`px-4 py-2 text-sm transition-colors ${
                    activeFilter === '书法'
                      ? 'text-foreground border-b-2 border-cinnabar'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  书法
                </button>
                <button
                  onClick={() => setActiveFilter('文化')}
                  className={`px-4 py-2 text-sm transition-colors ${
                    activeFilter === '文化'
                      ? 'text-foreground border-b-2 border-cinnabar'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  文化
                </button>
              </div>

              {/* 浏览记录列表 */}
              <div className="space-y-4">
                {filteredHistory.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    暂无浏览记录
                  </div>
                ) : (
                  filteredHistory.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-border/50">
                      <div>
                        <h3 className="text-sm tracking-wider text-foreground mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {item.type} · {item.date} {item.time}
                        </p>
                      </div>
                      <button className="text-xs text-cinnabar hover:underline">
                        再次查看
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-8 flex justify-center">
                <button className="text-sm text-muted-foreground hover:text-cinnabar">
                  清除浏览记录
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

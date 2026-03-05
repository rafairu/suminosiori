"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// 模拟互动记录数据
const mockLikes = [
  {
    id: '1',
    title: '独坐敬亭山',
    author: '佐藤翔太',
    type: '书法',
    date: '2026-03-04',
    image: '/images/calligraphy-tools.jpg'
  },
  {
    id: '2',
    title: '春暁',
    author: '田中美咲',
    type: '书法',
    date: '2026-03-03',
    image: '/images/hero-calligraphy.jpg'
  }
];

const mockComments = [
  {
    id: '1',
    title: '鹿柴',
    author: '王維',
    type: '诗词',
    comment: '非常有意境的一首诗',
    date: '2026-03-05',
    image: '/images/landscape-ink.jpg'
  }
];

export default function InteractionsPage() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'likes' | 'comments'>('likes');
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

  const currentData = activeTab === 'likes' ? mockLikes : mockComments;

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
              互动记录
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
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <span>浏览记录</span>
                </a>
                <a
                  href="/profile/interactions"
                  className="flex items-center gap-3 p-3 bg-secondary text-foreground"
                >
                  <span>互动记录</span>
                </a>
              </nav>
            </div>
          </div>

          {/* 主要内容 */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border/50 p-8">
              {/* 标签切换 */}
              <div className="flex items-center gap-6 mb-6">
                <button
                  onClick={() => setActiveTab('likes')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'likes'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">我的点赞</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'likes' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
                <button
                  onClick={() => setActiveTab('comments')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'comments'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">我的回复</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'comments' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
              </div>

              {/* 互动记录列表 */}
              <div className="space-y-4">
                {currentData.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    暂无{activeTab === 'likes' ? '点赞' : '回复'}记录
                  </div>
                ) : (
                  currentData.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 border border-border/50">
                      <div className="relative w-16 h-16 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm tracking-wider text-foreground mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mb-2">
                          {item.type} · {item.author} · {item.date}
                        </p>
                        {activeTab === 'comments' && (
                          <p className="text-xs text-foreground/80">
                            回复: {item.comment}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

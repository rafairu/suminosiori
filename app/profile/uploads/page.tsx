"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// 模拟上传数据
const mockUploads = [
  {
    id: '1',
    title: '春暁',
    type: '书法',
    status: 'published',
    image: '/images/hero-calligraphy.jpg',
    date: '2026-03-01',
    likes: 42
  },
  {
    id: '2',
    title: '山水',
    type: '绘画',
    status: 'pending',
    image: '/images/landscape-ink.jpg',
    date: '2026-02-28'
  },
  {
    id: '3',
    title: '和',
    type: '篆刻',
    status: 'draft',
    image: '/images/seal-carving.jpg',
    date: '2026-02-25'
  }
];

export default function UploadsPage() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'published' | 'pending' | 'draft'>('published');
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

  const filteredUploads = mockUploads.filter(upload => upload.status === activeTab);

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
              我的上传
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
                  className="flex items-center gap-3 p-3 bg-secondary text-foreground"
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
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <span>互动记录</span>
                </a>
              </nav>

              <div className="mt-8">
                <button className="w-full py-3 bg-foreground text-primary-foreground text-sm tracking-widest hover:bg-foreground/90 transition-colors">
                  上传新作品
                </button>
              </div>
            </div>
          </div>

          {/* 主要内容 */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border/50 p-8">
              {/* 标签切换 */}
              <div className="flex items-center gap-6 mb-6">
                <button
                  onClick={() => setActiveTab('published')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'published'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">已发布</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'published' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
                <button
                  onClick={() => setActiveTab('pending')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'pending'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">审核中</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'pending' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
                <button
                  onClick={() => setActiveTab('draft')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'draft'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">草稿箱</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'draft' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
              </div>

              {/* 上传列表 */}
              <div className="space-y-6">
                {filteredUploads.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    暂无{activeTab === 'published' ? '已发布' : activeTab === 'pending' ? '审核中' : '草稿'}作品
                  </div>
                ) : (
                  filteredUploads.map((upload) => (
                    <div key={upload.id} className="flex items-center gap-4 p-4 border border-border/50">
                      <div className="relative w-20 h-20 flex-shrink-0">
                        <Image
                          src={upload.image}
                          alt={upload.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm tracking-wider text-foreground mb-1">
                          {upload.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mb-2">
                          {upload.type} · {upload.date}
                        </p>
                        {upload.status === 'published' && (
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-muted-foreground">
                              点赞: {upload.likes}
                            </span>
                            <button className="text-xs text-cinnabar hover:underline">
                              查看详情
                            </button>
                          </div>
                        )}
                        {upload.status === 'pending' && (
                          <span className="text-xs text-muted-foreground">
                            等待审核
                          </span>
                        )}
                        {upload.status === 'draft' && (
                          <div className="flex items-center gap-4">
                            <button className="text-xs text-cinnabar hover:underline">
                              编辑
                            </button>
                            <button className="text-xs text-cinnabar hover:underline">
                              提交审核
                            </button>
                          </div>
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

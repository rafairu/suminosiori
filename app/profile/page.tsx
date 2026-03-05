"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  useEffect(() => {
    // 从localStorage获取用户信息
    const userInfo = localStorage.getItem('user');
    if (userInfo) {
      const parsedUser = JSON.parse(userInfo);
      setUser(parsedUser);
      setName(parsedUser.name);
      setEmail(parsedUser.email);
      setAvatar(parsedUser.avatar);
    } else {
      router.push('/auth/signin');
    }
  }, [router]);

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">加载中...</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 模拟更新请求
    setSuccess('个人资料更新成功');
  };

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
              个人中心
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
                <p className="text-sm text-muted-foreground">
                  {user.email}
                </p>
                {user.isVerified && (
                  <span className="px-3 py-1 text-xs text-cinnabar border border-cinnabar/40">
                    已验证
                  </span>
                )}
              </div>

              <nav className="space-y-2">
                <a
                  href="/profile"
                  className="flex items-center gap-3 p-3 bg-secondary text-foreground"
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
              <h2 className="text-lg tracking-wider text-foreground mb-6">
                账号设置
              </h2>

              {success && (
                <div className="mb-6 p-4 border border-cinnabar/30 bg-cinnabar/5 text-cinnabar text-sm">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-muted-foreground mb-2">
                    昵称
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-muted-foreground mb-2">
                    邮箱
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar"
                  />
                </div>

                <div>
                  <label htmlFor="avatar" className="block text-sm text-muted-foreground mb-2">
                    头像（单字符）
                  </label>
                  <input
                    id="avatar"
                    type="text"
                    maxLength={1}
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="w-16 px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-foreground text-primary-foreground text-sm tracking-widest hover:bg-foreground/90 transition-colors"
                  >
                    保存更改
                  </button>
                  <button
                    type="button"
                    className="px-6 py-3 border border-border/50 text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                  >
                    修改密码
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

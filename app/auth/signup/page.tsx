"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/app/context/language-context';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();
  const { t } = useLanguage();

  // 确保在客户端渲染
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // 模拟注册请求
    setTimeout(() => {
      setSuccess(t('注册成功！请等待管理员审核。', '登録成功！管理者の承認をお待ちください。'));
      // 3秒后跳转到登录页
      setTimeout(() => {
        router.push('/auth/signin');
      }, 3000);
    }, 1000);
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-warm-cream">
      <div className="w-full max-w-md p-8 bg-card border border-border/50">
        <div className="flex items-start justify-between mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← {t('返回', '戻る')}
          </button>
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-2xl font-light tracking-wider text-foreground">
              墨の栞
            </h1>
            <p className="text-sm text-muted-foreground">
              {t('注册新账号', '新規登録')}
            </p>
            <div className="w-12 h-px bg-cinnabar/50" />
          </div>
          <div className="w-10" />
        </div>

        {error && (
          <div className="mb-4 p-4 border border-destructive/30 bg-destructive/5 text-destructive text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 border border-cinnabar/30 bg-cinnabar/5 text-cinnabar text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm text-muted-foreground mb-2">
              {t('昵称', 'ニックネーム')}
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-muted-foreground mb-2">
              {t('邮箱', 'メールアドレス')}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-muted-foreground mb-2">
              {t('密码', 'パスワード')}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-foreground text-primary-foreground text-sm tracking-widest hover:bg-foreground/90 transition-colors"
          >
            {t('注册', '登録')}
          </button>

          <div className="text-center text-sm text-muted-foreground">
            {t('已有账号？', 'すでにアカウントをお持ちですか？')}{' '}
            <a href="/auth/signin" className="text-cinnabar hover:underline">
              {t('登录', 'ログイン')}
            </a>
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-border/50 text-center text-xs text-muted-foreground/70">
          <p>{t('通过参与入站审核方可注册为正式用户', '入站審査に合格すると正式ユーザーとして登録できます')}</p>
          <p className="mt-2">{t('审核时间通常为1-3个工作日', '審査期間は通常1-3営業日です')}</p>
        </div>
      </div>
    </div>
  );
}

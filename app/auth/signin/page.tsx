"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/app/context/language-context';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const { t, language } = useLanguage();

  // 确保在客户端渲染
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 模拟登录验证
    if (email === 'tanaka@example.com' && password === 'password123') {
      // 模拟登录成功
      localStorage.setItem('user', JSON.stringify({
        id: '1',
        name: '田中太郎',
        email: email,
        avatar: 'T',
        isVerified: true
      }));
      router.push('/');
    } else {
      setError(t('邮箱或密码错误', 'メールアドレスまたはパスワードが間違っています'));
    }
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
              {t('登录您的账号', 'アカウントにログイン')}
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

        <form onSubmit={handleSubmit} className="space-y-6">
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
            {t('登录', 'ログイン')}
          </button>

          <div className="text-center text-sm text-muted-foreground">
            {t('还没有账号？', 'アカウントをお持ちでないですか？')}{' '}
            <a href="/auth/signup" className="text-cinnabar hover:underline">
              {t('注册', '登録')}
            </a>
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-border/50 text-center text-xs text-muted-foreground/70">
          <p>{t('通过参与入站审核方可注册为正式用户', '入站審査に合格すると正式ユーザーとして登録できます')}</p>
        </div>
      </div>
    </div>
  );
}

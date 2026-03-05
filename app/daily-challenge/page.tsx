"use client"

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/language-context';
import { CommentSection } from '@/components/comment-section';

export default function DailyChallengePage() {
  const { t } = useLanguage();
  
  // 模拟同题共写数据
  const [currentChallenge, setCurrentChallenge] = useState({
    id: 1,
    title: '绿树阴浓',
    theme: '立夏',
    date: '2026-03-05',
    description: t('今日立夏，题目为"绿树阴浓"，请大家书写这四个字。', '今日は立夏、「緑樹陰濃」を書いてください。'),
    userSubmissions: [
      {
        id: 1,
        user: '田中太郎',
        image: '/images/hero-calligraphy.jpg',
        likes: 24,
        date: '2026-03-05 09:30'
      },
      {
        id: 2,
        user: '田中美咲',
        image: '/images/calligraphy-tools.jpg',
        likes: 18,
        date: '2026-03-05 10:15'
      },
      {
        id: 3,
        user: '佐藤翔太',
        image: '/images/landscape-ink.jpg',
        likes: 15,
        date: '2026-03-05 11:00'
      }
    ]
  });

  return (
    <div className="min-h-screen bg-warm-cream py-24">
      <div className="mx-auto max-w-4xl px-6">
        {/* 页面标题 */}
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← {t('返回', '戻る')}
          </button>
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-2xl font-light tracking-wider text-foreground">
              {t('同题共写', '同題共写')}
            </h1>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        {/* 今日题目 */}
        <div className="bg-card border border-border/50 p-8 mb-12">
          <div className="flex flex-col items-center gap-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">
                {t('今日题目', '今日のお題')} · {currentChallenge.theme} · {currentChallenge.date}
              </p>
              <h2 className="text-4xl font-light text-foreground mb-4">
                {currentChallenge.title}
              </h2>
              <p className="text-sm text-foreground/80">
                {currentChallenge.description}
              </p>
            </div>

            <button className="px-6 py-3 bg-foreground text-primary-foreground text-sm tracking-wider hover:bg-foreground/90 transition-colors">
              {t('参与书写', '書道に参加')}
            </button>
          </div>
        </div>

        {/* 大家的作品 */}
        <div className="mb-12">
          <h3 className="text-lg font-light tracking-wider text-foreground mb-6">
            {t('大家的作品', 'みんなの作品')}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {currentChallenge.userSubmissions.map((submission) => (
              <div key={submission.id} className="bg-card border border-border/50 p-4 hover:border-cinnabar/50 transition-colors">
                <div className="relative aspect-square mb-4">
                  <Image
                    src={submission.image}
                    alt={`${submission.user}的作品`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{submission.user}</span>
                  <span className="text-xs text-muted-foreground">
                    {t('点墨', '点墨')} {submission.likes}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {submission.date}
                </p>
              </div>
            ))}

            {/* 上传按钮 */}
            <div className="border border-dashed border-border/50 flex flex-col items-center justify-center aspect-square cursor-pointer hover:border-cinnabar/50 transition-colors">
              <span className="text-sm text-muted-foreground">
                {t('上传你的作品', '作品をアップロード')}
              </span>
            </div>
          </div>
        </div>

        {/* 评论模块 */}
        <div className="bg-card border border-border/50 p-8 mb-12">
          <CommentSection postId={currentChallenge.id.toString()} postType="challenge" />
        </div>

        {/* 历史题目 */}
        <div>
          <h3 className="text-lg font-light tracking-wider text-foreground mb-6">
            {t('历史题目', '過去のお題')}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card border border-border/50 p-4">
              <p className="text-sm text-foreground mb-1">春风得意</p>
              <p className="text-xs text-muted-foreground">2026-03-04</p>
            </div>
            <div className="bg-card border border-border/50 p-4">
              <p className="text-sm text-foreground mb-1">花好月圆</p>
              <p className="text-xs text-muted-foreground">2026-03-03</p>
            </div>
            <div className="bg-card border border-border/50 p-4">
              <p className="text-sm text-foreground mb-1">竹报平安</p>
              <p className="text-xs text-muted-foreground">2026-03-02</p>
            </div>
            <div className="bg-card border border-border/50 p-4">
              <p className="text-sm text-foreground mb-1">梅开五福</p>
              <p className="text-xs text-muted-foreground">2026-03-01</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

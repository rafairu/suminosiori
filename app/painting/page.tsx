"use client"

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/language-context';
import { CommentSection } from '@/components/comment-section';

export default function PaintingPage() {
  const { t } = useLanguage();
  
  // 模拟绘画数据
  const [currentPainting, setCurrentPainting] = useState({
    id: 1,
    title: '富春山居图',
    artist: '黄公望',
    period: '元代',
    theme: '山水',
    explanation: '《富春山居图》是元代画家黄公望的代表作，描绘了富春江一带的山水景色。画卷长达十余米，构图疏密有致，用笔简约而意境深远，被称为中国山水画的巅峰之作。',
    image: '/images/landscape-ink.jpg',
    date: '2026-03-01',
    relatedPaintings: [
      {
        id: 1,
        title: '千里江山图',
        artist: '王希孟',
        image: '/images/hero-calligraphy.jpg'
      },
      {
        id: 2,
        title: '清明上河图',
        artist: '张择端',
        image: '/images/calligraphy-tools.jpg'
      }
    ],
    userUploads: [
      {
        id: 1,
        user: '田中花子',
        image: '/images/seal-carving.jpg',
        likes: 20,
        date: '2026-03-02 14:30'
      },
      {
        id: 2,
        user: '佐藤大辅',
        image: '/images/landscape-ink.jpg',
        likes: 15,
        date: '2026-03-02 15:15'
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
              {t('每周名画', '週間名画')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t('第1期', '第1回')} · {t('主题', 'テーマ')}：{currentPainting.theme} · {currentPainting.date}
            </p>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        {/* 绘画展示区 */}
        <div className="bg-card border border-border/50 p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* 绘画内容 */}
            <div className="md:flex-1">
              <h2 className="text-xl font-light tracking-wider text-foreground mb-2">
                {currentPainting.title}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {currentPainting.artist} · {currentPainting.period}
              </p>
              
              <div className="mb-6">
                <p className="text-sm text-foreground/80 mb-4">
                  {currentPainting.explanation}
                </p>

                {/* 操作按钮 */}
                <div className="flex flex-wrap gap-4">
                  <button className="px-4 py-2 border border-border/50 text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                    {t('分享', 'シェア')}
                  </button>
                </div>
              </div>
            </div>

            {/* 绘画图片 */}
            <div className="md:w-1/3">
              <div className="relative aspect-square">
                <Image
                  src={currentPainting.image}
                  alt={currentPainting.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 相关画作 */}
          <div className="mt-8 pt-8 border-t border-border/50">
            <h3 className="text-sm tracking-wider text-foreground mb-6">
              {t('相关画作', '関連作品')}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {currentPainting.relatedPaintings.map((painting) => (
                <div key={painting.id} className="border border-border/50">
                  <div className="relative aspect-square">
                    <Image
                      src={painting.image}
                      alt={painting.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs text-foreground mb-1">
                      {painting.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {painting.artist}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 用户上传 */}
          <div className="mt-8 pt-8 border-t border-border/50">
            <h3 className="text-sm tracking-wider text-foreground mb-6">
              {t('大家的作品', 'みんなの作品')}
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {currentPainting.userUploads.map((upload) => (
                <div key={upload.id} className="border border-border/50">
                  <div className="relative aspect-square">
                    <Image
                      src={upload.image}
                      alt={`${upload.user}的作品`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-foreground">{upload.user}</span>
                      <span className="text-xs text-muted-foreground">
                        {t('点墨', '点墨')} {upload.likes}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {upload.date}
                    </p>
                  </div>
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
          <div className="mt-8 pt-8 border-t border-border/50">
            <CommentSection postId={currentPainting.id.toString()} postType="painting" />
          </div>
        </div>
      </div>
    </div>
  );
}

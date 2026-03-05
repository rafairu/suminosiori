"use client"

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/language-context';
import { CommentSection } from '@/components/comment-section';

export default function SealCarvingPage() {
  const { t } = useLanguage();
  
  // 模拟篆刻数据
  const [currentSeal, setCurrentSeal] = useState({
    id: 1,
    title: '和',
    artist: '齐白石',
    period: '近现代',
    material: '寿山石',
    size: '2.5cm × 2.5cm',
    explanation: t('此印为齐白石先生的代表作之一，印文为"和"字，体现了中国传统文化中和谐、和平的理念。印章刀法犀利，布局紧凑，展现了齐白石独特的艺术风格。',
                  'この印は斉白石先生の代表作の一つで、印文は「和」の字です。中国の伝統文化における調和と平和の理念を体現しています。印章の刀法は鋭く、配置はコンパクトで、斉白石の独特な芸術的スタイルを示しています。'),
    image: '/images/seal-carving.jpg',
    date: '2026-03-03',
    userUploads: [
      {
        id: 1,
        user: '佐藤翔太',
        image: '/images/calligraphy-tools.jpg',
        likes: 16,
        date: '2026-03-04 09:30'
      },
      {
        id: 2,
        user: '鈴木花子',
        image: '/images/landscape-ink.jpg',
        likes: 12,
        date: '2026-03-04 10:15'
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
              {t('每周篆刻', '毎週の篆刻')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t('第1期', '第1期')} · {currentSeal.date}
            </p>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        {/* 篆刻展示区 */}
        <div className="bg-card border border-border/50 p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* 篆刻内容 */}
            <div className="md:flex-1">
              <h2 className="text-xl font-light tracking-wider text-foreground mb-2">
                {currentSeal.title}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {currentSeal.artist} · {currentSeal.period}
              </p>
              
              <div className="mb-6">
                <p className="text-sm text-foreground/80 mb-4">
                  {currentSeal.explanation}
                </p>
                
                <div className="p-4 border border-border/50 mb-6">
                  <h3 className="text-sm text-foreground mb-2">
                    {t('印章信息', '印章情報')}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs text-muted-foreground">{t('材质', '材質')}：</span>
                      <span className="text-xs text-foreground">{currentSeal.material}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-muted-foreground">{t('尺寸', 'サイズ')}：</span>
                      <span className="text-xs text-foreground">{currentSeal.size}</span>
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex flex-wrap gap-4">
                  <button className="px-4 py-2 border border-border/50 text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                    {t('分享', '共有')}
                  </button>
                </div>
              </div>
            </div>

            {/* 篆刻图片 */}
            <div className="md:w-1/3">
              <div className="relative aspect-square">
                <Image
                  src={currentSeal.image}
                  alt={currentSeal.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 用户上传 */}
          <div className="mt-8 pt-8 border-t border-border/50">
            <h3 className="text-sm tracking-wider text-foreground mb-6">
              {t('大家的作品', 'みんなの作品')}
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {currentSeal.userUploads.map((upload) => (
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
        </div>

        {/* 评论模块 */}
        <CommentSection postId={currentSeal.id.toString()} postType="seal" />
      </div>
    </div>
  );
}

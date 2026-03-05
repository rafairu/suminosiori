"use client"

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/language-context';
import { CommentSection } from '@/components/comment-section';

export default function CalligraphyPage() {
  const { t } = useLanguage();
  
  // 模拟书法数据
  const [currentCalligraphy, setCurrentCalligraphy] = useState({
    id: 1,
    character: '風',
    strokeOrder: [
      t('撇', '撇'), t('横折弯钩', '横折弯钩'), t('撇', '撇'), t('点', '点'), 
      t('点', '点'), t('横折', '横折'), t('横', '横'), t('横', '横')
    ],
    explanation: t('風字，从虫，凡声。本义是空气流动的现象。在书法中，風字的写法讲究轻盈飘逸，体现风的流动感。', 
                  '風の字は虫に従い、凡の声。本来の意味は空気の流れる現象。書道において、風の字は軽やかで優雅な書き方が求められ、風の流れる感じを表現します。'),
    image: '/images/hero-calligraphy.jpg',
    date: '2026-03-05',
    userUploads: [
      {
        id: 1,
        user: '田中太郎',
        image: '/images/calligraphy-tools.jpg',
        likes: 24,
        date: '2026-03-05 11:30'
      },
      {
        id: 2,
        user: '田中美咲',
        image: '/images/landscape-ink.jpg',
        likes: 18,
        date: '2026-03-05 12:15'
      }
    ]
  });

  const [showStrokeOrder, setShowStrokeOrder] = useState(false);

  // 模拟生成字帖
  const handleGenerate字帖 = () => {
    alert(t('A4纸大小的练字字帖已生成，可打印使用', 'A4サイズの練習用字帖が生成されました。印刷してご利用ください。'));
  };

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
              {t('每日書道', '毎日の書道')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t('第1期', '第1期')} · {currentCalligraphy.date}
            </p>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        {/* 书法展示区 */}
        <div className="bg-card border border-border/50 p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* 书法内容 */}
            <div className="md:flex-1">
              <h2 className="text-4xl font-light text-foreground mb-4">
                {currentCalligraphy.character}
              </h2>
              
              <div className="mb-6">
                <p className="text-sm text-foreground/80 mb-4">
                  {currentCalligraphy.explanation}
                </p>
                
                <div className="mb-6">
                  <button
                    onClick={() => setShowStrokeOrder(!showStrokeOrder)}
                    className="flex items-center gap-2 px-4 py-2 border border-border/50 hover:border-cinnabar/50 transition-colors mb-4"
                  >
                    <span>{t('笔画顺序', '筆順')}</span>
                  </button>
                  
                  {showStrokeOrder && (
                    <div className="p-4 border border-border/50">
                      <p className="text-sm text-foreground mb-2">
                        {t('笔画顺序', '筆順')}：
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {currentCalligraphy.strokeOrder.map((stroke, index) => (
                          <span key={index} className="px-3 py-1 text-xs border border-border/50">
                            {index + 1}. {stroke}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 操作按钮 */}
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={handleGenerate字帖}
                    className="px-4 py-2 bg-foreground text-primary-foreground text-sm tracking-wider hover:bg-foreground/90 transition-colors"
                  >
                    {t('生成字帖', '字帖を生成')}
                  </button>
                  <button className="px-4 py-2 border border-border/50 text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                    {t('分享', '共有')}
                  </button>
                </div>
              </div>
            </div>

            {/* 书法图片 */}
            <div className="md:w-1/3">
              <div className="relative aspect-square">
                <Image
                  src={currentCalligraphy.image}
                  alt={currentCalligraphy.character}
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
              {currentCalligraphy.userUploads.map((upload) => (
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
        <CommentSection postId={currentCalligraphy.id.toString()} postType="calligraphy" />
      </div>
    </div>
  );
}

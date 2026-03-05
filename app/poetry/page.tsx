"use client"

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/language-context';
import { CommentSection } from '@/components/comment-section';

export default function PoetryPage() {
  const { t } = useLanguage();
  
  // 模拟诗词数据
  const [currentPoem, setCurrentPoem] = useState({
    id: 1,
    title: '鹿柴',
    author: '王維',
    content: '空山不見人，但聞人語響。返景入深林，復照青苔上。',
    translation: '山中空寂無人，只聽到人的聲音響起。落日的餘暉映入深林，又映照在青苔上。',
    reading: 'かんざん ふみと みえず、ただ ひとの こえの ひびきを きく。かえる かげ みどりの はやしに はいり、また こけの うえに てらす。',
    aiImage: '/images/landscape-ink.jpg',
    audio: '/audio/poetry1.mp3',
    date: '2026-03-05',
    likes: 42
  });

  // 模拟历史诗词数据
  const [historyPoems, setHistoryPoems] = useState([
    {
      id: 1,
      title: '鹿柴',
      author: '王維',
      date: '2026-03-05',
      image: '/images/landscape-ink.jpg'
    },
    {
      id: 2,
      title: '春暁',
      author: '孟浩然',
      date: '2026-03-04',
      image: '/images/hero-calligraphy.jpg'
    },
    {
      id: 3,
      title: '望廬山瀑布',
      author: '李白',
      date: '2026-03-03',
      image: '/images/calligraphy-tools.jpg'
    }
  ]);

  const [isPlaying, setIsPlaying] = useState(false);

  // 模拟播放音频
  const handlePlayAudio = () => {
    setIsPlaying(!isPlaying);
  };

  // 模拟导出图片
  const handleExport = () => {
    alert(t('图片已导出', '画像をエクスポートしました'));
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
              {t('每日一詩', '毎日の詩')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t('第1期', '第1期')} · {currentPoem.date}
            </p>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        {/* 诗词展示区 */}
        <div className="bg-card border border-border/50 p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* 诗词内容 */}
            <div className="md:flex-1">
              <h2 className="text-xl font-light tracking-wider text-foreground mb-2">
                {currentPoem.title}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {currentPoem.author}
              </p>
              
              <div className="mb-6">
                <p className="text-lg leading-relaxed text-foreground mb-4">
                  {currentPoem.content}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  {t('訓読', '訓読')}: {currentPoem.reading}
                </p>
                <p className="text-sm text-foreground/80">
                  {currentPoem.translation}
                </p>
              </div>

              {/* 音频播放 */}
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={handlePlayAudio}
                  className="flex items-center gap-2 px-4 py-2 border border-border/50 hover:border-cinnabar/50 transition-colors"
                >
                  <span>{isPlaying ? t('停止', '停止') : t('播放', '再生')}</span>
                </button>
                <span className="text-xs text-muted-foreground">
                  {t('名家朗誦', '名家の朗読')}
                </span>
              </div>

              {/* 操作按钮 */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleExport}
                  className="px-4 py-2 bg-foreground text-primary-foreground text-sm tracking-wider hover:bg-foreground/90 transition-colors"
                >
                  {t('导出图片', '画像をエクスポート')}
                </button>
                <button className="px-4 py-2 border border-border/50 text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                  {t('分享', '共有')}
                </button>
              </div>
            </div>

            {/* AI生成图片 */}
            <div className="md:w-1/3">
              <div className="relative aspect-square">
                <Image
                  src={currentPoem.aiImage}
                  alt={currentPoem.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-2 right-2 text-xs text-muted-foreground/70">
                  AI{t('生成', '生成')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 评论模块 */}
        <CommentSection postId={currentPoem.id.toString()} postType="poetry" />

        {/* 历史诗词 */}
        <div className="mt-12">
          <h2 className="text-lg font-light tracking-wider text-foreground mb-6">
            {t('历史诗词', '過去の詩')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {historyPoems.map((poem) => (
              <div key={poem.id} className="bg-card border border-border/50 p-4 hover:border-cinnabar/50 transition-colors">
                <div className="relative aspect-square mb-4">
                  <Image
                    src={poem.image}
                    alt={poem.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-sm tracking-wider text-foreground mb-1">
                  {poem.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">
                  {poem.author}
                </p>
                <p className="text-xs text-muted-foreground">
                  {poem.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client"

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/language-context';

export default function KanjiAnatomyPage() {
  const { t } = useLanguage();
  
  // 模拟汉字数据
  const [currentKanji, setCurrentKanji] = useState({
    id: 1,
    character: '風',
    meaning: t('风', '風'),
    reading: t('fēng', 'かぜ'),
    strokeCount: 9,
    radical: t('风', '風'),
    etymology: t('风字最早见于甲骨文，象形字，像凤鸟飞翔的样子。后引申为空气流动的现象。', '風の字は甲骨文に初めて見られ、象形文字で、鳳凰が飛ぶ様子を象っています。後に空気の流れを表すようになりました。'),
    strokeOrder: [
      { step: 1, name: t('撇', '撇'), description: t('从右上向左下撇', '右上から左下へ') },
      { step: 2, name: t('横折弯钩', '横折弯钩'), description: t('横后折弯钩', '横から折れ曲がって鉤') },
      { step: 3, name: t('撇', '撇'), description: t('从右上向左下撇', '右上から左下へ') },
      { step: 4, name: t('点', '点'), description: t('轻点', '軽く点を打つ') },
      { step: 5, name: t('点', '点'), description: t('轻点', '軽く点を打つ') },
      { step: 6, name: t('横折', '横折'), description: t('横后折', '横から折れる') },
      { step: 7, name: t('横', '横'), description: t('从左向右横', '左から右へ横') },
      { step: 8, name: t('横', '横'), description: t('从左向右横', '左から右へ横') },
    ],
    image: '/images/hero-calligraphy.jpg',
    videoUrl: '/videos/kanji-wind.mp4'
  });

  const [activeTab, setActiveTab] = useState<'stroke' | 'etymology' | 'pronunciation'>('stroke');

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
              {t('漢字解剖室', '漢字解剖室')}
            </h1>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        {/* 汉字展示 */}
        <div className="bg-card border border-border/50 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* 汉字大图 */}
            <div className="md:w-1/3">
              <div className="relative aspect-square">
                <Image
                  src={currentKanji.image}
                  alt={currentKanji.character}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* 汉字信息 */}
            <div className="md:flex-1">
              <h2 className="text-6xl font-light text-foreground mb-4">
                {currentKanji.character}
              </h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('含义', '意味')}：</span>
                  <span className="text-sm text-foreground">{currentKanji.meaning}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('读音', '読み')}：</span>
                  <span className="text-sm text-foreground">{currentKanji.reading}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('笔画数', '画数')}：</span>
                  <span className="text-sm text-foreground">{currentKanji.strokeCount} {t('画', '画')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">{t('部首', '部首')}：</span>
                  <span className="text-sm text-foreground">{currentKanji.radical}</span>
                </div>
              </div>

              {/* 标签切换 */}
              <div className="flex items-center gap-6 mb-6">
                <button
                  onClick={() => setActiveTab('stroke')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'stroke'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">{t('笔画顺序', '筆順')}</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'stroke' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
                <button
                  onClick={() => setActiveTab('etymology')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'etymology'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">{t('字源演变', '字源')}</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'etymology' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
                <button
                  onClick={() => setActiveTab('pronunciation')}
                  className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                    activeTab === 'pronunciation'
                      ? 'text-foreground'
                      : 'text-muted-foreground/50 hover:text-muted-foreground'
                  }`}
                >
                  <span className="text-sm tracking-wider">{t('发音练习', '発音練習')}</span>
                  <div
                    className={`w-6 h-px transition-all duration-300 ${
                      activeTab === 'pronunciation' ? 'bg-cinnabar' : 'bg-transparent'
                    }`}
                  />
                </button>
              </div>

              {/* 内容区域 */}
              <div className="p-4 border border-border/50">
                {activeTab === 'stroke' && (
                  <div className="space-y-2">
                    <p className="text-sm text-foreground mb-4">{t('笔画顺序演示', '筆順のデモンストレーション')}</p>
                    {currentKanji.strokeOrder.map((stroke) => (
                      <div key={stroke.step} className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground w-6">{stroke.step}</span>
                        <span className="text-sm text-foreground">{stroke.name}</span>
                        <span className="text-xs text-muted-foreground">{stroke.description}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'etymology' && (
                  <div>
                    <p className="text-sm text-foreground/80">{currentKanji.etymology}</p>
                  </div>
                )}

                {activeTab === 'pronunciation' && (
                  <div>
                    <p className="text-sm text-foreground mb-4">{t('听发音并练习朗读', '発音を聞いて朗読を練習してください')}</p>
                    <div className="flex items-center gap-4">
                      <button className="px-4 py-2 border border-border/50 text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                        {t('播放发音', '発音を再生')}
                      </button>
                      <button className="px-4 py-2 border border-border/50 text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                        {t('录音练习', '録音練習')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 更多汉字 */}
        <div>
          <h3 className="text-lg font-light tracking-wider text-foreground mb-6">
            {t('更多汉字', '他の漢字')}
          </h3>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {['山', '水', '火', '木', '日', '月', '人', '心'].map((char) => (
              <button
                key={char}
                className="aspect-square bg-card border border-border/50 flex items-center justify-center text-2xl hover:border-cinnabar/50 transition-colors"
              >
                {char}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

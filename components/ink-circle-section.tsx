"use client"

import Image from "next/image"
import { useState } from "react"

const challenges = [
  { tag: "#秋之詩", tagCn: "#秋之诗", count: 342 },
  { tag: "#我的論語", tagCn: "#我的论语", count: 218 },
  { tag: "#梅花三弄", tagCn: "#梅花三弄", count: 156 },
  { tag: "#四季書道", tagCn: "#四季书道", count: 489 },
  { tag: "#漢詩鑑賞", tagCn: "#汉诗鉴赏", count: 275 },
  { tag: "#篆刻初級", tagCn: "#篆刻初级", count: 198 },
  { tag: "#山水画入門", tagCn: "#山水画入门", count: 167 },
  { tag: "#書道初心者", tagCn: "#书道初心者", count: 324 },
]

const communityWorks = [
  {
    id: 1,
    author: "田中美咲",
    avatar: "T",
    style: "楷書",
    content: "春暁",
    description: "孟浩然「春暁」を楷書で臨摹しました。朝の静けさを感じながら一筆一筆丁寧に書きました。",
    inkDots: 47,
    comments: 12,
    image: "/images/hero-calligraphy.jpg",
    stamp: "美",
    time: "3時間前",
  },
  {
    id: 2,
    author: "佐藤翔太",
    avatar: "S",
    style: "行書",
    content: "独坐敬亭山",
    description: "李白の「独坐敬亭山」を行書で。山と向き合う孤独の美しさを表現したかった。",
    inkDots: 63,
    comments: 8,
    image: "/images/calligraphy-tools.jpg",
    stamp: "翔",
    time: "5時間前",
  },
  {
    id: 3,
    author: "鈴木紗良",
    avatar: "R",
    style: "篆刻",
    content: "和",
    description: "初めての篆刻作品。「和」の一字に込めた想いを石に刻みました。",
    inkDots: 89,
    comments: 21,
    image: "/images/seal-carving.jpg",
    stamp: "紗",
    time: "8時間前",
  },
  {
    id: 4,
    author: "山田洋子",
    avatar: "Y",
    style: "水墨画",
    content: "竹林",
    description: "竹の節目一つ一つに、生命の力強さを感じます。墨の濃淡で風の動きを表現しました。",
    inkDots: 55,
    comments: 15,
    image: "/images/plum-blossom.jpg",
    stamp: "洋",
    time: "12時間前",
  },
  {
    id: 5,
    author: "中村健太",
    avatar: "N",
    style: "草書",
    content: "将進酒",
    description: "李白の「将進酒」を草書で。豪放な筆致で詩の勢いを表現しました。",
    inkDots: 78,
    comments: 19,
    image: "/images/landscape-ink.jpg",
    stamp: "健",
    time: "1日 ago",
  },
  {
    id: 6,
    author: "小林優子",
    avatar: "K",
    style: "楷書",
    content: "论语",
    description: "論語の一節を楷書で。「己所不欲、勿施于人」の教えを心に込めて書きました。",
    inkDots: 65,
    comments: 14,
    image: "/images/poetry-scroll.jpg",
    stamp: "優",
    time: "2日 ago",
  },
]

export function InkCircleSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="ink-circle" className="relative py-24 lg:py-32 bg-warm-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 mb-20">
          <span className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
            墨の輪
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-wider text-foreground text-center text-balance">
            {"墨の輪 / 沉浸式临摹社区"}
          </h2>
          <p className="text-sm tracking-wider text-muted-foreground text-center max-w-md">
            {"共に墨を磨り、共に心を磨く"}
          </p>
          <div className="w-8 h-px bg-cinnabar/50 mt-2" />
        </div>

        {/* Challenge Tags */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <span className="text-xs tracking-[0.2em] text-muted-foreground mr-2">
            {"今月のお題："}
          </span>
          {challenges.map((c) => (
            <button
              key={c.tag}
              className="group flex items-baseline gap-2 px-4 py-2 border border-border/80 hover:border-cinnabar/40 transition-all duration-500"
            >
              <span className="text-sm tracking-wider text-foreground group-hover:text-cinnabar transition-colors">
                {c.tag}
              </span>
              <span className="text-[10px] text-muted-foreground/50">
                {c.count}
              </span>
            </button>
          ))}
        </div>

        {/* Works Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {communityWorks.map((work) => (
            <article
              key={work.id}
              className="group bg-card border border-border/50 overflow-hidden hover:border-border transition-all duration-500"
              onMouseEnter={() => setHoveredId(work.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={work.image}
                  alt={work.content}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />

                {/* Stamp Filter */}
                <div className="absolute top-4 right-4 w-10 h-10 border border-cinnabar/60 bg-cinnabar/10 backdrop-blur-sm flex items-center justify-center rotate-6">
                  <span className="text-cinnabar text-sm font-bold">
                    {work.stamp}
                  </span>
                </div>

                {/* Style badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-background/80 backdrop-blur-sm text-[10px] tracking-widest text-foreground border border-border/50">
                    {work.style}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                {/* Author info */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-secondary flex items-center justify-center text-xs text-foreground/70">
                    {work.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-foreground tracking-wider">
                      {work.author}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {work.time}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-lg tracking-wider text-foreground mb-2">
                    {work.content}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {work.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6 pt-4 border-t border-border/50">
                  <button className="group/btn flex items-center gap-2 text-sm text-muted-foreground hover:text-cinnabar transition-colors">
                    <InkDropIcon
                      filled={hoveredId === work.id}
                      className="size-4"
                    />
                    <span className="text-xs tracking-wider">
                      {"点墨"} {work.inkDots}
                    </span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <CommentIcon className="size-4" />
                    <span className="text-xs tracking-wider">
                      {"語る"} {work.comments}
                    </span>
                  </button>
                  <div className="relative group">
                    <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-cinnabar transition-colors">
                      <StampIcon className="size-4" />
                      <span className="text-xs tracking-wider">
                        {"印章"}
                      </span>
                    </button>
                    {/* Stamp Options */}
                    <div className="absolute right-0 mt-2 w-48 bg-card border border-border/80 rounded-md shadow-lg p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10">
                      <p className="text-xs text-muted-foreground mb-2">{"選択してください"}</p>
                      <div className="grid grid-cols-3 gap-2">
                        <button className="flex flex-col items-center gap-1 p-2 border border-border/30 hover:border-cinnabar/40 transition-colors">
                          <span className="text-sm font-bold">精進</span>
                          <span className="text-[8px] text-muted-foreground">続けて</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 border border-border/30 hover:border-cinnabar/40 transition-colors">
                          <span className="text-sm font-bold">乙</span>
                          <span className="text-[8px] text-muted-foreground">よく</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 border border-border/30 hover:border-cinnabar/40 transition-colors">
                          <span className="text-sm font-bold">見事</span>
                          <span className="text-[8px] text-muted-foreground">素晴らしい</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 border border-border/30 hover:border-cinnabar/40 transition-colors">
                          <span className="text-sm font-bold">天晴</span>
                          <span className="text-[8px] text-muted-foreground">最高</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 border border-border/30 hover:border-cinnabar/40 transition-colors">
                          <span className="text-sm font-bold">神韻</span>
                          <span className="text-[8px] text-muted-foreground">芸術的</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 border border-border/30 hover:border-cinnabar/40 transition-colors">
                          <span className="text-sm font-bold">感銘</span>
                          <span className="text-[8px] text-muted-foreground">感動</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Community Features */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {/* 飞花令 */}
          <div className="bg-card border border-border/50 p-6 hover:border-border transition-all duration-500">
            <h3 className="text-lg tracking-wider text-foreground mb-3">{"飛花令"}</h3>
            <p className="text-sm text-muted-foreground mb-4">{"毎日のキーワードで詩詞を詠み合おう"}</p>
            <div className="p-4 bg-warm-cream/50 border border-border/30 mb-4">
              <span className="text-xs text-muted-foreground">{"今日のキーワード"}</span>
              <p className="text-xl font-light tracking-wider text-foreground mt-1">{"月"}</p>
            </div>
            <button className="w-full py-3 border border-cinnabar/40 text-sm tracking-widest text-cinnabar hover:bg-cinnabar/5 transition-all">
              {"参加する"}
            </button>
          </div>

          {/* 朱笔师徒 */}
          <div className="bg-card border border-border/50 p-6 hover:border-border transition-all duration-500">
            <h3 className="text-lg tracking-wider text-foreground mb-3">{"朱筆師弟"}</h3>
            <p className="text-sm text-muted-foreground mb-4">{"他の人の作品を朱筆で添削しよう"}</p>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-secondary flex items-center justify-center text-xs text-foreground/70">
                T
              </div>
              <div>
                <p className="text-sm text-foreground">{"田中美咲"}</p>
                <p className="text-xs text-muted-foreground">{"求批改：楷書「春暁」"}</p>
              </div>
            </div>
            <button className="w-full py-3 border border-cinnabar/40 text-sm tracking-widest text-cinnabar hover:bg-cinnabar/5 transition-all">
              {"添削する"}
            </button>
          </div>

          {/* 共写长卷 */}
          <div className="bg-card border border-border/50 p-6 hover:border-border transition-all duration-500">
            <h3 className="text-lg tracking-wider text-foreground mb-3">{"共写長巻"}</h3>
            <p className="text-sm text-muted-foreground mb-4">{"みんなで一緒に長い書道作品を作ろう"}</p>
            <div className="p-4 bg-warm-cream/50 border border-border/30 mb-4">
              <span className="text-xs text-muted-foreground">{"今月のテーマ"}</span>
              <p className="text-sm font-light tracking-wider text-foreground mt-1">{"長恨歌"}</p>
              <p className="text-xs text-muted-foreground mt-1">{"参加者：89/120"}</p>
            </div>
            <button className="w-full py-3 border border-cinnabar/40 text-sm tracking-widest text-cinnabar hover:bg-cinnabar/5 transition-all">
              {"参加する"}
            </button>
          </div>
        </div>

        {/* Upload CTA */}
        <div className="mt-16 flex flex-col items-center gap-6">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-border to-transparent" />
          <button className="px-8 py-4 bg-foreground text-primary-foreground text-sm tracking-[0.2em] hover:bg-foreground/90 transition-colors">
            {"作品を投稿する"}
          </button>
          <p className="text-xs text-muted-foreground tracking-wider">
            {"写真をアップロードして、あなたの墨跡を共有しましょう"}
          </p>
        </div>
      </div>
    </section>
  )
}

function InkDropIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.5}
      className={className}
    >
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" />
    </svg>
  )
}

function CommentIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className={className}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function StampIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <path d="M9 9h6v6H9z" />
      <path d="M9 15h6" />
    </svg>
  )
}

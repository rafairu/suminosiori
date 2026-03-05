"use client"

import { useState } from "react"
import Image from "next/image"

const categories = [
  { id: "poetry", label: "詩歌対話", labelCn: "诗歌对话" },
  { id: "season", label: "二十四節気", labelCn: "二十四节气" },
  { id: "tea", label: "茶と書", labelCn: "茶与书" },
  { id: "compare", label: "漢詩と和歌", labelCn: "汉诗与和歌" },
]

const articles = {
  poetry: [
    {
      title: "王維と松尾芭蕉 ── 自然への眼差し",
      titleCn: "王维与松尾芭蕉 —— 对自然的凝视",
      excerpt:
        "王維の「空山不見人」と芭蕉の「古池や蛙飛び込む水の音」。二人の詩人は千年の時を超えて、自然の中の「空」と「静」を詠みました。",
      image: "/images/landscape-ink.jpg",
      readTime: "8分",
      tags: ["王維", "松尾芭蕉", "禅"],
    },
    {
      title: "李白の月と日本の月見文化",
      titleCn: "李白的月亮与日本的赏月文化",
      excerpt:
        "「静夜思」に詠まれた月は、日本の月見にも繋がる東アジア共通の文化的シンボルです。中秋の名月と漢詩の世界を探りましょう。",
      image: "/images/plum-blossom.jpg",
      readTime: "6分",
      tags: ["李白", "月見", "中秋"],
    },
    {
      title: "杜甫の憂国と芭蕉の無常",
      titleCn: "杜甫的忧国与芭蕉的无常",
      excerpt:
        "杜甫の「国破山河在」と芭蕉の「旅に病んで夢は枯野をかけめぐる」。異なる時代、異なる背景から生まれた詩人たちの共通の人間性。",
      image: "/images/landscape-ink.jpg",
      readTime: "7分",
      tags: ["杜甫", "松尾芭蕉", "憂国"],
    },
  ],
  season: [
    {
      title: "清明 ── 春を敬い、先人を偲ぶ",
      titleCn: "清明 —— 敬春缅古",
      excerpt:
        "清明節は単なるお墓参りの日ではありません。杜牧の「清明時節雨紛紛」から始まる、春の詩情と生命の哲学について。",
      image: "/images/plum-blossom.jpg",
      readTime: "7分",
      tags: ["清明", "杜牧", "節気"],
    },
    {
      title: "霜降と漢詩の秋の美学",
      titleCn: "霜降与汉诗的秋日美学",
      excerpt:
        "秋の終わり、霜が降りる頃。「停車坐愛楓林晩」に詠まれた紅葉の美しさと、日本の紅葉狩りの文化的つながり。",
      image: "/images/landscape-ink.jpg",
      readTime: "5分",
      tags: ["霜降", "紅葉", "杜牧"],
    },
    {
      title: "立春と新年の詩情",
      titleCn: "立春与新年的诗情",
      excerpt:
        "立春は一年の始まり。漢詩に詠まれる春の到来と、日本の節分・春分の文化的繋がりを探ります。",
      image: "/images/plum-blossom.jpg",
      readTime: "6分",
      tags: ["立春", "新年", "春"],
    },
    {
      title: "夏至と暑さの詩",
      titleCn: "夏至与暑热之诗",
      excerpt:
        "夏至は一年で最も昼の長い日。漢詩に見られる夏の暑さと蝉の声、そして日本の夏の風物詩との共通点。",
      image: "/images/landscape-ink.jpg",
      readTime: "5分",
      tags: ["夏至", "夏", "蝉"],
    },
  ],
  tea: [
    {
      title: "茶聖・陸羽と日本茶道の源流",
      titleCn: "茶圣陆羽与日本茶道的源流",
      excerpt:
        "『茶経』を著した陸羽の思想は、栄西、千利休へと繋がり、日本の茶道を形作りました。一碗の茶に宿る千年の文化交流。",
      image: "/images/calligraphy-tools.jpg",
      readTime: "10分",
      tags: ["陸羽", "茶道", "文化交流"],
    },
    {
      title: "茶室と書道の融合",
      titleCn: "茶室与书道的融合",
      excerpt:
        "茶室の壁に掛けられる掛軸は、茶道の重要な要素です。漢詩と書道がどのように茶室の空間を演出しているかを探ります。",
      image: "/images/hero-calligraphy.jpg",
      readTime: "8分",
      tags: ["茶室", "書道", "掛軸"],
    },
  ],
  compare: [
    {
      title: "五言絶句と俳句 ── 簡潔の美学",
      titleCn: "五言绝句与俳句 —— 简洁之美",
      excerpt:
        "わずか二十字の五言絶句と十七音の俳句。東アジアが生んだ「短詩」の伝統に共通する、余白と余韻の美を比較します。",
      image: "/images/poetry-scroll.jpg",
      readTime: "9分",
      tags: ["五言絶句", "俳句", "比較文学"],
    },
    {
      title: "「もののあはれ」と「意境」",
      titleCn: "「物哀」与「意境」",
      excerpt:
        "日本美学の核心「もののあはれ」と中国詩学の「意境」。二つの概念は驚くほど近いところで、自然と人間の感応を捉えています。",
      image: "/images/hero-calligraphy.jpg",
      readTime: "11分",
      tags: ["美学", "もののあはれ", "意境"],
    },
    {
      title: "漢詩と和歌の季語",
      titleCn: "汉诗与和歌的季语",
      excerpt:
        "漢詩の四季の描写と、和歌の季語。東アジアの詩歌に共通する季節感と、それぞれの文化の特色を比較します。",
      image: "/images/plum-blossom.jpg",
      readTime: "7分",
      tags: ["季語", "四季", "比較文学"],
    },
  ],
}

export function CultureBridgeSection() {
  const [activeCategory, setActiveCategory] = useState("poetry")
  const currentArticles = articles[activeCategory as keyof typeof articles]

  return (
    <section id="culture-bridge" className="relative py-24 lg:py-32 bg-warm-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 mb-20">
          <span className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
            CHISHIKI ZUFU
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-wider text-foreground text-center text-balance">
            {"知識図譜 / 文化之桥"}
          </h2>
          <p className="text-sm tracking-wider text-muted-foreground text-center max-w-md">
            {"漢詩の奥深さと、中日文化の繋がりを探る"}
          </p>
          <div className="w-8 h-px bg-cinnabar/50 mt-2" />
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`group flex flex-col items-center gap-1 transition-all duration-300 ${
                activeCategory === cat.id
                  ? "text-foreground"
                  : "text-muted-foreground/50 hover:text-muted-foreground"
              }`}
            >
              <span className="text-sm tracking-wider">{cat.label}</span>
              <span className="text-[9px] text-muted-foreground/50 tracking-wider">
                {cat.labelCn}
              </span>
              <div
                className={`w-4 h-px mt-1 transition-all duration-300 ${
                  activeCategory === cat.id ? "bg-cinnabar w-6" : "bg-transparent"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 animate-ink-fade">
          {currentArticles.map((article, i) => (
            <article
              key={i}
              className="group bg-card border border-border/50 overflow-hidden hover:border-border/80 transition-all duration-500 cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-background/70 backdrop-blur-sm text-[9px] tracking-widest text-foreground border border-border/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg tracking-wider text-foreground leading-relaxed group-hover:text-cinnabar transition-colors duration-300">
                    {article.title}
                  </h3>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap mt-1">
                    {article.readTime}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground/60 tracking-wider">
                  {article.titleCn}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
                <div className="pt-4 border-t border-border/50">
                  <span className="text-xs tracking-[0.2em] text-muted-foreground group-hover:text-cinnabar transition-colors duration-300">
                    {"続きを読む →"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Cultural Timeline Teaser */}
        <div className="mt-24 flex flex-col items-center gap-8">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-border to-transparent" />
          <h3 className="text-xl tracking-wider text-foreground text-center">
            {"文化年表 / Cultural Timeline"}
          </h3>
          <div className="w-full max-w-4xl">
            <div className="relative flex items-center gap-0">
              {/* Timeline line */}
              <div className="absolute top-1/2 left-0 right-0 h-px bg-border" />

              {/* Timeline nodes */}
              <div className="relative flex justify-between w-full">
                {[
                  { year: "前221", event: "秦の統一", eventCn: "秦朝统一" },
                  { year: "618", event: "唐の時代", eventCn: "唐朝" },
                  { year: "894", event: "遣唐使廃止", eventCn: "废止遣唐使" },
                  { year: "1191", event: "栄西と茶", eventCn: "荣西与茶" },
                  { year: "1600", event: "江戸の漢学", eventCn: "江户汉学" },
                ].map((node, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 relative z-10">
                    <span className="text-[9px] tracking-wider text-muted-foreground">
                      {node.year}
                    </span>
                    <div className="w-3 h-3 rounded-full bg-card border-2 border-cinnabar/60" />
                    <span className="text-[10px] tracking-wider text-foreground text-center whitespace-nowrap">
                      {node.event}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

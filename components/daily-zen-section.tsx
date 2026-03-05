"use client"

import Image from "next/image"
import { useState } from "react"

const poems = [
  {
    id: 1,
    title: "鹿柴",
    titleJa: "鹿柴（ろくさい）",
    poet: "王維",
    poetJa: "王維（おうい）",
    dynasty: "唐",
    original: ["空山不見人", "但聞人語響", "返景入深林", "復照青苔上"],
    kundoku: [
      "空山 人を見ず",
      "但だ 人語の響くを聞く",
      "返景 深林に入り",
      "復た 青苔の上を照らす",
    ],
    modernJa:
      "人のいない静かな山。ただ話し声だけが遠くから聞こえてくる。夕日の光が奥深い林の中に差し込み、再び青い苔の上を照らしている。",
    appreciation:
      "王維が描くのは「空」と「静」の世界。人がいないのに声だけが聞こえ、光が闇の中に差し込む。禅の境地にも通じる、感覚の対比が美しい名作です。",
    season: "秋",
    image: "/images/landscape-ink.jpg",
  },
  {
    id: 2,
    title: "静夜思",
    titleJa: "静夜思（せいやし）",
    poet: "李白",
    poetJa: "李白（りはく）",
    dynasty: "唐",
    original: ["床前明月光", "疑是地上霜", "挙頭望明月", "低頭思故郷"],
    kundoku: [
      "床前 明月の光",
      "疑うらくは 是れ地上の霜かと",
      "頭を挙げて 明月を望み",
      "頭を低れて 故郷を思う",
    ],
    modernJa:
      "寝床の前に差し込む明るい月の光。まるで地上に降りた霜のようだ。頭を上げて明るい月を見つめ、頭を下げて故郷を思う。",
    appreciation:
      "李白の代表作。月光と郷愁という普遍的なテーマを、極めてシンプルな言葉で詠み上げた永遠の名詩です。",
    season: "秋",
    image: "/images/poetry-scroll.jpg",
  },
  {
    id: 3,
    title: "春晓",
    titleJa: "春暁（しゅんぎょう）",
    poet: "孟浩然",
    poetJa: "孟浩然（もうこうねん）",
    dynasty: "唐",
    original: ["春眠不覺曉", "處處聞啼鳥", "夜來風雨聲", "花落知多少"],
    kundoku: [
      "春の眠り 暁を覺えず",
      "處處に 啼く鳥を聞く",
      "夜来の 風雨の聲",
      "花の落ちるを 知ること多少か",
    ],
    modernJa:
      "春の夜はぐっすり眠って、夜明けを知らなかった。あちこちから鳥のさえずりが聞こえてくる。昨夜の風雨の音を思い出し、いくつの花が散っただろうか。",
    appreciation:
      "孟浩然の代表作。春の朝の情景を鮮やかに描き出し、自然の移ろいと生命の無常を感じさせる名作です。",
    season: "春",
    image: "/images/plum-blossom.jpg",
  },
  {
    id: 4,
    title: "望嶽",
    titleJa: "望嶽（ぼうがく）",
    poet: "杜甫",
    poetJa: "杜甫（とふ）",
    dynasty: "唐",
    original: ["岱宗夫如何", "齊魯青未了", "造化鍾神秀", "陰陽割昏曉"],
    kundoku: [
      "岱宗 其れ如何なるや",
      "斉魯 青未了なり",
      "造化 神秀を鍾す",
      "陰陽 昏暁を割る",
    ],
    modernJa:
      "泰山はどのような姿なのだろうか。斉魯の土地を越えても青々と続いている。大自然は泰山に神々しい美しさを集中させ、山の陰と陽で昼と夜が分かれている。",
    appreciation:
      "杜甫が泰山の雄大さを讃えた名作。自然の偉大さを感じさせるとともに、詩人の広い胸襟を表現しています。",
    season: "春",
    image: "/images/landscape-ink.jpg",
  },
]

const dailyCharacters = [
  {
    character: "風",
    pinyin: "feng",
    kunyomi: "かぜ (kaze)",
    onyomi: "フウ (fuu) / フ (fu)",
    meaning: "風 / Wind",
    strokeCount: 9,
    radicalJa: "風（かぜ）",
    usage: "「春風」「風流」「風雅」",
    culturalNote:
      "風は中国文化において、変化と自由の象徴です。「国風」は民間の歌謡を指し、「風骨」は人格の高潔さを表します。書道では、横画の力強さと撇画の繊細さのバランスが求められます。",
    strokes: [
      "㇐", "㇑", "㇒", "㇐", "㇑", "㇓", "㇓", "㇓", "㇓"
    ],
    image: "/images/calligraphy-tools.jpg"
  },
  {
    character: "月",
    pinyin: "yue",
    kunyomi: "つき (tsuki)",
    onyomi: "ゲツ (getsu) / ガツ (gatsu)",
    meaning: "月 / Moon",
    strokeCount: 4,
    radicalJa: "月（つき）",
    usage: "「明月」「月光」「月夜」",
    culturalNote:
      "月は中国文化において、郷愁や叙情の象徴です。李白の「静夜思」など、多くの名詩に登場します。書道では、円を描くような筆遣いで、柔和な印象を与えます。",
    strokes: [
      "㇑", "㇓", "㇓", "㇓"
    ],
    image: "/images/poetry-scroll.jpg"
  },
  {
    character: "山",
    pinyin: "shan",
    kunyomi: "やま (yama)",
    onyomi: "サン (san) / セン (sen)",
    meaning: "山 / Mountain",
    strokeCount: 3,
    radicalJa: "山（やま）",
    usage: "「高山」「山頂」「山水」",
    culturalNote:
      "山は中国文化において、崇高さと不動の象徴です。山水画は中国絵画の重要なジャンルです。書道では、三つの山の形を表現し、安定感と力強さを示します。",
    strokes: [
      "㇑", "㇓", "㇓"
    ],
    image: "/images/landscape-ink.jpg"
  },
  {
    character: "花",
    pinyin: "hua",
    kunyomi: "はな (hana)",
    onyomi: "カ (ka)",
    meaning: "花 / Flower",
    strokeCount: 7,
    radicalJa: "艸（くさ）",
    usage: "「花開く」「花咲く」「花香り」",
    culturalNote:
      "花は中国文化において、美と生命力の象徴です。特に梅花は冬の厳しさに耐えて咲く姿から、高潔さの象徴とされています。書道では、繊細な筆遣いで花の優雅さを表現します。",
    strokes: [
      "㇑", "㇓", "㇒", "㇐", "㇐", "㇓", "㇓"
    ],
    image: "/images/plum-blossom.jpg"
  },
]

export function DailyZenSection() {
  const [activePoemIndex, setActivePoemIndex] = useState(0)
  const [activeCharacterIndex, setActiveCharacterIndex] = useState(0)
  const [activeTab, setActiveTab] = useState<"poem" | "character">('poem')
  const poem = poems[activePoemIndex]
  const dailyCharacter = dailyCharacters[activeCharacterIndex]

  return (
    <section id="daily-zen" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 mb-20">
          <span className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
            Daily Zen
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-wider text-foreground text-center text-balance">
            {"毎日一詩 / 毎日一字"}
          </h2>
          <p className="text-sm tracking-wider text-muted-foreground text-center max-w-md">
            {"日々の暮らしに、一首の詩と一つの字を"}
          </p>
          <div className="w-8 h-px bg-cinnabar/50 mt-2" />
        </div>

        {/* Tab Switch */}
        <div className="flex items-center justify-center gap-8 mb-16">
          <button
            onClick={() => setActiveTab("poem")}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              activeTab === "poem"
                ? "text-foreground"
                : "text-muted-foreground/50 hover:text-muted-foreground"
            }`}
          >
            <span className="text-lg tracking-wider">{"毎日一詩"}</span>
            <div
              className={`w-6 h-px transition-all duration-300 ${
                activeTab === "poem" ? "bg-cinnabar" : "bg-transparent"
              }`}
            />
          </button>
          <div className="w-px h-6 bg-border" />
          <button
            onClick={() => setActiveTab("character")}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              activeTab === "character"
                ? "text-foreground"
                : "text-muted-foreground/50 hover:text-muted-foreground"
            }`}
          >
            <span className="text-lg tracking-wider">{"毎日一字"}</span>
            <div
              className={`w-6 h-px transition-all duration-300 ${
                activeTab === "character" ? "bg-cinnabar" : "bg-transparent"
              }`}
            />
          </button>
        </div>

        {/* Daily Poem Content */}
        {activeTab === "poem" && (
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start animate-ink-fade">
            {/* Left: Poem Image */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={poem.image}
                alt={poem.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
              {/* Poem overlaid on image */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex flex-col gap-2">
                  {poem.original.map((line, i) => (
                    <p
                      key={i}
                      className="text-xl md:text-2xl tracking-[0.3em] text-primary-foreground/90 font-light"
                    >
                      {line}
                    </p>
                  ))}
                  <p className="text-sm text-primary-foreground/60 mt-4 tracking-wider">
                    {"—— "}{poem.poet}{"（"}{poem.dynasty}{"）"}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interpretation */}
            <div className="flex flex-col gap-8 lg:pt-8">
              <div>
                <div className="flex items-baseline gap-3 mb-2">
                  <h3 className="text-2xl tracking-wider text-foreground">
                    {poem.titleJa}
                  </h3>
                  <span className="text-sm text-cinnabar tracking-wider">
                    {poem.poetJa}
                  </span>
                </div>
                <span className="inline-block px-3 py-1 text-[10px] tracking-widest text-muted-foreground border border-border">
                  {poem.season}
                </span>
              </div>

              {/* Kundoku */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-2">
                  {"訓読 / Kundoku"}
                </span>
                {poem.kundoku.map((line, i) => (
                  <p
                    key={i}
                    className="text-base tracking-wider text-foreground/80 leading-relaxed"
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Modern Japanese */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                  {"現代語訳"}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {poem.modernJa}
                </p>
              </div>

              {/* Appreciation */}
              <div className="flex flex-col gap-2 pt-6 border-t border-border">
                <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                  {"鑑賞"}
                </span>
                <p className="text-sm leading-relaxed text-foreground/70">
                  {poem.appreciation}
                </p>
              </div>

              {/* Poem Navigation */}
              <div className="flex items-center gap-4 pt-4">
                {poems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePoemIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === activePoemIndex
                        ? "bg-cinnabar scale-125"
                        : "bg-border hover:bg-muted-foreground/30"
                    }`}
                    aria-label={`Go to poem ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Daily Character Content */}
        {activeTab === "character" && (
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center animate-ink-fade">
            {/* Left: Character Display */}
            <div className="flex flex-col items-center gap-8">
              <div className="relative w-64 h-64 md:w-80 md:h-80 border border-border/50 flex items-center justify-center bg-card">
                {/* Grid lines for calligraphy practice */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-border/30" />
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-border/30" />
                  <div className="absolute inset-0 border border-dashed border-border/20 m-8" />
                </div>
                <span className="text-8xl md:text-9xl text-foreground font-light" style={{ fontFamily: "var(--font-noto-serif-sc, serif)" }}>
                  {dailyCharacter.character}
                </span>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span>{"筆画数："}{dailyCharacter.strokeCount}</span>
                <span className="text-border">|</span>
                <span>{"部首："}{dailyCharacter.radicalJa}</span>
              </div>
            </div>

            {/* Right: Character Info */}
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-3xl tracking-wider text-foreground mb-2">
                  {dailyCharacter.character}
                </h3>
                <p className="text-sm text-muted-foreground tracking-wider">
                  {dailyCharacter.meaning}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                    {"音読み"}
                  </span>
                  <p className="text-base text-foreground tracking-wider">{dailyCharacter.onyomi}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                    {"訓読み"}
                  </span>
                  <p className="text-base text-foreground tracking-wider">{dailyCharacter.kunyomi}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                  {"常用語"}
                </span>
                <p className="text-base tracking-wider text-foreground/80">
                  {dailyCharacter.usage}
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-6 border-t border-border">
                <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                  {"文化メモ"}
                </span>
                <p className="text-sm leading-relaxed text-foreground/70">
                  {dailyCharacter.culturalNote}
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-6 py-3 bg-foreground text-primary-foreground text-sm tracking-widest hover:bg-foreground/90 transition-colors">
                  {"臨摹する"}
                </button>
                <button className="px-6 py-3 border border-border text-sm tracking-widest text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">
                  {"字帖をダウンロード"}
                </button>
                <button className="px-6 py-3 border border-cinnabar/40 text-sm tracking-widest text-cinnabar hover:bg-cinnabar/5 transition-all">
                  {"筆画演示"}
                </button>
              </div>

              {/* Stroke Order Animation */}
              <div className="mt-6 p-4 border border-border/50 bg-card/50">
                <h4 className="text-sm tracking-wider text-foreground mb-3">{"筆画順"}</h4>
                <div className="flex flex-wrap gap-2">
                  {dailyCharacter.strokes.map((stroke, index) => (
                    <div key={index} className="w-8 h-8 flex items-center justify-center border border-border/30 text-sm">
                      {stroke}
                    </div>
                  ))}
                </div>
              </div>

              {/* Character Navigation */}
              <div className="flex items-center gap-4 pt-6">
                {dailyCharacters.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveCharacterIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === activeCharacterIndex
                        ? "bg-cinnabar scale-125"
                        : "bg-border hover:bg-muted-foreground/30"
                    }`}
                    aria-label={`Go to character ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

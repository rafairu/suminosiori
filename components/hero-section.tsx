import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0">
        <Image
          src="/images/paper-texture.jpg"
          alt=""
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center">
        <div className="stagger-children flex flex-col items-center gap-8">
          {/* Decorative seal mark */}
          <div className="w-12 h-12 border border-cinnabar/40 flex items-center justify-center rotate-3">
            <span className="text-cinnabar text-lg font-bold" style={{ writingMode: "vertical-rl" }}>
              {"墨栞"}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wider text-foreground leading-tight text-balance">
            {"墨の栞"}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl tracking-[0.3em] text-muted-foreground font-light">
            Sumi no Shiori
          </p>

          {/* Tagline */}
          <div className="max-w-lg flex flex-col gap-3">
            <p className="text-base md:text-lg tracking-wider text-foreground/80 leading-relaxed">
              {"中国の伝統美と出会う場所"}
            </p>
            <p className="text-sm tracking-wider text-muted-foreground leading-relaxed">
              {"遇见中国传统美的地方"}
            </p>
          </div>

          {/* Divider */}
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-border to-transparent" />

          {/* Category pills */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {[
              { cn: "书法", ja: "書道" },
              { cn: "诗词", ja: "漢詩" },
              { cn: "篆刻", ja: "篆刻" },
              { cn: "水墨画", ja: "水墨画" },
            ].map((item) => (
              <span
                key={item.cn}
                className="px-5 py-2 border border-border/80 text-sm tracking-widest text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-500 cursor-pointer"
              >
                {item.ja}
                <span className="text-xs text-muted-foreground/50 ml-2">{item.cn}</span>
              </span>
            ))}
          </div>

          {/* Scroll hint */}
          <div className="mt-8 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground/50 uppercase">
              Scroll
            </span>
            <div className="w-px h-6 bg-muted-foreground/20" />
          </div>
        </div>
      </div>
    </section>
  )
}

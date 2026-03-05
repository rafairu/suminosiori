import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xl font-bold tracking-wider text-foreground">
                {"墨の栞"}
              </span>
              <span className="text-[9px] tracking-[0.2em] text-muted-foreground uppercase">
                Sumi no Shiori
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {"中国の伝統美と出会う場所。書道、漢詩、篆刻、水墨画を通じて、中日の文化的絆を深めます。"}
            </p>
            {/* Seal */}
            <div className="w-10 h-10 border border-cinnabar/40 flex items-center justify-center rotate-3 mt-2">
              <span
                className="text-cinnabar text-sm font-bold"
                style={{ writingMode: "vertical-rl" }}
              >
                {"墨栞"}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              {"コンテンツ"}
            </span>
            <nav className="flex flex-col gap-3">
              {[
                { href: "#daily-zen", label: "毎日一詩" },
                { href: "#daily-zen", label: "毎日一字" },
                { href: "#ink-circle", label: "墨の輪" },
                { href: "#digital-shodo", label: "筆墨実験室" },
                { href: "#culture-bridge", label: "知識図譜" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wider"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Topics */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              {"テーマ"}
            </span>
            <nav className="flex flex-col gap-3">
              {["書道", "漢詩", "篆刻", "水墨画", "文房四宝"].map((topic) => (
                <span
                  key={topic}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wider cursor-pointer"
                >
                  {topic}
                </span>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              {"つながる"}
            </span>
            <nav className="flex flex-col gap-3">
              {[
                "コミュニティガイド",
                "お問い合わせ",
                "プライバシー",
                "利用規約",
              ].map((item) => (
                <span
                  key={item}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wider cursor-pointer"
                >
                  {item}
                </span>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-wider text-muted-foreground/50">
            {"© 2026 墨の栞 (Sumi no Shiori). All rights reserved."}
          </p>
          <p className="text-[10px] tracking-wider text-muted-foreground/50 italic">
            {"「一期一会、一筆一心」"}
          </p>
        </div>
      </div>
    </footer>
  )
}

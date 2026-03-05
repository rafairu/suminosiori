"use client"

import { useRef, useState, useCallback, useEffect } from "react"

interface Point {
  x: number
  y: number
  pressure: number
}

const brushStyles = [
  { id: "kaisho", name: "楷書", nameCn: "楷书", width: 4 },
  { id: "gyosho", name: "行書", nameCn: "行书", width: 3 },
  { id: "sosho", name: "草書", nameCn: "草书", width: 2 },
  { id: "tensho", name: "篆書", nameCn: "篆书", width: 5 },
]

const bgmTracks = [
  { id: "guqin", name: "古琴", nameJa: "古琴" },
  { id: "pipa", name: "琵琶", nameJa: "琵琶" },
  { id: "shakuhachi", name: "尺八", nameJa: "尺八" },
  { id: "silence", name: "静寂", nameJa: "静寂" },
]

export function DigitalShodoSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [activeBrush, setActiveBrush] = useState(brushStyles[0])
  const [activeTrack, setActiveTrack] = useState(bgmTracks[3])
  const [inkOpacity, setInkOpacity] = useState(0.9)
  const [showGrid, setShowGrid] = useState(true)
  const [inkSpread, setInkSpread] = useState(0.5)
  const [isPlaying, setIsPlaying] = useState(false)
  const lastPoint = useRef<Point | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    // Draw paper texture
    ctx.fillStyle = "#f5f0e8"
    ctx.fillRect(0, 0, rect.width, rect.height)

    if (showGrid) {
      drawGrid(ctx, rect.width, rect.height)
    }
  }, [showGrid])

  const drawGrid = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.strokeStyle = "rgba(180, 170, 155, 0.2)"
    ctx.lineWidth = 0.5

    // Center cross
    ctx.beginPath()
    ctx.moveTo(w / 2, 0)
    ctx.lineTo(w / 2, h)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(0, h / 2)
    ctx.lineTo(w, h / 2)
    ctx.stroke()

    // Diagonal guides
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(w, h)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(w, 0)
    ctx.lineTo(0, h)
    ctx.stroke()
    ctx.setLineDash([])

    // Border
    ctx.strokeStyle = "rgba(180, 170, 155, 0.3)"
    ctx.lineWidth = 1
    ctx.strokeRect(2, 2, w - 4, h - 4)
  }

  const getPoint = useCallback(
    (e: React.MouseEvent | React.TouchEvent): Point => {
      const canvas = canvasRef.current!
      const rect = canvas.getBoundingClientRect()
      if ("touches" in e) {
        const touch = e.touches[0]
        return {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
          pressure: (touch as unknown as { force: number }).force || 0.5,
        }
      }
      return {
        x: (e as React.MouseEvent).clientX - rect.left,
        y: (e as React.MouseEvent).clientY - rect.top,
        pressure: 0.5,
      }
    },
    []
  )

  const startDrawing = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault()
      setIsDrawing(true)
      lastPoint.current = getPoint(e)
    },
    [getPoint]
  )

  const draw = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault()
      if (!isDrawing || !lastPoint.current) return

      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const currentPoint = getPoint(e)
      const pressure = currentPoint.pressure || 0.5

      // Simulate brush dynamics
      const baseWidth = activeBrush.width
      const width = baseWidth + pressure * 6
      const distance = Math.sqrt(
        Math.pow(currentPoint.x - lastPoint.current.x, 2) +
          Math.pow(currentPoint.y - lastPoint.current.y, 2)
      )
      
      // Limit speed influence to prevent too thin lines
      const speedFactor = Math.min(1, distance * 0.05)
      const dynamicWidth = Math.max(baseWidth * 0.5, width - speedFactor * 3)

      ctx.beginPath()
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y)

      // Draw multiple segments for smooth lines at high speed
      if (distance > 10) {
        const segments = Math.ceil(distance / 10)
        for (let i = 1; i <= segments; i++) {
          const t = i / segments
          const x = lastPoint.current.x + (currentPoint.x - lastPoint.current.x) * t
          const y = lastPoint.current.y + (currentPoint.y - lastPoint.current.y) * t
          ctx.lineTo(x, y)
        }
      } else {
        // Smooth curve for short distances
        const midX = (lastPoint.current.x + currentPoint.x) / 2
        const midY = (lastPoint.current.y + currentPoint.y) / 2
        ctx.quadraticCurveTo(lastPoint.current.x, lastPoint.current.y, midX, midY)
      }

      // Main stroke
      ctx.strokeStyle = `rgba(30, 25, 20, ${inkOpacity})`
      ctx.lineWidth = dynamicWidth
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.stroke()

      // Ink spread effect
      if (inkSpread > 0) {
        const spreadWidth = dynamicWidth * (1 + inkSpread)
        ctx.strokeStyle = `rgba(30, 25, 20, ${inkOpacity * 0.3})`
        ctx.lineWidth = spreadWidth
        ctx.stroke()
      }

      lastPoint.current = currentPoint
    },
    [isDrawing, activeBrush, inkOpacity, inkSpread, getPoint]
  )

  const stopDrawing = useCallback(() => {
    setIsDrawing(false)
    lastPoint.current = null
  }, [])

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    ctx.fillStyle = "#f5f0e8"
    ctx.fillRect(0, 0, rect.width, rect.height)

    if (showGrid) {
      drawGrid(ctx, rect.width, rect.height)
    }
  }, [showGrid])

  return (
    <section id="digital-shodo" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 mb-20">
          <span className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
            BOKUMAKU JIKKENSHITSU
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-wider text-foreground text-center text-balance">
            {"筆墨実験室 / 数字化笔墨实验室"}
          </h2>
          <p className="text-sm tracking-wider text-muted-foreground text-center max-w-md">
            {"画面に筆を走らせ、墨と宣紙の出会いを体験する"}
          </p>
          <div className="w-8 h-px bg-cinnabar/50 mt-2" />
        </div>

        <div className="grid lg:grid-cols-[1fr_280px] gap-8">
          {/* Canvas Area */}
          <div className="flex flex-col gap-4">
            <div className="relative bg-card border border-border/50 overflow-hidden">
              <canvas
                ref={canvasRef}
                className="w-full aspect-square lg:aspect-[4/3] cursor-crosshair touch-none"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
            </div>
            {/* Canvas actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={clearCanvas}
                  className="px-4 py-2 border border-border text-xs tracking-widest text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
                >
                  {"新しい紙"}
                </button>
                <button className="px-4 py-2 border border-border text-xs tracking-widest text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">
                  {"保存する"}
                </button>
              </div>
              <button className="px-4 py-2 bg-foreground text-primary-foreground text-xs tracking-widest hover:bg-foreground/90 transition-colors">
                {"墨圈に共有"}
              </button>
            </div>
          </div>

          {/* Tools Panel */}
          <div className="flex flex-col gap-8">
            {/* Brush Style */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                {"書体 / Brush Style"}
              </span>
              <div className="flex flex-col gap-2">
                {brushStyles.map((brush) => (
                  <button
                    key={brush.id}
                    onClick={() => setActiveBrush(brush)}
                    className={`flex items-center justify-between px-4 py-3 border transition-all duration-300 ${
                      activeBrush.id === brush.id
                        ? "border-foreground/30 bg-secondary"
                        : "border-border/50 hover:border-border"
                    }`}
                  >
                    <span className="text-sm tracking-wider text-foreground">
                      {brush.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {brush.nameCn}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Ink Opacity */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                {"墨の濃淡"}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground">{"淡"}</span>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={inkOpacity}
                  onChange={(e) => setInkOpacity(parseFloat(e.target.value))}
                  className="flex-1"
                />
                <span className="text-xs text-muted-foreground">{"濃"}</span>
              </div>
              <div className="flex items-center gap-2">
                {[0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
                  <button
                    key={v}
                    onClick={() => setInkOpacity(v)}
                    className="w-8 h-8 rounded-full border border-border/50 transition-all hover:scale-110"
                    style={{ backgroundColor: `rgba(30, 25, 20, ${v})` }}
                    aria-label={`Set ink opacity to ${v * 100}%`}
                  />
                ))}
              </div>
            </div>

            {/* Ink Spread */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                {"墨のにじみ"}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground">{"少"}</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={inkSpread}
                  onChange={(e) => setInkSpread(parseFloat(e.target.value))}
                  className="flex-1"
                />
                <span className="text-xs text-muted-foreground">{"多"}</span>
              </div>
            </div>

            {/* Grid toggle */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                {"米字格"}
              </span>
              <button
                onClick={() => setShowGrid(!showGrid)}
                className={`w-10 h-5 rounded-full transition-all duration-300 ${
                  showGrid ? "bg-foreground" : "bg-border"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-primary-foreground transition-transform duration-300 ml-0.5 ${
                    showGrid ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* BGM */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                {"静心音楽 / BGM"}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {bgmTracks.map((track) => (
                  <button
                    key={track.id}
                    onClick={() => setActiveTrack(track)}
                    className={`px-3 py-2 border text-xs tracking-wider transition-all duration-300 ${
                      activeTrack.id === track.id
                        ? "border-cinnabar/40 text-cinnabar bg-cinnabar/5"
                        : "border-border/50 text-muted-foreground hover:text-foreground hover:border-border"
                    }`}
                  >
                    {track.nameJa}
                  </button>
                ))}
              </div>
            </div>

            {/* Zen reminder */}
            <div className="mt-auto pt-6 border-t border-border/50">
              <p className="text-xs leading-relaxed text-muted-foreground/70 italic">
                {"「一筆一筆、心を込めて。書道は瞑想であり、墨は心の鏡である。」"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

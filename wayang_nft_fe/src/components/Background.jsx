import { useEffect, useRef } from "react"

/**
 * Background.jsx
 *
 * - Draws a tiled kawung motif on canvas.
 * - Moves the pattern slowly (vertical parallax-like motion).
 * - Adds a CSS gradient overlay to fade the pattern toward the bottom.
 *
 * Usage: <Background speed={0.2} density={80} opacity={0.14} />
 *
 * Props:
 * - speed: number (px per frame-ish multiplier, default 0.25) — smaller = slower
 * - density: number (spacing between motifs in px, default 120)
 * - opacity: number 0..1 (pattern opacity, default 0.12)
 */

const Background = ({ speed = 0.25, density = 120, opacity = 0.12 }) => {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const offsetRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")

    // Colors palette: gold, brown, black-ish, white-ish
    const colors = {
      gold: "#E6B85C",
      brown: "#8B5E3C",
      dark: "#1F1F1F",
      white: "#F6F4EE",
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.ceil(window.innerWidth * dpr)
      canvas.height = Math.ceil(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0) // keep drawing in CSS pixels
      // redraw immediately after resize
      drawFrame()
    }

    // single kawung motif draw function (centered at cx,cy)
    const drawKawung = (cx, cy, radius, fillColor, strokeColor) => {
      // central petal - make four circular-lobe shape (kawung classic)
      ctx.save()
      ctx.translate(cx, cy)
      ctx.fillStyle = fillColor
      ctx.strokeStyle = strokeColor
      ctx.lineWidth = 1.25

      // draw four circles (top/right/bottom/left)
      const r = radius
      ctx.beginPath()
      ctx.arc(0, -r, r, 0, Math.PI * 2) // top
      ctx.arc(r, 0, r, 0, Math.PI * 2) // right
      ctx.arc(0, r, r, 0, Math.PI * 2) // bottom
      ctx.arc(-r, 0, r, 0, Math.PI * 2) // left
      ctx.closePath()
      ctx.fill()

      // inner small circle to create kawung "hole"
      ctx.beginPath()
      ctx.fillStyle = ctx.strokeStyle // use stroke color for center
      ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2)
      ctx.fill()

      // subtle outline
      ctx.beginPath()
      ctx.arc(0, -r, r, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(r, 0, r, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(0, r, r, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(-r, 0, r, 0, Math.PI * 2)
      ctx.stroke()

      ctx.restore()
    }

    const drawFrame = () => {
      const w = canvas.width / (window.devicePixelRatio || 1)
      const h = canvas.height / (window.devicePixelRatio || 1)

      ctx.clearRect(0, 0, w, h)

      // Slight background tint (very subtle)
      ctx.fillStyle = "rgba(246,244,238,0.98)" // near-white base
      ctx.fillRect(0, 0, w, h)

      // pattern spacing & offset
      const spacing = density
      const r = Math.max(12, spacing * 0.22) // radius based on spacing
      const offset = offsetRef.current

      // tile across and down; include overhang to cover movement
      for (let y = -spacing * 2; y < h + spacing * 2; y += spacing) {
        for (let x = -spacing * 2; x < w + spacing * 2; x += spacing) {
          // alternate coloring for subtle variety
          // pick color by tile coordinates for stable but varied look
          const idx = ((Math.floor(x / spacing) + Math.floor(y / spacing)) % 4 + 4) % 4
          let fill = colors.gold
          let stroke = colors.brown
          if (idx === 1) {
            fill = colors.white
            stroke = colors.dark
          } else if (idx === 2) {
            fill = colors.brown
            stroke = colors.dark
          } else if (idx === 3) {
            fill = colors.gold
            stroke = colors.dark
          }

          // position shifted by offset for smooth vertical movement
          const px = x + (offset % spacing)
          const py = y + (offset % (spacing * 2)) // different modulation

          ctx.globalAlpha = opacity // global opacity for pattern
          drawKawung(px, py, r, fill, stroke)
        }
      }

      ctx.globalAlpha = 1
    }

    // animation loop (vertical slow motion)
    const animate = () => {
      offsetRef.current += speed
      drawFrame()
      rafRef.current = requestAnimationFrame(animate)
    }

    // init
    resize()
    window.addEventListener("resize", resize)
    rafRef.current = requestAnimationFrame(animate)

    // cleanup
    return () => {
      window.removeEventListener("resize", resize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed, density, opacity])

  // The container also includes a CSS overlay that fades towards bottom.
  // Place <Background /> as a fixed -z-10 element behind page content.
  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-20"
        aria-hidden="true"
      />
      {/* gradient overlay to fade the pattern toward bottom (pointer-events none) */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -10,
          pointerEvents: "none",
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 30%, rgba(255,245,230,0.65) 65%, rgba(255,245,230,1) 100%)",
          mixBlendMode: "normal",
        }}
      />
    </>
  )
}

export default Background

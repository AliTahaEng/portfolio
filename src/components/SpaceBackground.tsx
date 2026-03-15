import { useEffect, useRef } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Star {
  x: number; y: number
  size: number
  baseOpacity: number
  phase: number
  freq: number
  color: string
  vx: number; vy: number
}

interface Comet {
  x: number; y: number
  vx: number; vy: number
  tailLength: number
  opacity: number
  active: boolean
  color: string
}

interface Asteroid {
  x: number; y: number
  vx: number; vy: number
  size: number
  sides: number
  rotation: number
  rotSpeed: number
  opacity: number
  offsets: number[]
}

interface GalaxyCluster {
  cx: number; cy: number
  rx: number; ry: number
  angle: number
  rotSpeed: number
  glowColor: string
  stars: { dx: number; dy: number; size: number; alpha: number }[]
}

// ─── Color helpers ────────────────────────────────────────────────────────────

function pickDeepStarColor(): string {
  const r = Math.random()
  if (r < 0.70) return 'rgba(255,255,255'
  if (r < 0.95) return 'rgba(180,220,255'
  return 'rgba(255,240,180'   // pale gold
}

function pickMidStarColor(): string {
  const r = Math.random()
  if (r < 0.60) return 'rgba(255,255,255'
  if (r < 0.90) return 'rgba(180,220,255'
  return 'rgba(34,211,238'    // teal
}

function pickBrightStarColor(): string {
  const r = Math.random()
  if (r < 0.50) return 'rgba(255,255,255'
  if (r < 0.85) return 'rgba(180,220,255'
  return 'rgba(167,139,250'   // violet
}

// ─── Component ────────────────────────────────────────────────────────────────

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const context = ctx as CanvasRenderingContext2D

    let W = window.innerWidth
    let H = window.innerHeight
    canvas.width = W
    canvas.height = H

    // Object arrays
    let deepStars: Star[] = []
    let midStars: Star[] = []
    let brightStars: Star[] = []
    let comets: Comet[] = []
    let asteroids: Asteroid[] = []
    let galaxies: GalaxyCluster[] = []

    function makeStarLayer(
      count: number,
      sizeMin: number, sizeMax: number,
      opMin: number, opMax: number,
      driftMax: number,
      freqMin: number, freqMax: number,
      colorFn: () => string
    ): Star[] {
      const arr: Star[] = []
      for (let i = 0; i < count; i++) {
        arr.push({
          x: Math.random() * W,
          y: Math.random() * H,
          size: sizeMin + Math.random() * (sizeMax - sizeMin),
          baseOpacity: opMin + Math.random() * (opMax - opMin),
          phase: Math.random() * Math.PI * 2,
          freq: freqMin + Math.random() * (freqMax - freqMin),
          color: colorFn(),
          vx: (Math.random() - 0.5) * 2 * driftMax,
          vy: (Math.random() - 0.5) * 2 * driftMax,
        })
      }
      return arr
    }

    function makeGalaxyStars(rx: number, ry: number): GalaxyCluster['stars'] {
      const stars: GalaxyCluster['stars'] = []
      const count = 60
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + Math.random() * 0.8
        const r = Math.random() * Math.max(rx, ry) * 0.85
        const sx = rx / Math.max(rx, ry)
        const sy = ry / Math.max(rx, ry)
        stars.push({
          dx: Math.cos(a) * r * sx,
          dy: Math.sin(a) * r * sy,
          size: 0.3 + Math.random() * 0.7,
          alpha: 0.2 + Math.random() * 0.5,
        })
      }
      return stars
    }

    function initObjects() {
      // Stars
      deepStars = makeStarLayer(350, 0.4, 0.9, 0.2, 0.5, 0.003, 0.3, 1.2, pickDeepStarColor)
      midStars = makeStarLayer(120, 0.8, 1.4, 0.35, 0.7, 0.008, 0.5, 2.0, pickMidStarColor)
      brightStars = makeStarLayer(35, 1.5, 2.5, 0.6, 0.95, 0.015, 1.0, 3.0, pickBrightStarColor)

      // Comets — pool of 3, all inactive
      comets = Array.from({ length: 3 }, () => ({
        x: 0, y: 0,
        vx: 0, vy: 0,
        tailLength: 0,
        opacity: 1,
        active: false,
        color: 'rgba(255,255,255',
      }))

      // Asteroids
      const cometColors = ['rgba(255,255,255', 'rgba(180,220,255', 'rgba(200,230,255']
      asteroids = Array.from({ length: 10 }, () => {
        const sides = 5 + Math.floor(Math.random() * 4)
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.12,
          size: 1.5 + Math.random() * 2.5,
          sides,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.004,
          opacity: 0.25 + Math.random() * 0.3,
          offsets: Array.from({ length: sides }, () => 0.7 + Math.random() * 0.6),
        }
      })
      // suppress unused warning — cometColors used below in spawnComet
      void cometColors

      // Galaxies
      const g1rx = 80, g1ry = 40
      const g2rx = 70, g2ry = 35
      galaxies = [
        {
          cx: 0.15, cy: 0.35,
          rx: g1rx, ry: g1ry,
          angle: 0.4,
          rotSpeed: 0.00008,
          glowColor: 'rgba(99,102,241,0.04)',
          stars: makeGalaxyStars(g1rx, g1ry),
        },
        {
          cx: 0.82, cy: 0.65,
          rx: g2rx, ry: g2ry,
          angle: 1.1,
          rotSpeed: -0.00006,
          glowColor: 'rgba(34,211,238,0.03)',
          stars: makeGalaxyStars(g2rx, g2ry),
        },
      ]
    }

    initObjects()

    // Comet state
    const cometColors = ['rgba(255,255,255', 'rgba(180,220,255', 'rgba(200,230,255']
    let lastCometSpawnTime = 0
    let nextCometInterval = 4 + Math.random() * 5

    function spawnComet() {
      const inactive = comets.find(c => !c.active)
      if (!inactive) return
      const fromLeft = Math.random() < 0.7
      if (fromLeft) {
        inactive.x = 0
        inactive.y = Math.random() * H
      } else {
        inactive.x = Math.random() * W
        inactive.y = 0
      }
      inactive.vx = 3.5 + Math.random() * 3.5
      inactive.vy = 1.5 + Math.random() * 2.5
      inactive.tailLength = 120 + Math.random() * 100
      inactive.opacity = 1
      inactive.color = cometColors[Math.floor(Math.random() * cometColors.length)]
      inactive.active = true
    }

    // RAF id
    let rafId = 0
    let prevTimestamp = 0

    function wrapStar(star: Star) {
      if (star.x < -2) star.x = W + 2
      if (star.x > W + 2) star.x = -2
      if (star.y < -2) star.y = H + 2
      if (star.y > H + 2) star.y = -2
    }

    function drawFrame(timestamp: number) {
      if (document.hidden) {
        rafId = requestAnimationFrame(drawFrame)
        return
      }

      const t = timestamp / 1000
      let delta = timestamp - prevTimestamp
      if (delta > 100) delta = 100
      prevTimestamp = timestamp

      // 1. Clear with space background
      context.fillStyle = '#06081a'
      context.fillRect(0, 0, W, H)

      // 2. Deep-space gradient overlay
      const grad = context.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.3, W * 0.7)
      grad.addColorStop(0, 'rgba(20,10,60,0.15)')
      grad.addColorStop(1, 'transparent')
      context.fillStyle = grad
      context.fillRect(0, 0, W, H)

      // 3. Galaxy clusters
      for (const galaxy of galaxies) {
        galaxy.angle += galaxy.rotSpeed * delta

        const gx = galaxy.cx * W
        const gy = galaxy.cy * H
        const maxR = Math.max(galaxy.rx, galaxy.ry)

        // Glow ellipse
        context.save()
        context.translate(gx, gy)
        context.scale(1, galaxy.ry / galaxy.rx)
        const glowGrad = context.createRadialGradient(0, 0, 0, 0, 0, maxR * 2.5)
        glowGrad.addColorStop(0, galaxy.glowColor)
        glowGrad.addColorStop(1, 'transparent')
        context.fillStyle = glowGrad
        context.beginPath()
        context.arc(0, 0, maxR * 2.5, 0, Math.PI * 2)
        context.fill()
        context.restore()

        // Mini-stars
        context.save()
        context.translate(gx, gy)
        context.rotate(galaxy.angle)
        for (const ms of galaxy.stars) {
          context.globalAlpha = ms.alpha
          context.fillStyle = 'white'
          context.beginPath()
          context.arc(ms.dx, ms.dy, ms.size, 0, Math.PI * 2)
          context.fill()
        }
        context.restore()
        context.globalAlpha = 1
      }

      // 4. Deep stars
      for (const star of deepStars) {
        star.x += star.vx
        star.y += star.vy
        wrapStar(star)
        const alpha = star.baseOpacity + Math.sin(t * star.freq + star.phase) * 0.15
        context.globalAlpha = Math.max(0.05, Math.min(1, alpha))
        context.fillStyle = `${star.color}, 1)`
        context.beginPath()
        context.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1

      // 5. Mid stars
      for (const star of midStars) {
        star.x += star.vx
        star.y += star.vy
        wrapStar(star)
        const alpha = star.baseOpacity + Math.sin(t * star.freq + star.phase) * 0.25
        context.globalAlpha = Math.max(0.05, Math.min(1, alpha))
        context.fillStyle = `${star.color}, 1)`
        context.beginPath()
        context.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1

      // 6. Bright stars with crosshair glow
      for (const star of brightStars) {
        star.x += star.vx
        star.y += star.vy
        wrapStar(star)
        const alpha = Math.max(0.05, Math.min(1, star.baseOpacity + Math.sin(t * star.freq + star.phase) * 0.35))
        const sx = star.x
        const sy = star.y

        // Outer glow
        const glow = context.createRadialGradient(sx, sy, 0, sx, sy, star.size * 4)
        glow.addColorStop(0, `${star.color}, ${alpha * 0.4})`)
        glow.addColorStop(1, 'transparent')
        context.fillStyle = glow
        context.beginPath()
        context.arc(sx, sy, star.size * 4, 0, Math.PI * 2)
        context.fill()

        // Core dot
        context.globalAlpha = alpha
        context.fillStyle = 'white'
        context.beginPath()
        context.arc(sx, sy, star.size, 0, Math.PI * 2)
        context.fill()

        // Crosshair lines
        context.globalAlpha = alpha * 0.4
        context.strokeStyle = `${star.color}, 1)`
        context.lineWidth = 0.5
        const len = star.size * 3
        context.beginPath()
        context.moveTo(sx - len, sy); context.lineTo(sx + len, sy)
        context.moveTo(sx, sy - len); context.lineTo(sx, sy + len)
        context.stroke()
      }
      context.globalAlpha = 1

      // 7. Asteroids
      for (const asteroid of asteroids) {
        asteroid.x += asteroid.vx
        asteroid.y += asteroid.vy
        asteroid.rotation += asteroid.rotSpeed
        if (asteroid.x < -50) asteroid.x = W + 50
        if (asteroid.x > W + 50) asteroid.x = -50
        if (asteroid.y < -50) asteroid.y = H + 50
        if (asteroid.y > H + 50) asteroid.y = -50

        context.save()
        context.translate(asteroid.x, asteroid.y)
        context.rotate(asteroid.rotation)
        context.globalAlpha = asteroid.opacity
        context.strokeStyle = 'rgba(160,160,180,0.7)'
        context.lineWidth = 0.6
        context.beginPath()
        for (let i = 0; i < asteroid.sides; i++) {
          const angle = (i / asteroid.sides) * Math.PI * 2
          const r = asteroid.size * asteroid.offsets[i]
          const px = Math.cos(angle) * r
          const py = Math.sin(angle) * r
          if (i === 0) context.moveTo(px, py)
          else context.lineTo(px, py)
        }
        context.closePath()
        context.stroke()
        context.restore()
        context.globalAlpha = 1
      }

      // 8. Comet spawn check
      const activeCount = comets.filter(c => c.active).length
      if (t - lastCometSpawnTime > nextCometInterval && activeCount < 3) {
        spawnComet()
        lastCometSpawnTime = t
        nextCometInterval = 4 + Math.random() * 5
      }

      // 9. Draw comets
      for (const comet of comets) {
        if (!comet.active) continue

        comet.x += comet.vx
        comet.y += comet.vy

        const speed = Math.sqrt(comet.vx * comet.vx + comet.vy * comet.vy)
        const tailEndX = comet.x - (comet.vx / speed) * comet.tailLength
        const tailEndY = comet.y - (comet.vy / speed) * comet.tailLength

        // Draw gradient tail
        const tailGrad = context.createLinearGradient(tailEndX, tailEndY, comet.x, comet.y)
        tailGrad.addColorStop(0, `${comet.color}, 0)`)
        tailGrad.addColorStop(0.7, `${comet.color}, 0.3)`)
        tailGrad.addColorStop(1, `${comet.color}, 0.9)`)
        context.strokeStyle = tailGrad
        context.lineWidth = 1.5
        context.lineCap = 'round'
        context.beginPath()
        context.moveTo(tailEndX, tailEndY)
        context.lineTo(comet.x, comet.y)
        context.stroke()

        // Head glow
        const headGlow = context.createRadialGradient(comet.x, comet.y, 0, comet.x, comet.y, 6)
        headGlow.addColorStop(0, `${comet.color}, 1)`)
        headGlow.addColorStop(1, 'transparent')
        context.fillStyle = headGlow
        context.beginPath()
        context.arc(comet.x, comet.y, 6, 0, Math.PI * 2)
        context.fill()

        // Deactivate if off screen
        if (comet.x > W + 100 || comet.y > H + 100) {
          comet.active = false
        }
      }

      rafId = requestAnimationFrame(drawFrame)
    }

    rafId = requestAnimationFrame(drawFrame)

    // Resize handler
    const observer = new ResizeObserver(() => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W
      canvas.height = H
      initObjects()
    })
    observer.observe(document.documentElement)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  )
}

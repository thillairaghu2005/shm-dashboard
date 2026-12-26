export interface CoverageDerived {
  directPathTOF: number
  detourPathTOF: number
  crackFound: boolean
  statusText: string
}

const CANVAS_FONT = "11px 'Inter Tight Variable', 'Inter Tight', sans-serif"
const CANVAS_FONT_BOLD = "600 11px 'Inter Tight Variable', 'Inter Tight', sans-serif"

export function computeCoverageDerived(
  distanceCm: number,
  crackPositionCm: number,
  crackSize: number,
): CoverageDerived {
  const healthyPV = 4.0
  const directPathDistance = distanceCm * 10
  const detourPathDistance = distanceCm * 1.15 * 10
  const directPathTOF = Math.round(directPathDistance / healthyPV)
  const detourPathTOF = Math.round(detourPathDistance / healthyPV)

  const crackFound = crackPositionCm > 0 && crackPositionCm < distanceCm && crackSize > 0.5

  const statusText = crackFound
    ? `Flaw forces ${((detourPathTOF / directPathTOF) * 100 - 100).toFixed(1)}% longer wave path.`
    : 'Direct transmission path clear.'

  return { directPathTOF, detourPathTOF, crackFound, statusText }
}

function setupHiDpiCanvas(
  canvas: HTMLCanvasElement,
  logicalWidth: number,
  logicalHeight: number,
): CanvasRenderingContext2D | null {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  if (canvas.width !== logicalWidth * dpr || canvas.height !== logicalHeight * dpr) {
    canvas.width = logicalWidth * dpr
    canvas.height = logicalHeight * dpr
  }
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, logicalWidth, logicalHeight)
  return ctx
}

export function draw3DCoverage(
  canvas: HTMLCanvasElement,
  distanceCm: number,
  crackPositionCm: number,
  crackSize: number,
  animationProgress: number,
): { finalMessage: string | null } {
  const W = 640
  const H = 300
  const ctx = setupHiDpiCanvas(canvas, W, H)
  if (!ctx) return { finalMessage: null }

  const maxDistance = 80
  const paddingX = 64
  const scale = (W - paddingX * 2) / maxDistance
  const blockHeight = 148
  const perspectiveOffset = 18

  const startX = paddingX
  const startY = H - 56
  const blockWidth = Math.max(distanceCm * scale, 60)
  const endX = startX + blockWidth
  const sensorY = startY - blockHeight / 2

  const { directPathTOF, detourPathTOF, crackFound } = computeCoverageDerived(
    distanceCm,
    crackPositionCm,
    crackSize,
  )

  // Subtle background grid
  ctx.strokeStyle = '#edf1f5'
  ctx.lineWidth = 1
  for (let gx = 40; gx < W; gx += 40) {
    ctx.beginPath()
    ctx.moveTo(gx, 0)
    ctx.lineTo(gx, H)
    ctx.stroke()
  }

  // Isometric concrete block (front, top, side faces)
  ctx.fillStyle = '#dde3ea'
  ctx.strokeStyle = '#94a3b8'
  ctx.lineWidth = 1.25
  ctx.fillRect(startX, startY - blockHeight, blockWidth, blockHeight)

  // Top face
  ctx.fillStyle = '#e8edf2'
  ctx.beginPath()
  ctx.moveTo(startX, startY - blockHeight)
  ctx.lineTo(startX + perspectiveOffset, startY - blockHeight - perspectiveOffset)
  ctx.lineTo(endX + perspectiveOffset, startY - blockHeight - perspectiveOffset)
  ctx.lineTo(endX, startY - blockHeight)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Right side face
  ctx.fillStyle = '#cfd7e0'
  ctx.beginPath()
  ctx.moveTo(endX, startY - blockHeight)
  ctx.lineTo(endX + perspectiveOffset, startY - blockHeight - perspectiveOffset)
  ctx.lineTo(endX + perspectiveOffset, startY - perspectiveOffset)
  ctx.lineTo(endX, startY)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  ctx.strokeRect(startX, startY - blockHeight, blockWidth, blockHeight)

  // Internal reinforcing bars (muted steel slate)
  ctx.strokeStyle = '#94a3b8'
  ctx.lineWidth = 1.5
  const rebarYTop = startY - blockHeight + 22
  const rebarYBottom = startY - 22
  ctx.beginPath()
  ctx.moveTo(startX + 10, rebarYTop)
  ctx.lineTo(endX - 10, rebarYTop)
  ctx.moveTo(startX + 10, rebarYBottom)
  ctx.lineTo(endX - 10, rebarYBottom)
  ctx.stroke()

  const stirrupCount = Math.max(2, Math.floor(blockWidth / 64))
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)'
  ctx.lineWidth = 1
  for (let i = 1; i < stirrupCount; i++) {
    const sx = startX + (blockWidth / stirrupCount) * i
    ctx.beginPath()
    ctx.moveTo(sx, rebarYTop)
    ctx.lineTo(sx, rebarYBottom)
    ctx.stroke()
  }

  // Dimension bar below concrete block
  ctx.strokeStyle = '#64748b'
  ctx.lineWidth = 1
  const dimY = startY + 24
  ctx.beginPath()
  ctx.moveTo(startX, dimY)
  ctx.lineTo(endX, dimY)
  ctx.moveTo(startX, dimY - 4)
  ctx.lineTo(startX, dimY + 4)
  ctx.moveTo(endX, dimY - 4)
  ctx.lineTo(endX, dimY + 4)
  ctx.stroke()
  ctx.fillStyle = '#475569'
  ctx.font = CANVAS_FONT
  ctx.textAlign = 'center'
  ctx.fillText(`Path distance: ${distanceCm} cm`, (startX + endX) / 2, dimY + 16)

  // Flaw & detour path
  const clampedRatio = distanceCm > 0 ? Math.max(0.08, Math.min(0.92, crackPositionCm / distanceCm)) : 0.5
  const crackX = startX + blockWidth * clampedRatio

  if (crackFound) {
    ctx.strokeStyle = '#111827'
    ctx.lineWidth = 2.75
    ctx.beginPath()
    ctx.moveTo(crackX, sensorY - 28)
    ctx.lineTo(crackX, sensorY + 28)
    ctx.stroke()

    ctx.fillStyle = '#111827'
    ctx.font = CANVAS_FONT_BOLD
    ctx.textAlign = 'center'
    ctx.fillText(`Flaw ${crackSize.toFixed(1)} mm`, crackX, sensorY - 46)

    // Detour path curve
    ctx.strokeStyle = '#b45309'
    ctx.lineWidth = 1.75
    ctx.setLineDash([5, 4])
    ctx.beginPath()
    ctx.moveTo(startX, sensorY)
    ctx.quadraticCurveTo(crackX, sensorY - 42, endX, sensorY)
    ctx.stroke()
    ctx.setLineDash([])
  }

  // Direct path
  ctx.strokeStyle = crackFound ? 'rgba(100, 116, 139, 0.45)' : '#15803d'
  ctx.lineWidth = 1.75
  ctx.beginPath()
  ctx.moveTo(startX, sensorY)
  ctx.lineTo(endX, sensorY)
  ctx.stroke()

  // Functional wave propagation animation (user-triggered)
  let finalMessage: string | null = null
  if (animationProgress > 0) {
    const detourMultiplier = crackFound ? 1.15 : 1.0
    const normalizedProgress = animationProgress / (distanceCm * detourMultiplier * 5)
    const t = Math.min(normalizedProgress, 1.0)

    let waveCenter: { x: number; y: number }
    if (crackFound) {
      const P0 = { x: startX, y: sensorY }
      const P1 = { x: crackX, y: sensorY - 42 }
      const P2 = { x: endX, y: sensorY }
      waveCenter = {
        x: Math.pow(1 - t, 2) * P0.x + 2 * (1 - t) * t * P1.x + Math.pow(t, 2) * P2.x,
        y: Math.pow(1 - t, 2) * P0.y + 2 * (1 - t) * t * P1.y + Math.pow(t, 2) * P2.y,
      }
    } else {
      waveCenter = { x: startX + (endX - startX) * t, y: sensorY }
    }

    const waveColor = crackFound ? '#b91c1c' : '#15803d'
    ctx.strokeStyle = crackFound ? 'rgba(185, 28, 28, 0.25)' : 'rgba(21, 128, 61, 0.25)'
    ctx.lineWidth = 1.25
    const ringRadius = 12 + (animationProgress * 0.6) % Math.max(40, blockWidth * 0.6)
    ctx.beginPath()
    ctx.arc(startX, sensorY, ringRadius, -Math.PI / 2, Math.PI / 2)
    ctx.stroke()

    ctx.fillStyle = waveColor
    ctx.beginPath()
    ctx.arc(waveCenter.x, waveCenter.y, 7, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(waveCenter.x, waveCenter.y, 2.5, 0, Math.PI * 2)
    ctx.fill()

    if (t >= 1.0) {
      const currentTOF = crackFound ? detourPathTOF : directPathTOF
      const pathType = crackFound ? 'Detour path' : 'Direct path'
      finalMessage = `Complete: ${pathType} received. Simulated TOF: ${currentTOF} μs.`
    }
  }

  // Transmitter (T) transducer
  ctx.fillStyle = '#1e3a5f'
  ctx.fillRect(startX - 9, sensorY - 11, 12, 22)
  ctx.fillStyle = '#1e3a5f'
  ctx.font = CANVAS_FONT_BOLD
  ctx.textAlign = 'right'
  ctx.fillText('TX', startX - 14, sensorY + 4)

  // Receiver (R) transducer
  ctx.fillStyle = '#334155'
  ctx.fillRect(endX - 3, sensorY - 11, 12, 22)
  ctx.fillStyle = '#334155'
  ctx.font = CANVAS_FONT_BOLD
  ctx.textAlign = 'left'
  ctx.fillText('RX', endX + 14, sensorY + 4)

  return { finalMessage }
}

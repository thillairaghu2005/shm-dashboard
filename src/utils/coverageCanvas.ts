export interface CoverageDerived {
  directPathTOF: number
  detourPathTOF: number
  crackFound: boolean
  statusText: string
}

/** Mirrors the TOF math and status text at the top of the original draw3DCoverage(). */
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
    ? `ALERT: Crack forces ${((detourPathTOF / directPathTOF) * 100 - 100).toFixed(1)}% longer path.`
    : `HEALTHY: Direct path clear.`

  return { directPathTOF, detourPathTOF, crackFound, statusText }
}

/** Mirrors the original draw3DCoverage() canvas rendering. Returns a completion message on the final animation frame. */
export function draw3DCoverage(
  canvas: HTMLCanvasElement,
  distanceCm: number,
  crackPositionCm: number,
  crackSize: number,
  animationProgress: number,
): { finalMessage: string | null } {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { finalMessage: null }
  const W = canvas.width
  const H = canvas.height
  ctx.clearRect(0, 0, W, H)

  const maxDistance = 80
  const scale = (W - 100) / maxDistance
  const paddingX = 50
  const blockHeight = 150
  const perspectiveOffset = 15

  const startX = paddingX
  const startY = H - 50
  const endX = startX + distanceCm * scale
  const sensorY = startY - blockHeight / 2

  const { directPathTOF, detourPathTOF, crackFound } = computeCoverageDerived(
    distanceCm,
    crackPositionCm,
    crackSize,
  )

  const context = ctx

  function drawBlockFace(fillColor: string, strokeColor: string) {
    context.fillStyle = fillColor
    context.strokeStyle = strokeColor
    context.lineWidth = 1.5
    context.fillRect(startX, startY - blockHeight, distanceCm * scale, blockHeight)

    context.fillStyle = '#c5c8cf'
    context.beginPath()
    context.moveTo(startX, startY - blockHeight)
    context.lineTo(startX + perspectiveOffset, startY - blockHeight - perspectiveOffset)
    context.lineTo(endX + perspectiveOffset, startY - blockHeight - perspectiveOffset)
    context.lineTo(endX, startY - blockHeight)
    context.closePath()
    context.fill()
    context.stroke()

    context.fillStyle = '#96999e'
    context.beginPath()
    context.moveTo(endX, startY - blockHeight)
    context.lineTo(endX + perspectiveOffset, startY - blockHeight - perspectiveOffset)
    context.lineTo(endX + perspectiveOffset, startY - perspectiveOffset)
    context.lineTo(endX, startY)
    context.closePath()
    context.fill()
    context.stroke()

    context.strokeRect(startX, startY - blockHeight, distanceCm * scale, blockHeight)
  }

  drawBlockFace('#a6a9ad', '#808080')

  ctx.strokeStyle = '#cc3333'
  ctx.lineWidth = 2
  const rebarYTopFront = startY - blockHeight + 20
  const rebarYBottomFront = startY - 20

  ctx.beginPath()
  ctx.moveTo(startX + 10, rebarYTopFront)
  ctx.lineTo(endX - 10, rebarYTopFront)
  ctx.moveTo(startX + 10, rebarYBottomFront)
  ctx.lineTo(endX - 10, rebarYBottomFront)
  ctx.stroke()

  for (let i = 0; i < 5; i++) {
    const stirrupX = startX + 50 + i * ((distanceCm * scale) / 5)
    ctx.beginPath()
    ctx.moveTo(stirrupX, rebarYTopFront)
    ctx.lineTo(stirrupX, rebarYBottomFront)
    ctx.stroke()
  }

  const crackX = startX + crackPositionCm * scale
  if (crackFound) {
    ctx.strokeStyle = '#000000'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(crackX, sensorY - 30)
    ctx.lineTo(crackX, sensorY + 30)
    ctx.stroke()

    ctx.fillStyle = '#000000'
    ctx.font = '12px Inter'
    ctx.fillText(`Flaw: ${crackSize.toFixed(1)}mm`, crackX - 25, sensorY - 40)

    ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)'
    ctx.lineWidth = 2
    ctx.setLineDash([6, 4])
    ctx.beginPath()
    ctx.moveTo(startX, sensorY)
    ctx.quadraticCurveTo(crackX, sensorY - 40, endX, sensorY)
    ctx.stroke()
    ctx.setLineDash([])
  }

  ctx.strokeStyle = crackFound ? 'rgba(55, 65, 81, 0.4)' : '#10b981'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(startX, sensorY)
  ctx.lineTo(endX, sensorY)
  ctx.stroke()

  let finalMessage: string | null = null

  if (animationProgress > 0) {
    const detourMultiplier = crackFound ? 1.15 : 1.0
    const normalizedProgress = animationProgress / (distanceCm * detourMultiplier * 5)
    const t = Math.min(normalizedProgress, 1.0)

    let waveCenter: { x: number; y: number }
    if (crackFound) {
      const P0 = { x: startX, y: sensorY }
      const P1 = { x: crackX, y: sensorY - 40 }
      const P2 = { x: endX, y: sensorY }

      waveCenter = {
        x: Math.pow(1 - t, 2) * P0.x + 2 * (1 - t) * t * P1.x + Math.pow(t, 2) * P2.x,
        y: Math.pow(1 - t, 2) * P0.y + 2 * (1 - t) * t * P1.y + Math.pow(t, 2) * P2.y,
      }
    } else {
      waveCenter = { x: startX + (endX - startX) * t, y: sensorY }
    }

    for (let i = 0; i < 4; i++) {
      const ringOffset = (animationProgress * 0.15) % 100
      const ringRadius = 10 + ringOffset + i * 20

      const opacityFactor = Math.max(0, 1.0 - ringRadius / (W * 0.8))
      const color = crackFound
        ? `rgba(255, 0, 0, ${opacityFactor * 0.8})`
        : `rgba(0, 150, 0, ${opacityFactor * 0.8})`

      ctx.strokeStyle = color
      ctx.lineWidth = 1 + opacityFactor * 2
      ctx.beginPath()
      ctx.arc(startX, sensorY, ringRadius * (distanceCm / maxDistance), 0, Math.PI * 2)
      ctx.stroke()
    }

    const pulse = Math.sin(animationProgress * 0.2)
    const waveRadius = 10 + pulse * 4
    const waveColor = crackFound ? '#ef4444' : '#10b981'

    ctx.fillStyle = waveColor
    ctx.beginPath()
    ctx.arc(waveCenter.x, waveCenter.y, waveRadius, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(waveCenter.x, waveCenter.y, waveRadius * 0.4, 0, Math.PI * 2)
    ctx.fill()

    if (t >= 1.0 && Math.abs(waveCenter.x - endX) < 5 && Math.abs(waveCenter.y - sensorY) < 5) {
      const currentTOF = crackFound ? detourPathTOF : directPathTOF
      const finalMsg = crackFound ? 'RECEIVED (Detour Path)' : 'RECEIVED (Direct Path)'
      finalMessage = `Analysis Complete: ${finalMsg}. Measured TOF: ${currentTOF} μs`
    }
  }

  const sensorRadius = 6

  const tX = startX
  ctx.fillStyle = '#2563eb'
  ctx.beginPath()
  ctx.arc(tX, sensorY, sensorRadius, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#1e3a8a'
  ctx.font = '14px Inter'
  ctx.fillText('T', tX - 3, sensorY - 15)

  const rX = endX
  ctx.fillStyle = '#dc2626'
  ctx.beginPath()
  ctx.arc(rX, sensorY, sensorRadius, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#991b1b'
  ctx.fillText('R', rX - 3, sensorY - 15)

  return { finalMessage }
}

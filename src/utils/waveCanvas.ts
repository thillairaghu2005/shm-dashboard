const CANVAS_FONT = "11px 'Inter Tight Variable', 'Inter Tight', sans-serif"

const COLORS = {
  grid: '#e6ebf0',
  axis: '#c5ced8',
  label: '#64748b',
  primary: '#1e3a5f',
  barLow: '#94a3b8',
  barPeak: '#1e3a5f',
  barHigh: '#b45309',
  barHighSevere: '#b91c1c',
  marker: '#b91c1c',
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

export function drawTimeDomain(
  canvas: HTMLCanvasElement,
  crackSize: number,
  frequency: number,
  dampening: number,
) {
  const width = 640
  const height = 180
  const ctx = setupHiDpiCanvas(canvas, width, height)
  if (!ctx) return

  const padLeft = 40
  const padRight = 16
  const padTop = 30
  const padBottom = 26
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom
  const centerY = padTop + plotH / 2

  // Subtle reference grid
  ctx.strokeStyle = COLORS.grid
  ctx.lineWidth = 1
  for (let i = 0; i <= 4; i++) {
    const y = padTop + (plotH / 4) * i
    ctx.beginPath()
    ctx.moveTo(padLeft, y)
    ctx.lineTo(width - padRight, y)
    ctx.stroke()
  }
  for (let i = 1; i < 6; i++) {
    const x = padLeft + (plotW / 5) * i
    ctx.beginPath()
    ctx.moveTo(x, padTop)
    ctx.lineTo(x, padTop + plotH)
    ctx.stroke()
  }

  // Primary axes
  ctx.strokeStyle = COLORS.axis
  ctx.beginPath()
  ctx.moveTo(padLeft, centerY)
  ctx.lineTo(width - padRight, centerY)
  ctx.moveTo(padLeft, padTop)
  ctx.lineTo(padLeft, padTop + plotH)
  ctx.stroke()

  const cycles = 5
  const samples = 600
  const timeSpan = 0.0005
  const simulatedFrequency = frequency * 1000
  const initialAmplitude = plotH * 0.42
  const crackDampingFactor = 0.005 * crackSize * (dampening / 5)

  const delayMicroseconds = crackSize * 20 + dampening * 5
  const delaySamples = Math.round((delayMicroseconds / (timeSpan * 1000000)) * samples)

  ctx.beginPath()
  ctx.strokeStyle = COLORS.primary
  ctx.lineWidth = 1.75

  let firstPeakX = 0

  for (let i = 0; i < samples; i++) {
    const x = padLeft + (i / samples) * plotW
    const t = (i / samples) * timeSpan
    let amplitude: number

    if (i < delaySamples) {
      amplitude = 0
    } else {
      const adjustedT = t - (delaySamples / samples) * timeSpan
      const envelope = initialAmplitude * Math.exp(-crackDampingFactor * i * 0.01)
      amplitude = envelope * Math.sin(2 * Math.PI * simulatedFrequency * adjustedT * cycles)

      if (firstPeakX === 0 && Math.abs(amplitude) > 5) {
        firstPeakX = x
      }
    }

    if (i === 0) ctx.moveTo(x, centerY - amplitude)
    else ctx.lineTo(x, centerY - amplitude)
  }
  ctx.stroke()

  // TOF marker line
  const tofMarkerX = firstPeakX > 0 ? firstPeakX : padLeft + Math.min(delaySamples, samples) * (plotW / samples)
  ctx.strokeStyle = crackSize > 1 ? COLORS.marker : COLORS.label
  ctx.lineWidth = 1
  ctx.setLineDash([4, 3])
  ctx.beginPath()
  ctx.moveTo(tofMarkerX, padTop)
  ctx.lineTo(tofMarkerX, padTop + plotH)
  ctx.stroke()
  ctx.setLineDash([])

  ctx.fillStyle = crackSize > 1 ? COLORS.marker : COLORS.primary
  ctx.font = "600 11px 'Inter Tight Variable', 'Inter Tight', sans-serif"
  ctx.textAlign = tofMarkerX > width - 110 ? 'right' : 'left'
  const labelX = tofMarkerX > width - 110 ? tofMarkerX - 4 : tofMarkerX + 4
  ctx.fillText(`TOF: ${delayMicroseconds.toFixed(0)} μs`, labelX, 18)

  ctx.fillStyle = COLORS.label
  ctx.textAlign = 'right'
  ctx.fillText('Time (μs)', width - padRight, height - 8)
  ctx.textAlign = 'left'
  ctx.fillText('Amp', 6, padTop + 4)
}

export interface FrequencySpectrumResult {
  statusMessage: string
  statusClass: string
  tone: 'success' | 'warning' | 'error'
}

export function computeWaveStatus(crackSize: number): FrequencySpectrumResult {
  if (crackSize > 3) {
    return {
      statusMessage: `Severe flaw (${crackSize.toFixed(1)} mm) — substantial high-frequency attenuation.`,
      statusClass: 'text-status-error',
      tone: 'error',
    }
  }
  if (crackSize > 1) {
    return {
      statusMessage: `Microcrack detected (${crackSize.toFixed(1)} mm) — moderate delay and high-frequency loss.`,
      statusClass: 'text-status-warning',
      tone: 'warning',
    }
  }
  return {
    statusMessage: 'Clear signal path — minimal high-frequency attenuation and low arrival delay.',
    statusClass: 'text-status-success',
    tone: 'success',
  }
}

export function drawFrequencySpectrum(
  canvas: HTMLCanvasElement,
  crackSize: number,
  frequency: number,
  dampening: number,
): FrequencySpectrumResult {
  const width = 640
  const height = 180
  const ctx = setupHiDpiCanvas(canvas, width, height)

  if (ctx) {
    const padLeft = 40
    const padRight = 16
    const padTop = 18
    const padBottom = 34
    const plotW = width - padLeft - padRight
    const baseLevel = height - padBottom
    const maxBarHeight = baseLevel - padTop

    // Grid
    ctx.strokeStyle = COLORS.grid
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padLeft, baseLevel - maxBarHeight * 0.5)
    ctx.lineTo(width - padRight, baseLevel - maxBarHeight * 0.5)
    ctx.moveTo(padLeft, padTop)
    ctx.lineTo(width - padRight, padTop)
    ctx.stroke()

    // Axes
    ctx.strokeStyle = COLORS.axis
    ctx.beginPath()
    ctx.moveTo(padLeft, baseLevel)
    ctx.lineTo(width - padRight, baseLevel)
    ctx.moveTo(padLeft, padTop)
    ctx.lineTo(padLeft, baseLevel)
    ctx.stroke()

    const numBins = 10
    const slotW = plotW / numBins
    const barW = slotW * 0.62
    const centralFrequencyBin = Math.max(0, Math.min(numBins - 1, Math.round((frequency - 20) / 8)))
    const highFrequencyLoss = crackSize * 0.1 * (dampening * 0.2)

    for (let i = 0; i < numBins; i++) {
      const centerX = padLeft + slotW * (i + 0.5)
      const x = centerX - barW / 2
      const currentFreq = 20 + i * 8

      let barHeight: number
      let color: string

      if (i === centralFrequencyBin) {
        barHeight = maxBarHeight * 0.85 * (1 - dampening * 0.08)
        color = COLORS.barPeak
      } else if (i > centralFrequencyBin) {
        const attenuation = Math.pow(0.5, (i - centralFrequencyBin) / 2)
        barHeight = maxBarHeight * 0.55 * attenuation * Math.max(0.15, 1 - highFrequencyLoss)
        color = crackSize > 3 ? COLORS.barHighSevere : crackSize > 1 ? COLORS.barHigh : COLORS.barLow
      } else {
        barHeight = maxBarHeight * 0.3
        color = COLORS.barLow
      }

      barHeight = Math.max(barHeight, 6)

      ctx.fillStyle = color
      ctx.beginPath()
      ctx.roundRect(x, baseLevel - barHeight, barW, barHeight, [3, 3, 0, 0])
      ctx.fill()

      ctx.fillStyle = COLORS.label
      ctx.font = CANVAS_FONT
      ctx.textAlign = 'center'
      ctx.fillText(`${currentFreq}k`, centerX, baseLevel + 14)
    }

    ctx.fillStyle = COLORS.label
    ctx.font = CANVAS_FONT
    ctx.textAlign = 'right'
    ctx.fillText('Frequency (kHz)', width - padRight, height - 6)
    ctx.textAlign = 'left'
    ctx.fillText('Mag.', 6, padTop + 4)
  }

  return computeWaveStatus(crackSize)
}

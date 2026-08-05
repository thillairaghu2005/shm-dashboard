export function drawTimeDomain(
  canvas: HTMLCanvasElement,
  crackSize: number,
  frequency: number,
  dampening: number,
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const width = canvas.width
  const height = canvas.height
  const centerY = height / 2

  ctx.clearRect(0, 0, width, height)

  ctx.strokeStyle = '#f0f0f0'
  ctx.lineWidth = 1
  for (let i = 1; i < 4; i++) {
    ctx.beginPath()
    ctx.moveTo(30, (height / 4) * i)
    ctx.lineTo(width - 10, (height / 4) * i)
    ctx.stroke()
  }
  for (let i = 1; i < 6; i++) {
    ctx.beginPath()
    ctx.moveTo(30 + ((width - 40) / 5) * i, 10)
    ctx.lineTo(30 + ((width - 40) / 5) * i, height - 10)
    ctx.stroke()
  }

  ctx.strokeStyle = '#ccc'
  ctx.beginPath()
  ctx.moveTo(30, centerY)
  ctx.lineTo(width - 10, centerY)
  ctx.lineTo(width - 10, centerY - 5)
  ctx.moveTo(width - 10, centerY)
  ctx.lineTo(width - 10, centerY + 5)
  ctx.moveTo(30, centerY)
  ctx.lineTo(30, 10)
  ctx.stroke()

  const cycles = 5
  const samples = 600
  const timeSpan = 0.0005
  const simulatedFrequency = frequency * 1000

  const initialAmplitude = 50
  const crackDampingFactor = 0.005 * crackSize * (dampening / 5)

  const delayMicroseconds = crackSize * 20 + dampening * 5
  const delaySamples = Math.round((delayMicroseconds / (timeSpan * 1000000)) * samples)

  ctx.beginPath()
  ctx.strokeStyle = '#2a3e59'
  ctx.lineWidth = 2

  let firstPeakX = 0
  const plotAreaWidth = width - 40

  for (let i = 0; i < samples; i++) {
    const x = 30 + (i / samples) * plotAreaWidth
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

    if (i === 0) {
      ctx.moveTo(x, centerY - amplitude)
    } else {
      ctx.lineTo(x, centerY - amplitude)
    }
  }

  ctx.stroke()

  const tofMarkerX = firstPeakX > 0 ? firstPeakX : 30 + delaySamples * (plotAreaWidth / samples)
  ctx.strokeStyle = 'red'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(tofMarkerX, 10)
  ctx.lineTo(tofMarkerX, height - 10)
  ctx.stroke()
  ctx.fillStyle = 'red'
  ctx.font = '10px Inter'
  ctx.fillText(`TOF: ${delayMicroseconds.toFixed(0)} μs`, tofMarkerX + 5, 20)

  ctx.fillStyle = '#374151'
  ctx.font = '10px Inter'
  ctx.textAlign = 'center'
  ctx.fillText('Time (μs)', width - 30, centerY + 20)
  ctx.textAlign = 'left'
  ctx.fillText('Amp', 5, 15)
}

export interface FrequencySpectrumResult {
  statusMessage: string
  statusClass: string
}

/** Mirrors the crack-size branch at the end of the original drawFrequencySpectrum(). */
export function computeWaveStatus(crackSize: number): FrequencySpectrumResult {
  if (crackSize > 3) {
    return {
      statusMessage: `CRITICAL: Severe flaw (${crackSize.toFixed(1)}mm) confirmed. Massive high-frequency loss.`,
      statusClass: 'text-xl font-bold text-red-600',
    }
  } else if (crackSize > 1) {
    return {
      statusMessage: `ALERT: Microcrack detected (${crackSize.toFixed(1)}mm). Noticeable signal delay and high-frequency dampening.`,
      statusClass: 'text-xl font-bold text-yellow-600',
    }
  }
  return {
    statusMessage: `HEALTHY: Clear signal path. Minimal high-frequency loss and low delay.`,
    statusClass: 'text-xl font-bold text-green-600',
  }
}

export function drawFrequencySpectrum(
  canvas: HTMLCanvasElement,
  crackSize: number,
  frequency: number,
  dampening: number,
): FrequencySpectrumResult {
  const ctx = canvas.getContext('2d')
  const width = canvas.width
  const height = canvas.height
  const baseLevel = height - 10
  const maxBarHeight = height - 30

  if (ctx) {
    ctx.clearRect(0, 0, width, height)

    ctx.strokeStyle = '#f0f0f0'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(30, baseLevel - maxBarHeight * 0.5)
    ctx.lineTo(width - 10, baseLevel - maxBarHeight * 0.5)
    ctx.stroke()

    ctx.strokeStyle = '#ccc'
    ctx.beginPath()
    ctx.moveTo(30, baseLevel)
    ctx.lineTo(width - 10, baseLevel)
    ctx.moveTo(30, baseLevel)
    ctx.lineTo(30, 10)
    ctx.stroke()

    const numBins = 10
    const plotAreaWidth = width - 40
    const barWidth = plotAreaWidth / (numBins + 1)
    const centralFrequencyBin = Math.round((frequency - 20) / 8)

    const highFrequencyLoss = crackSize * 0.1 * (dampening * 0.2)

    for (let i = 0; i < numBins; i++) {
      const x = 30 + (i + 1) * barWidth
      let barHeight: number
      let color: string

      const currentFreq = 20 + i * 8

      if (i === centralFrequencyBin) {
        barHeight = maxBarHeight * 0.8 * (1 - dampening * 0.1)
        color = '#2563eb'
      } else if (i > centralFrequencyBin) {
        const attenuation = Math.pow(0.5, (i - centralFrequencyBin) / 2)
        barHeight = maxBarHeight * 0.5 * attenuation * (1 - highFrequencyLoss)
        color = '#dc2626'
      } else {
        barHeight = maxBarHeight * 0.3
        color = '#10b981'
      }

      barHeight = Math.max(barHeight, 5)

      ctx.fillStyle = color
      ctx.fillRect(x, baseLevel - barHeight, barWidth * 0.8, barHeight)

      ctx.fillStyle = '#374151'
      ctx.font = '10px Inter'
      ctx.textAlign = 'center'
      const label = `${currentFreq}k`
      ctx.fillText(label, x + barWidth * 0.4, baseLevel + 10)
    }

    ctx.fillStyle = '#374151'
    ctx.font = '10px Inter'
    ctx.textAlign = 'center'
    ctx.fillText('Frequency (kHz)', width - 30, baseLevel + 20)
    ctx.textAlign = 'left'
    ctx.fillText('Mag.', 5, 15)
  }

  return computeWaveStatus(crackSize)
}

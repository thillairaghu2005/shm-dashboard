import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useSimulation } from './useSimulation'
import { usePressEffect } from './usePressEffect'
import { computeDerivedMetrics, getMetricStatus, roundMetricValue, metricCardConfigs } from '../utils/metrics'

interface InstantMetricsFormValues {
  tof: number
  pv: number
  attenuation: number
}

export function useMetrics() {
  const {
    instantTof,
    instantPv,
    instantAttenuation,
    confirmedTof,
    confirmedPv,
    confirmedAttenuation,
    instantSimVersion,
    runInstantSimulation,
  } = useSimulation()
  const { pressed, trigger } = usePressEffect()

  const { register, handleSubmit, setValue } = useForm<InstantMetricsFormValues>({
    defaultValues: { tof: instantTof, pv: instantPv, attenuation: instantAttenuation },
  })

  useEffect(() => {
    setValue('tof', instantTof)
    setValue('pv', instantPv)
    setValue('attenuation', instantAttenuation)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instantSimVersion])

  const onSubmit = handleSubmit((values) => {
    runInstantSimulation(true, values)
    trigger()
  })

  const derived = useMemo(
    () => computeDerivedMetrics(confirmedTof, confirmedPv, confirmedAttenuation),
    [confirmedTof, confirmedPv, confirmedAttenuation],
  )

  const cards = useMemo(
    () =>
      metricCardConfigs.map((config) => {
        const rawValue = derived[config.id]
        const value = roundMetricValue(config.id, rawValue)
        const status = getMetricStatus(config.id, value, config.minOptimal, config.maxOptimal)
        return { ...config, value, status }
      }),
    [derived],
  )

  return { register, onSubmit, cards, pressed }
}

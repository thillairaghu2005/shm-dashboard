import { useState } from 'react'
import { useNotification } from './useNotification'
import { structureOptions } from '../data/planner'
import type { RiskLevel, StructureType } from '../types'
import { usePressEffect } from './usePressEffect'

export function usePlanner() {
  const { showNotification } = useNotification()
  const [component, setComponent] = useState<StructureType>('pillar')
  const [risk, setRisk] = useState<RiskLevel>('low')
  const [displayedComponent, setDisplayedComponent] = useState<StructureType>('pillar')
  const [displayedRisk, setDisplayedRisk] = useState<RiskLevel>('low')
  const { pressed, trigger } = usePressEffect()

  const viewStructurePlan = () => {
    setDisplayedComponent(component)
    setDisplayedRisk(risk)
    trigger()
    const componentLabel = structureOptions.find((o) => o.value === component)?.label ?? component
    showNotification(`Maintenance plan generated for ${componentLabel} (${risk}).`)
  }

  return {
    component,
    setComponent,
    risk,
    setRisk,
    displayedComponent,
    displayedRisk,
    viewStructurePlan,
    pressed,
  }
}

import { riskLevelOptions, structureOptions } from '../../data/planner'
import { SelectOptions } from '../Shared/SelectOptions'
import type { RiskLevel, StructureType } from '../../types'

interface PlannerFormProps {
  component: StructureType
  setComponent: (value: StructureType) => void
  risk: RiskLevel
  setRisk: (value: RiskLevel) => void
  onView: () => void
  pressed: boolean
}

export function PlannerForm({ component, setComponent, risk, setRisk, onView, pressed }: PlannerFormProps) {
  return (
    <div className="neumorphic-card p-8 space-y-6">
      <h4 className="text-2xl font-semibold text-gray-700 mb-4">Select Component and Risk Level</h4>
      <label htmlFor="component-select" className="block text-sm font-medium mb-1">
        Structural Component:
      </label>
      <select
        id="component-select"
        className="neumorphic-input cursor-pointer"
        value={component}
        onChange={(e) => setComponent(e.target.value as StructureType)}
      >
        <SelectOptions options={structureOptions} />
      </select>

      <label htmlFor="risk-select" className="block text-sm font-medium mb-1">
        Diagnosed Risk Level:
      </label>
      <select
        id="risk-select"
        className="neumorphic-input cursor-pointer"
        value={risk}
        onChange={(e) => setRisk(e.target.value as RiskLevel)}
      >
        <SelectOptions options={riskLevelOptions} />
      </select>

      <button
        onClick={onView}
        id="planner-btn"
        className={`w-full mt-6 py-3 font-bold text-lg neumorphic-cta${pressed ? ' neumorphic-pressed' : ''}`}
      >
        View Maintenance Plan
      </button>
    </div>
  )
}

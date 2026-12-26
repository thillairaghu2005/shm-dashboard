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
    <div className="shm-panel p-6 flex flex-col gap-4">
      <h3 className="text-base font-semibold text-fg">Select component and risk level</h3>

      <div>
        <label htmlFor="component-select" className="shm-label">
          Structural component
        </label>
        <select
          id="component-select"
          className="shm-input cursor-pointer"
          value={component}
          onChange={(e) => setComponent(e.target.value as StructureType)}
        >
          <SelectOptions options={structureOptions} />
        </select>
      </div>

      <div>
        <label htmlFor="risk-select" className="shm-label">
          Diagnosed risk level
        </label>
        <select
          id="risk-select"
          className="shm-input cursor-pointer"
          value={risk}
          onChange={(e) => setRisk(e.target.value as RiskLevel)}
        >
          <SelectOptions options={riskLevelOptions} />
        </select>
      </div>

      <button
        type="button"
        onClick={onView}
        id="planner-btn"
        className={`shm-btn-primary w-full py-2.5 text-sm mt-1${pressed ? ' scale-[0.99]' : ''}`}
      >
        View Maintenance Plan
      </button>
    </div>
  )
}

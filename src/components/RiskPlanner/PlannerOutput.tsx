import { CalendarCheck } from 'lucide-react'
import { planTasks, priorityColorClass, priorityTone, structPlans, structureOptions } from '../../data/planner'
import type { RiskLevel, StructureType } from '../../types'
import { StatusBadge } from '../Shared/StatusBadge'

interface PlannerOutputProps {
  component: StructureType
  risk: RiskLevel
}

export function PlannerOutput({ component, risk }: PlannerOutputProps) {
  const componentLabel = structureOptions.find((o) => o.value === component)?.label ?? component
  const priorityText = structPlans[component][risk]
  const tasks = planTasks[risk]

  return (
    <div id="planner-output" className="shm-panel p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarCheck className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <h3 id="planner-component-title" className="text-base font-semibold text-fg">
            {componentLabel} — maintenance plan
          </h3>
        </div>
        <StatusBadge tone={priorityTone[risk]}>
          {`${risk.charAt(0).toUpperCase() + risk.slice(1)} risk`}
        </StatusBadge>
      </div>

      <div className="shm-well p-4 flex flex-col gap-1">
        <span className="font-secondary text-xs text-fg-muted">Recommended priority</span>
        <p id="planner-priority" className={`text-base font-semibold ${priorityColorClass[risk]}`}>
          {priorityText}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-secondary text-xs font-medium text-fg-muted">
          Required actions (next 30 days)
        </span>
        <ol id="planner-tasks" className="list-decimal pl-5 text-sm text-fg-secondary flex flex-col gap-1.5 leading-relaxed">
          {tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ol>
      </div>
    </div>
  )
}

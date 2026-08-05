import { CalendarCheck } from 'lucide-react'
import { planTasks, priorityColorClass, structPlans, structureOptions } from '../../data/planner'
import type { RiskLevel, StructureType } from '../../types'

interface PlannerOutputProps {
  component: StructureType
  risk: RiskLevel
}

export function PlannerOutput({ component, risk }: PlannerOutputProps) {
  const componentLabel = structureOptions.find((o) => o.value === component)?.label ?? component
  const priorityText = structPlans[component][risk]
  const tasks = planTasks[risk]

  return (
    <div id="planner-output" className="neumorphic-card p-8 space-y-6">
      <h4 className="text-2xl font-semibold text-gray-800 flex items-center space-x-2">
        <CalendarCheck className="w-6 h-6" />
        <span id="planner-component-title">{componentLabel} - Maintenance Plan</span>
      </h4>

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-500">Current Priority Level:</p>
        <p id="planner-priority" className={`text-xl font-bold ${priorityColorClass[risk]}`}>
          {priorityText}
        </p>
      </div>
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-500">Required Actions (Next 30 Days):</p>
        <ul id="planner-tasks" className="list-disc pl-5 text-base text-gray-600 space-y-1">
          {tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

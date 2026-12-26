import { useView } from '../../hooks/useView'
import { useOptimization } from '../../hooks/useOptimization'
import { ViewHeader } from '../Shared/ViewHeader'
import { OptimizationForm } from './OptimizationForm'
import { OptimizationOutput } from './OptimizationOutput'

export function OptimizationView() {
  const { activeView } = useView()
  const {
    density,
    setDensity,
    ai,
    setAi,
    manual,
    setManual,
    used,
    remaining,
    overBudget,
    result,
    calculate,
    pressed,
  } = useOptimization()

  return (
    <div
      id="view-optimization"
      className={`app-view flex flex-col gap-8${activeView === 'optimization' ? ' active' : ''}`}
    >
      <ViewHeader
        title="Inspection Efficiency Calculator"
        description="Allocate a 100% inspection budget across data collection, AI processing, and manual review. The reference optimal split is 50:30:20."
        viewId="optimization"
      />

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <OptimizationForm
            density={density}
            setDensity={setDensity}
            ai={ai}
            setAi={setAi}
            manual={manual}
            setManual={setManual}
            used={used}
            remaining={remaining}
            overBudget={overBudget}
            onSubmit={calculate}
            pressed={pressed}
          />
        </div>
        <div className="lg:col-span-7">
          <OptimizationOutput result={result} />
        </div>
      </div>
    </div>
  )
}

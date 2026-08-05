import { useView } from '../../hooks/useView'
import { useOptimization } from '../../hooks/useOptimization'
import { ViewHeader } from '../Shared/ViewHeader'
import { OptimizationForm } from './OptimizationForm'
import { OptimizationOutput } from './OptimizationOutput'

export function OptimizationView() {
  const { activeView } = useView()
  const { density, setDensity, ai, setAi, manual, setManual, remaining, overBudget, result, calculate, pressed } =
    useOptimization()

  return (
    <div id="view-optimization" className={`app-view space-y-8${activeView === 'optimization' ? ' active' : ''}`}>
      <ViewHeader title="Inspection Efficiency Calculator" viewId="optimization" />
      <p className="text-gray-600 max-w-3xl">
        Allocate your 100% inspection budget across key phases. The optimal split for microcrack
        detection is 50% Sensor Density (Data Quality), 30% AI Processing, 20% Manual Verification.
      </p>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <OptimizationForm
          density={density}
          setDensity={setDensity}
          ai={ai}
          setAi={setAi}
          manual={manual}
          setManual={setManual}
          remaining={remaining}
          overBudget={overBudget}
          onSubmit={calculate}
          pressed={pressed}
        />
        <OptimizationOutput result={result} />
      </div>
    </div>
  )
}

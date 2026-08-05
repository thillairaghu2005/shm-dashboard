import { useView } from '../../hooks/useView'
import { useRiskAssessment } from '../../hooks/useRiskAssessment'
import { usePlanner } from '../../hooks/usePlanner'
import { ViewHeader } from '../Shared/ViewHeader'
import { RiskAnalyzerForm } from './RiskAnalyzerForm'
import { RiskAnalyzerOutput } from './RiskAnalyzerOutput'
import { PlannerForm } from './PlannerForm'
import { PlannerOutput } from './PlannerOutput'

export function RiskPlannerView() {
  const { activeView } = useView()
  const { register, onSubmit, result, pressed: riskPressed } = useRiskAssessment()
  const {
    component,
    setComponent,
    risk,
    setRisk,
    displayedComponent,
    displayedRisk,
    viewStructurePlan,
    pressed: plannerPressed,
  } = usePlanner()

  return (
    <div
      id="view-risk-planner"
      className={`app-view space-y-12${activeView === 'risk-planner' ? ' active' : ''}`}
    >
      <ViewHeader title="Structural Risk Assessment & Maintenance Planner" viewId="risk-planner" />
      <p className="text-gray-600 max-w-3xl">
        Input field data, ultrasonic, and material chemistry readings to get an AI-powered risk score,
        then generate a maintenance action plan. Accurate input leads to precise maintenance scheduling.
      </p>

      <section className="space-y-6">
        <h3 className="text-3xl font-semibold text-gray-700">1. Analyze Structural Risk</h3>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <RiskAnalyzerForm register={register} onSubmit={onSubmit} pressed={riskPressed} />
          <RiskAnalyzerOutput result={result} />
        </div>
      </section>

      <div className="h-px bg-gray-300 my-10" />

      <section className="space-y-6">
        <h3 className="text-3xl font-semibold text-gray-700">2. Generate Maintenance Plan</h3>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <PlannerForm
            component={component}
            setComponent={setComponent}
            risk={risk}
            setRisk={setRisk}
            onView={viewStructurePlan}
            pressed={plannerPressed}
          />
          <PlannerOutput component={displayedComponent} risk={displayedRisk} />
        </div>
      </section>
    </div>
  )
}

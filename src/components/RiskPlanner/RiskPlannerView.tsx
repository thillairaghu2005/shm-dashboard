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
      className={`app-view flex flex-col gap-10${activeView === 'risk-planner' ? ' active' : ''}`}
    >
      <ViewHeader
        title="Risk Assessment & Maintenance Planner"
        description="Combine ultrasonic metrics and concrete chemistry readings to calculate structural risk, then generate a prioritized 30-day maintenance schedule."
        viewId="risk-planner"
      />

      <section className="flex flex-col gap-5" aria-labelledby="risk-section-heading">
        <h2 id="risk-section-heading" className="text-lg font-semibold tracking-tight text-fg">
          Structural risk scoring
        </h2>
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <RiskAnalyzerForm register={register} onSubmit={onSubmit} pressed={riskPressed} />
          </div>
          <div className="lg:col-span-5">
            <RiskAnalyzerOutput result={result} />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-5" aria-labelledby="planner-section-heading">
        <h2 id="planner-section-heading" className="text-lg font-semibold tracking-tight text-fg">
          Maintenance schedule generator
        </h2>
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <PlannerForm
              component={component}
              setComponent={setComponent}
              risk={risk}
              setRisk={setRisk}
              onView={viewStructurePlan}
              pressed={plannerPressed}
            />
          </div>
          <div className="lg:col-span-7">
            <PlannerOutput component={displayedComponent} risk={displayedRisk} />
          </div>
        </div>
      </section>
    </div>
  )
}

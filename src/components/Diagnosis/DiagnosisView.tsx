import { useView } from '../../hooks/useView'
import { useDiagnosis } from '../../hooks/useDiagnosis'
import { ViewHeader } from '../Shared/ViewHeader'
import { DiagnosisForm } from './DiagnosisForm'
import { DiagnosisOutput } from './DiagnosisOutput'
import { ScalogramSection } from './ScalogramSection'

export function DiagnosisView() {
  const { activeView } = useView()
  const { symptom, setSymptom, result, runDiagnosis, pressed } = useDiagnosis()

  return (
    <div
      id="view-ai-diagnosis"
      className={`app-view flex flex-col gap-10${activeView === 'ai-diagnosis' ? ' active' : ''}`}
    >
      <ViewHeader
        title="AI Signal Diagnostics"
        description="Triage ultrasonic waveform anomalies with rule-based mitigation plans and simulate wavelet scalogram inputs used by CNN crack classifiers."
        viewId="ai-diagnosis"
      />

      <section className="flex flex-col gap-5" aria-labelledby="anomaly-heading">
        <h2 id="anomaly-heading" className="text-lg font-semibold tracking-tight text-fg">
          Anomaly diagnosis &amp; action plan
        </h2>
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <DiagnosisForm symptom={symptom} setSymptom={setSymptom} onRun={runDiagnosis} pressed={pressed} />
          </div>
          <div className="lg:col-span-7">
            <DiagnosisOutput result={result} />
          </div>
        </div>
      </section>

      <ScalogramSection />
    </div>
  )
}

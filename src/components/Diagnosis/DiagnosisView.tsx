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
      className={`app-view space-y-12${activeView === 'ai-diagnosis' ? ' active' : ''}`}
    >
      <ViewHeader title="AI Signal Diagnostics" viewId="ai-diagnosis" />
      <p className="text-gray-600 max-w-3xl">
        This module provides AI-based diagnosis for signal anomalies and simulates the image processing
        pipeline used by the CNN crack classification models. Deep learning enables accurate microcrack
        classification.
      </p>

      <section className="space-y-6">
        <h3 className="text-3xl font-semibold text-gray-700">1. Anomaly Diagnosis &amp; Action Plan</h3>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <DiagnosisForm symptom={symptom} setSymptom={setSymptom} onRun={runDiagnosis} pressed={pressed} />
          <DiagnosisOutput result={result} />
        </div>
      </section>

      <div className="h-px bg-gray-300 my-10" />

      <ScalogramSection />
    </div>
  )
}

import { symptomOptions } from '../../data/diagnosis'
import { SelectOptions } from '../Shared/SelectOptions'
import type { SymptomKey } from '../../types'

interface DiagnosisFormProps {
  symptom: SymptomKey
  setSymptom: (value: SymptomKey) => void
  onRun: () => void
  pressed: boolean
}

export function DiagnosisForm({ symptom, setSymptom, onRun, pressed }: DiagnosisFormProps) {
  return (
    <div className="neumorphic-card p-8 space-y-6">
      <h4 className="text-2xl font-semibold text-gray-700 mb-4">Select Wave Anomaly</h4>
      <label htmlFor="symptom-select" className="block text-sm font-medium mb-1">
        Observed Signal Issue:
      </label>
      <select
        id="symptom-select"
        className="neumorphic-input cursor-pointer"
        value={symptom}
        onChange={(e) => setSymptom(e.target.value as SymptomKey)}
      >
        <SelectOptions options={symptomOptions} />
      </select>

      <button
        onClick={onRun}
        id="diagnosis-btn"
        className={`w-full mt-6 py-3 font-bold text-lg neumorphic-cta${pressed ? ' neumorphic-pressed' : ''}`}
      >
        Run AI Signal Analysis
      </button>
    </div>
  )
}

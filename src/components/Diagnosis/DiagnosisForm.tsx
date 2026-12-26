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
    <div className="shm-panel p-6 flex flex-col gap-4">
      <h3 className="text-base font-semibold text-fg">Select wave anomaly</h3>

      <div>
        <label htmlFor="symptom-select" className="shm-label">
          Observed signal issue
        </label>
        <select
          id="symptom-select"
          className="shm-input cursor-pointer"
          value={symptom}
          onChange={(e) => setSymptom(e.target.value as SymptomKey)}
        >
          <SelectOptions options={symptomOptions} />
        </select>
      </div>

      <button
        type="button"
        onClick={onRun}
        id="diagnosis-btn"
        className={`shm-btn-primary w-full py-2.5 text-sm mt-1${pressed ? ' scale-[0.99]' : ''}`}
      >
        Run AI Signal Analysis
      </button>
    </div>
  )
}

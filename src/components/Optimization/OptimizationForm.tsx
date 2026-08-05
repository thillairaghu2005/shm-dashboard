interface OptimizationFormProps {
  density: number
  setDensity: (value: number) => void
  ai: number
  setAi: (value: number) => void
  manual: number
  setManual: (value: number) => void
  remaining: number
  overBudget: boolean
  onSubmit: (e: React.FormEvent) => void
  pressed: boolean
}

export function OptimizationForm({
  density,
  setDensity,
  ai,
  setAi,
  manual,
  setManual,
  remaining,
  overBudget,
  onSubmit,
  pressed,
}: OptimizationFormProps) {
  return (
    <div className="neumorphic-card p-8 space-y-6">
      <h3 className="text-2xl font-semibold text-gray-700">Allocate Inspection Budget (%)</h3>

      <form id="optimization-form" onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="budget-density" className="block text-sm font-medium mb-1 flex justify-between">
            <span>Sensor Placement Density (Data Quality) (%)</span>
            <span id="val-density" className="font-bold text-blue-600">
              {density}%
            </span>
          </label>
          <input
            type="range"
            id="budget-density"
            value={density}
            min={0}
            max={100}
            onChange={(e) => setDensity(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
          />
        </div>
        <div>
          <label htmlFor="budget-ai" className="block text-sm font-medium mb-1 flex justify-between">
            <span>AI Processing Time (CNN Analysis) (%)</span>
            <span id="val-ai" className="font-bold text-red-600">
              {ai}%
            </span>
          </label>
          <input
            type="range"
            id="budget-ai"
            value={ai}
            min={0}
            max={100}
            onChange={(e) => setAi(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
          />
        </div>
        <div>
          <label htmlFor="budget-manual" className="block text-sm font-medium mb-1 flex justify-between">
            <span>Manual Verification/Reports (%)</span>
            <span id="val-manual" className="font-bold text-gray-600">
              {manual}%
            </span>
          </label>
          <input
            type="range"
            id="budget-manual"
            value={manual}
            min={0}
            max={100}
            onChange={(e) => setManual(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
          />
        </div>

        <div className="neumorphic-card p-4 rounded-xl text-center font-bold">
          <p className="text-sm font-medium text-gray-500">Remaining Budget %</p>
          <p id="remaining-budget" className={`text-2xl ${overBudget ? 'text-red-600' : 'text-yellow-600'}`}>
            {overBudget ? `OVER budget by ${Math.abs(remaining)}%` : `${remaining}%`}
          </p>
        </div>

        <button
          type="submit"
          id="optimize-btn"
          disabled={overBudget}
          className={`w-full mt-6 py-3 font-bold text-lg neumorphic-cta${pressed ? ' neumorphic-pressed' : ''}`}
        >
          Calculate Detection Accuracy
        </button>
      </form>
    </div>
  )
}

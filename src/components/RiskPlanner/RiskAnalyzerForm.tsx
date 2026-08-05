import type { UseFormRegister } from 'react-hook-form'
import type { RiskFormValues } from '../../types'

interface RiskAnalyzerFormProps {
  register: UseFormRegister<RiskFormValues>
  onSubmit: (e: React.FormEvent) => void
  pressed: boolean
}

export function RiskAnalyzerForm({ register, onSubmit, pressed }: RiskAnalyzerFormProps) {
  return (
    <div className="neumorphic-card p-8 space-y-6">
      <h4 className="text-2xl font-semibold text-gray-700 mb-4">Input Structural &amp; Wave Data</h4>

      <form id="demo-form" onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="input-structure" className="block text-sm font-medium mb-1">
              Structure Type
            </label>
            <select id="input-structure" className="neumorphic-input cursor-pointer" {...register('structure')}>
              <option value="pillar">Bridge/Pillar</option>
              <option value="beam">Building Beam</option>
              <option value="slab">Road/Slab</option>
              <option value="foundation">Foundation</option>
            </select>
          </div>
          <div>
            <label htmlFor="input-mix-grade" className="block text-sm font-medium mb-1">
              Concrete Mix Grade
            </label>
            <select id="input-mix-grade" className="neumorphic-input cursor-pointer" {...register('mixGrade')}>
              <option value="m20">M20 (Standard)</option>
              <option value="m30">M30 (Good)</option>
              <option value="m40">M40 (High Strength)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="input-tof" className="block text-sm font-medium mb-1">
              Time of Flight (μs)
            </label>
            <input
              type="number"
              id="input-tof"
              className="neumorphic-input"
              required
              placeholder="Optimal < 80"
              {...register('tof', { valueAsNumber: true })}
            />
          </div>
          <div>
            <label htmlFor="input-pv" className="block text-sm font-medium mb-1">
              Pulse Velocity (km/s)
            </label>
            <input
              type="number"
              id="input-pv"
              step="0.1"
              className="neumorphic-input"
              required
              placeholder="Optimal > 4.0"
              {...register('pv', { valueAsNumber: true })}
            />
          </div>
          <div>
            <label htmlFor="input-attenuation" className="block text-sm font-medium mb-1">
              Attenuation (dB)
            </label>
            <input
              type="number"
              id="input-attenuation"
              className="neumorphic-input"
              required
              {...register('attenuation', { valueAsNumber: true })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="input-chlorine-risk" className="block text-sm font-medium mb-1">
              Chlorine Ion Conc. (% wt cement)
            </label>
            <input
              type="number"
              id="input-chlorine-risk"
              step="0.05"
              className="neumorphic-input"
              required
              placeholder="Critical > 0.4%"
              {...register('chlorineRisk', { valueAsNumber: true })}
            />
          </div>
          <div>
            <label htmlFor="input-ph-risk" className="block text-sm font-medium mb-1">
              Concrete pH Level
            </label>
            <input
              type="number"
              id="input-ph-risk"
              step="0.5"
              className="neumorphic-input"
              required
              placeholder="Carbonation Risk < 9.5"
              {...register('phRisk', { valueAsNumber: true })}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="input-thickness" className="block text-sm font-medium mb-1">
              Section Thickness (cm)
            </label>
            <input
              type="number"
              id="input-thickness"
              className="neumorphic-input"
              required
              {...register('thickness', { valueAsNumber: true })}
            />
          </div>
          <div>
            <label htmlFor="input-crack-width" className="block text-sm font-medium mb-1">
              Observed Crack Width (mm)
            </label>
            <input
              type="number"
              id="input-crack-width"
              step="0.1"
              className="neumorphic-input"
              required
              {...register('crackWidth', { valueAsNumber: true })}
            />
          </div>
          <div>
            <label htmlFor="input-cover-depth" className="block text-sm font-medium mb-1">
              Rebar Cover Depth (mm)
            </label>
            <input
              type="number"
              id="input-cover-depth"
              className="neumorphic-input"
              required
              placeholder="Min 20mm"
              {...register('coverDepth', { valueAsNumber: true })}
            />
          </div>
        </div>

        <div>
          <label htmlFor="input-repair-cost" className="block text-sm font-medium mb-1">
            Estimated Inspection Cost (₹, mock)
          </label>
          <input
            type="number"
            id="input-repair-cost"
            className="neumorphic-input"
            required
            {...register('repairCost', { valueAsNumber: true })}
          />
        </div>

        <button
          type="submit"
          id="recommend-btn"
          className={`w-full mt-6 py-3 font-bold text-lg neumorphic-cta${pressed ? ' neumorphic-pressed' : ''}`}
        >
          Analyze Structural Risk
        </button>
      </form>
    </div>
  )
}

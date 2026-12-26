import { useState } from 'react'
import type { UseFormRegister } from 'react-hook-form'
import type { RiskFormValues } from '../../types'

interface RiskAnalyzerFormProps {
  register: UseFormRegister<RiskFormValues>
  onSubmit: (e: React.FormEvent) => void
  pressed: boolean
}

export function RiskAnalyzerForm({ register, onSubmit, pressed }: RiskAnalyzerFormProps) {
  const [formError, setFormError] = useState<string | null>(null)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!event.currentTarget.checkValidity()) {
      setFormError('Verify all numeric inputs are within the valid engineering ranges.')
      return
    }
    setFormError(null)
    onSubmit(event)
  }

  return (
    <div className="shm-panel p-6 flex flex-col gap-5">
      <h3 className="text-base font-semibold text-fg">Structural &amp; ultrasonic parameters</h3>

      <form id="demo-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="input-structure" className="shm-label">
              Structure type
            </label>
            <select id="input-structure" className="shm-input cursor-pointer" {...register('structure')}>
              <option value="pillar">Bridge / Pillar</option>
              <option value="beam">Building Beam</option>
              <option value="slab">Road / Slab</option>
              <option value="foundation">Foundation</option>
            </select>
          </div>
          <div>
            <label htmlFor="input-mix-grade" className="shm-label">
              Concrete mix grade
            </label>
            <select id="input-mix-grade" className="shm-input cursor-pointer" {...register('mixGrade')}>
              <option value="m20">M20 (Standard)</option>
              <option value="m30">M30 (Good)</option>
              <option value="m40">M40 (High Strength)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="input-tof" className="shm-label">
              Time of Flight (μs)
            </label>
            <input
              type="number"
              id="input-tof"
              min={0}
              max={1000}
              step="0.1"
              className="shm-input tabular-nums"
              required
              placeholder="Optimal < 80"
              {...register('tof', { valueAsNumber: true, min: 0, max: 1000 })}
            />
          </div>
          <div>
            <label htmlFor="input-pv" className="shm-label">
              Pulse Velocity (km/s)
            </label>
            <input
              type="number"
              id="input-pv"
              min={0.5}
              max={8}
              step="0.01"
              className="shm-input tabular-nums"
              required
              placeholder="Optimal > 4.0"
              {...register('pv', { valueAsNumber: true, min: 0.5, max: 8 })}
            />
          </div>
          <div>
            <label htmlFor="input-attenuation" className="shm-label">
              Attenuation (dB)
            </label>
            <input
              type="number"
              id="input-attenuation"
              min={0}
              max={100}
              step="0.1"
              className="shm-input tabular-nums"
              required
              {...register('attenuation', { valueAsNumber: true, min: 0, max: 100 })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="input-chlorine-risk" className="shm-label">
              Chlorine ion conc. (% wt cement)
            </label>
            <input
              type="number"
              id="input-chlorine-risk"
              min={0}
              max={5}
              step="0.01"
              className="shm-input tabular-nums"
              required
              placeholder="Critical > 0.4%"
              {...register('chlorineRisk', { valueAsNumber: true, min: 0, max: 5 })}
            />
          </div>
          <div>
            <label htmlFor="input-ph-risk" className="shm-label">
              Concrete pH level
            </label>
            <input
              type="number"
              id="input-ph-risk"
              min={0}
              max={14}
              step="0.1"
              className="shm-input tabular-nums"
              required
              placeholder="Carbonation < 9.5"
              {...register('phRisk', { valueAsNumber: true, min: 0, max: 14 })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="input-thickness" className="shm-label">
              Section thickness (cm)
            </label>
            <input
              type="number"
              id="input-thickness"
              min={1}
              max={500}
              className="shm-input tabular-nums"
              required
              {...register('thickness', { valueAsNumber: true, min: 1, max: 500 })}
            />
          </div>
          <div>
            <label htmlFor="input-crack-width" className="shm-label">
              Crack width (mm)
            </label>
            <input
              type="number"
              id="input-crack-width"
              min={0}
              max={50}
              step="0.01"
              className="shm-input tabular-nums"
              required
              {...register('crackWidth', { valueAsNumber: true, min: 0, max: 50 })}
            />
          </div>
          <div>
            <label htmlFor="input-cover-depth" className="shm-label">
              Rebar cover depth (mm)
            </label>
            <input
              type="number"
              id="input-cover-depth"
              min={0}
              max={200}
              className="shm-input tabular-nums"
              required
              placeholder="Min 20 mm"
              {...register('coverDepth', { valueAsNumber: true, min: 0, max: 200 })}
            />
          </div>
        </div>

        <div>
          <label htmlFor="input-repair-cost" className="shm-label">
            Estimated inspection cost (INR, simulated)
          </label>
          <input
            type="number"
            id="input-repair-cost"
            min={0}
            max={100000000}
            className="shm-input tabular-nums"
            required
            {...register('repairCost', { valueAsNumber: true, min: 0, max: 100000000 })}
          />
        </div>

        {formError && (
          <p role="alert" className="text-sm text-status-error">
            {formError}
          </p>
        )}

        <button
          type="submit"
          id="recommend-btn"
          className={`shm-btn-primary w-full py-2.5 text-sm mt-1${pressed ? ' scale-[0.99]' : ''}`}
        >
          Analyze Structural Risk
        </button>
      </form>
    </div>
  )
}

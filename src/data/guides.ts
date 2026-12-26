import type { ViewId } from '../types'

export const guides: Record<ViewId, string> = {
  dashboard:
    'System overview showing live simulated NDT baselines and module shortcuts. Use "Open Live NDT Data" or the sidebar to inspect sensor metrics, waveforms, coverage paths, risk scoring, and documentation.',
  metrics:
    'Simulates real-time ultrasonic and chemical sensor readings. Enter Time of Flight (TOF), Pulse Velocity (PV), and Signal Attenuation values, then run a simulation to update status assessments across the dashboard and risk analyzer.',
  'wave-analyzer':
    'Adjust Crack Size, Transducer Frequency, and Material Dampening to inspect how internal discontinuities delay the time-domain P-wave arrival and attenuate high-frequency FFT components.',
  'coverage-map':
    'Visualizes direct versus detour ultrasonic wave paths across a concrete section. Choose a structural scenario to load preset parameters and run the wave propagation simulation.',
  'risk-planner':
    'Combine ultrasonic measurements (TOF, PV, attenuation) with material chemistry (chlorine, pH, cover depth) to estimate structural risk and crack depth, then generate a prioritized 30-day maintenance plan.',
  'ai-diagnosis':
    'Select an observed signal anomaly for a rule-based cause and mitigation plan, or switch waveform states in the Scalogram Simulator to inspect simulated wavelet energy distributions.',
  optimization:
    'Allocate a 100% inspection budget across Sensor Density, AI Processing, and Manual Verification. Compare your split against the 50:30:20 reference target for microcrack detection efficiency.',
  library:
    'Reference documentation covering ultrasonic pulse velocity testing, wavelet scalogram classification, and concrete degradation mechanisms. Select a category tab and open detailed overview notes.',
  chatbot:
    'Rule-based Q&A assistant covering TOF, pulse velocity, crack detection, and ground-penetrating radar (GPR). Ask a concise question or pick a suggested topic below the transcript.',
}

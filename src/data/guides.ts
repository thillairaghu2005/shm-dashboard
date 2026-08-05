import type { ViewId } from '../types'

export const guides: Record<ViewId, string> = {
  dashboard:
    "This is the main overview. The 'Explore Now' button takes you directly to the Live Data to start monitoring. Use the sidebar to navigate the full suite of NDT tools.",
  metrics:
    "LIVE NDT DATA: This section simulates real-time sensor readings. Input values in the form to see instantaneous status assessments. Look for 'red' statuses which indicate high risk. Use the input fields to simulate a reading.",
  'wave-analyzer':
    'WAVE ANALYZER: Manipulate the sliders (Crack Size, Frequency, Dampening) to visualize their effect on the Time-Domain Waveform and Frequency Spectrum. This helps understand wave physics.',
  'coverage-map':
    "COVERAGE MAP: Visualize the wave path in 3D. Choose a **Structural Scenario** to load preset crack conditions. Click 'Run Wave Animation' to see how the wave is forced into a longer, detoured path.",
  'risk-planner':
    'RISK & PLANNER: Use the **Analyze Structural Risk** form to combine NDT data (TOF, PV) with material chemistry (Chlorine, pH) to generate an AI-powered risk score and estimated crack depth. Then, use the **Maintenance Plan** section to generate recommended actions based on the risk level.',
  'ai-diagnosis':
    'AI DIAGNOSTICS: In Section 1, select a **Signal Anomaly** to receive an immediate AI-generated cause and mitigation plan. Section 2 simulates the conversion of raw data into a Scalogram image, which is the input for the CNN crack classification model.',
  optimization:
    'INSPECTION EFFICIENCY: Allocate your 100% inspection budget across Sensor Density, AI Processing, and Manual Verification. Click **Calculate Detection Accuracy** to see the simulated impact of your resource allocation against the optimal split (50:30:20).',
  library:
    'RESEARCH LIBRARY: Explore categorized documentation on Ultrasonic Testing, AI/ML, and Material Science. Use the tabs to filter content and click **View Detailed Documentation** for the full technical papers.',
  chatbot:
    'EXPERT CHAT: Ask the AI Assistant specific, technical questions about concrete NDT, ultrasonic principles, or sensor setup. The AI is trained on the full project documentation.',
}

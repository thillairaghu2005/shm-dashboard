/** Rule-based reply engine for the local SHM Expert Chat simulation. */
export function generateAIResponse(query: string): string {
  const lowerQuery = query.toLowerCase()

  if (lowerQuery.includes('tof') || lowerQuery.includes('time of flight')) {
    return 'Time of Flight (TOF) is the time it takes for the ultrasonic pulse to pass through concrete. A high TOF suggests the wave traveled a longer path, typically indicating a crack, void, or material discontinuity along the direct line between transducers.'
  }
  if (lowerQuery.includes('pv') || lowerQuery.includes('pulse velocity')) {
    return 'Pulse Velocity (PV) is calculated by dividing path distance by TOF. A low PV indicates lower density or internal deterioration such as microcracks, high porosity, or weak cement paste.'
  }
  if (lowerQuery.includes('crack') || lowerQuery.includes('void')) {
    return 'For crack detection, the AI workflow evaluates signal frequency and amplitude shifts via wavelet scalograms. A sudden drop in pulse velocity or elevated attenuation flags internal flaws. Use the AI Diagnostics view to inspect specific symptoms.'
  }
  if (lowerQuery.includes('gpr') || lowerQuery.includes('radar')) {
    return 'Ground Penetrating Radar (GPR) complements ultrasonic testing. While ultrasonics detect wave path disruptions and stiffness loss, GPR maps rebar locations, tendon ducts, and large near-surface voids.'
  }
  if (lowerQuery.includes('attenuation') || lowerQuery.includes('damp')) {
    return 'Signal attenuation (dB) measures amplitude loss as the wave travels through concrete. Elevated attenuation points to microcracking, honeycombing, moisture ingress, or poor surface coupling.'
  }
  if (lowerQuery.includes('thank') || lowerQuery.includes('great')) {
    return 'Happy to help. Ask anytime about ultrasonic testing, pulse velocity thresholds, or inspection workflows.'
  }
  return 'That question falls outside the local prototype rules. Try asking about Time of Flight (TOF), Pulse Velocity (PV), attenuation, cracks/voids, or Ground Penetrating Radar (GPR).'
}

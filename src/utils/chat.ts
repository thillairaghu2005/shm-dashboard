/** Mirrors the original generateAIResponse() rule-based reply engine. */
export function generateAIResponse(query: string): string {
  const lowerQuery = query.toLowerCase()

  if (lowerQuery.includes('tof') || lowerQuery.includes('time of flight')) {
    return 'Time of Flight (TOF) is the time it takes for the ultrasonic pulse to pass through the concrete. A **high TOF** suggests the wave took a longer path, typically indicating a crack, void, or material discontinuity in the straight path.'
  } else if (lowerQuery.includes('pv') || lowerQuery.includes('pulse velocity')) {
    return 'Pulse Velocity (PV) is calculated by dividing the path distance by the TOF. A **low PV** means the concrete is likely of lower density or has internal deterioration, often due to microcracks or weak cement paste.'
  } else if (lowerQuery.includes('crack') || lowerQuery.includes('void')) {
    return "For crack detection, the AI analyzes signal frequency and amplitude changes (scalograms). A sudden drop in wave velocity or high attenuation confirms internal flaw presence. Please use the 'Crack Diagnosis' simulator for specific symptoms."
  } else if (lowerQuery.includes('gpr') || lowerQuery.includes('radar')) {
    return 'Ground Penetrating Radar (GPR) is an excellent complementary NDT method. While ultrasonics detect wave disruptions, GPR is better for mapping rebar locations, tendon ducts, and large, near-surface voids in concrete.'
  } else if (lowerQuery.includes('thank') || lowerQuery.includes('great')) {
    return "You're very welcome! Ensuring structural safety is critical. Feel free to ask anything else about NDT or your project."
  } else {
    return "That's a complex SHM query! My training covers NDT methods, ultrasonic principles, and AI classification. Is your question about **TOF, Pulse Velocity, or AI processing?"
  }
}

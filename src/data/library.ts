import type { LibraryCategory, LibraryEntry } from '../types'

export const libraryContent: Record<LibraryCategory, LibraryEntry> = {
  ultrasonic: {
    title: 'Ultrasonic Testing Principles',
    description:
      'Learn about ultrasonic wave propagation in concrete, focusing on Time of Flight (TOF) and Pulse Velocity (PV) methods. Understand how a crack acts as a wave scatterer and how signal attenuation correlates with internal damage.',
    modules: [
      'Module 1: P-Wave vs. S-Wave Velocity in Cementitious Materials',
      'Module 2: Direct, Semi-Direct, and Indirect Measurement Setup',
      'Module 3: Transducer Calibration and Couplant Use',
    ],
    fullDocumentation: `
        <p class="text-lg font-bold text-gray-700">Non-Destructive Testing (NDT) with Ultrasonics</p>
        <p>Ultrasonic Pulse Velocity (UPV) is a primary NDT technique for concrete. In healthy concrete, the ultrasonic wave (P-wave) travels rapidly (4.5 km/s or higher). The presence of a crack or void forces the wave to travel a detour (a longer path), leading to a higher Time of Flight (TOF) and a lower Pulse Velocity (PV), directly correlating with internal structural damage.</p>

        <h4 class="text-xl font-semibold text-gray-700 mt-4">Wave Types and Measurement Setup</h4>
        <ul class="list-disc pl-6 text-base space-y-2">
            <li><strong>P-Wave Velocity (Compressional Wave):</strong> The speed of this wave is the primary indicator of concrete quality and presence of gross flaws.</li>
            <li><strong>Transducer Setup:</strong> Direct transmission is the most sensitive method, placing the transmitter and receiver on opposite faces of the structure, maximizing energy transfer and accuracy.</li>
            <li><strong>Couplant:</strong> Essential to fill the minute air gaps between the transducer and the rough concrete surface, preventing signal loss.</li>
        </ul>

        <p class="text-lg font-bold text-gray-700 mt-6">Signal Processing Pipeline</p>
        <p>The raw signal received by the transducer is digitized by the Arduino/ESP32. This noisy, low-voltage signal requires significant conditioning using filters and amplification before the characteristic features (TOF, amplitude) can be reliably extracted by Python libraries like <strong>SciPy</strong>.</p>
    `,
  },
  ai: {
    title: 'AI/ML in Structural Health Monitoring (SHM)',
    description:
      'Deep dive into using deep learning networks like VGG16 and MobileNetV2 to classify ultrasonic time-frequency images (scalograms). AI models enhance accuracy in identifying microcracks vs. normal variations.',
    modules: [
      'Module 1: Creating Scalograms from Raw Waveforms',
      'Module 2: Introduction to CNN Architectures for Classification',
      'Module 3: Real-time Anomaly Detection Algorithms',
    ],
    fullDocumentation: `
        <p class="text-lg font-bold text-gray-700">Deep Learning for Microcrack Detection</p>
        <p>Traditional TOF analysis is effective for large flaws, but <strong>microcracks</strong> require highly sensitive analysis of the entire waveform profile. Our project addresses this using Non-linear Ultrasonic techniques combined with Deep Learning.</p>

        <h4 class="text-xl font-semibold text-gray-700 mt-4">The Scalogram/CNN Approach (L. Cheng et al.)</h4>
        <ul class="list-disc pl-6 text-base space-y-2">
            <li><strong>Conversion to Scalogram:</strong> Raw time-series ultrasonic data is converted into a Time-Frequency domain image (a Scalogram) using wavelet transformation. This image visually represents how signal frequency and energy evolve over time.</li>
            <li><strong>CNN Classification:</strong> Convolutional Neural Networks (<strong>VGG16 and MobileNetV2</strong>) are highly effective at image classification. We use them to analyze the Scalogram images and accurately classify the concrete status as 'Healthy', 'Microcrack', or 'Severe Flaw'.</li>
            <li><strong>Accuracy:</strong> The underlying research achieves over 94% accuracy in detecting internal microcracks, far surpassing linear methods.</li>
        </ul>

        <p class="text-lg font-bold text-gray-700 mt-6">Role of MobileNetV2</p>
        <p>MobileNetV2, specifically designed for mobile and embedded applications, allows the AI classification to be deployed efficiently on lighter hardware, supporting the system's objective of real-time, resilient monitoring.</p>
    `,
  },
  materials: {
    title: 'Concrete Material Science & Degradation',
    description:
      'Explore concrete mix grades (M20, M30, M40), water-cement ratios, and common degradation types like carbonation, sulfate attack, and rebar corrosion. Understanding the material helps interpret NDT results.',
    modules: [
      'Module 1: Understanding Concrete Mix Design',
      'Module 2: Corrosion Mechanisms and Prevention',
      'Module 3: Non-Linear Wave Behavior in Damaged Concrete',
    ],
    fullDocumentation: `
        <p class="text-lg font-bold text-gray-700">Factors Affecting Ultrasonic Velocity</p>
        <p>Ultrasonic Pulse Velocity (PV) is directly linked to the modulus of elasticity and density of the concrete. Low PV indicates lower compressive strength (e.g., in M20 concrete) or the presence of density-reducing elements like voids or microcracks.</p>

        <h4 class="text-xl font-semibold text-gray-700 mt-4">Common Degradation Types</h4>
        <ul class="list-disc pl-6 text-base space-y-2">
            <li><strong>Corrosion:</strong> Expansion of steel reinforcement (rebar) due to rust causes internal stress, leading to cracking (spalling). Our system detects these internal stress fractures early.</li>
            <li><strong>Alkali-Aggregate Reaction (AAR):</strong> A slow chemical reaction causing expansion and pattern cracking, which significantly reduces the structural integrity and PV readings over time.</li>
            <li><strong>Honeycombing:</strong> Large internal voids due to improper vibration or compaction, leading to massive signal scattering and attenuation, instantly flagging a poor-quality component.</li>
        </ul>

        <p class="text-lg font-bold text-gray-700 mt-6">Importance of Water-Cement Ratio</p>
        <p>The water-cement ratio is the most critical factor influencing strength and porosity. A high ratio (more water) leads to porous concrete, lower PV, and higher vulnerability to water ingress and long-term degradation.</p>
    `,
  },
}

import type { LibraryCategory, LibraryEntry } from '../types'

export const libraryContent: Record<LibraryCategory, LibraryEntry> = {
  ultrasonic: {
    title: 'Ultrasonic Testing Principles',
    description:
      'Wave propagation in concrete focusing on Time of Flight (TOF) and Pulse Velocity (PV) methods, scattering behavior at internal cracks, and attenuation correlation with damage.',
    modules: [
      'Module 1: P-Wave vs. S-Wave Velocity in Cementitious Materials',
      'Module 2: Direct, Semi-Direct, and Indirect Measurement Setup',
      'Module 3: Transducer Calibration and Couplant Use',
    ],
    sections: [
      {
        heading: 'Non-Destructive Testing (NDT) with Ultrasonics',
        paragraphs: [
          'Ultrasonic Pulse Velocity (UPV) is a primary NDT technique for concrete. In healthy concrete, the compressional P-wave travels rapidly (4.5 km/s or higher). Cracks or voids force the wave onto a longer detour path, increasing Time of Flight (TOF) and lowering Pulse Velocity (PV).',
        ],
      },
      {
        heading: 'Wave Types and Measurement Setup',
        bullets: [
          {
            label: 'P-Wave Velocity (Compressional Wave)',
            detail: 'Primary indicator of concrete quality, density, and the presence of gross internal flaws.',
          },
          {
            label: 'Transducer Setup',
            detail:
              'Direct transmission places the transmitter and receiver on opposite faces of the structure to maximize energy transfer and accuracy.',
          },
          {
            label: 'Couplant',
            detail:
              'Fills microscopic air gaps between transducer faces and rough concrete surfaces to prevent premature signal reflection and loss.',
          },
        ],
      },
      {
        heading: 'Signal Processing Pipeline',
        paragraphs: [
          'Raw transducer voltages digitized by acquisition hardware (such as Arduino/ESP32 prototypes) require bandpass filtering and amplification before TOF and amplitude features are extracted using numerical signal libraries.',
        ],
      },
    ],
  },
  ai: {
    title: 'AI/ML in Structural Health Monitoring (SHM)',
    description:
      'Applying convolutional neural networks such as VGG16 and MobileNetV2 to ultrasonic time-frequency scalograms to distinguish microcracks from normal material variance.',
    modules: [
      'Module 1: Creating Scalograms from Raw Waveforms',
      'Module 2: Introduction to CNN Architectures for Classification',
      'Module 3: Real-time Anomaly Detection Algorithms',
    ],
    sections: [
      {
        heading: 'Deep Learning for Microcrack Detection',
        paragraphs: [
          'Linear TOF thresholds capture large flaws reliably, while early microcracks demand full-waveform analysis. Non-linear ultrasonic features paired with wavelet scalogram classification improve sensitivity to subtle damage.',
        ],
      },
      {
        heading: 'The Scalogram/CNN Approach',
        bullets: [
          {
            label: 'Conversion to Scalogram',
            detail:
              'Wavelet transforms convert raw time-series ultrasonic waveforms into time-frequency energy maps showing how spectral energy shifts over arrival time.',
          },
          {
            label: 'CNN Classification',
            detail:
              'Convolutional architectures (VGG16 and MobileNetV2) classify scalograms into healthy, microcrack, and severe flaw categories.',
          },
          {
            label: 'Simulated Reference Accuracy',
            detail:
              'Reference literature benchmarks indicate high microcrack sensitivity compared with single-threshold TOF inspection alone.',
          },
        ],
      },
      {
        heading: 'Role of MobileNetV2',
        paragraphs: [
          'Compact architectures such as MobileNetV2 support lower-power edge deployment for continuous monitoring nodes without requiring high-wattage compute.',
        ],
      },
    ],
  },
  materials: {
    title: 'Concrete Material Science & Degradation',
    description:
      'Concrete mix grades (M20, M30, M40), water-cement ratios, and common degradation modes including carbonation, alkali-aggregate reaction, honeycombing, and rebar corrosion.',
    modules: [
      'Module 1: Understanding Concrete Mix Design',
      'Module 2: Corrosion Mechanisms and Prevention',
      'Module 3: Non-Linear Wave Behavior in Damaged Concrete',
    ],
    sections: [
      {
        heading: 'Factors Affecting Ultrasonic Velocity',
        paragraphs: [
          'Pulse Velocity relates directly to dynamic modulus of elasticity and density. Reduced PV reflects lower strength mix grades (such as M20 compared with M40) or density loss from voids and cracking.',
        ],
      },
      {
        heading: 'Common Degradation Types',
        bullets: [
          {
            label: 'Rebar Corrosion',
            detail:
              'Oxidation expansion induces internal tensile stress, microcracking, and eventual concrete spalling.',
          },
          {
            label: 'Alkali-Aggregate Reaction (AAR)',
            detail:
              'Slow expansive chemical reaction producing pattern cracking that reduces long-term structural integrity and PV.',
          },
          {
            label: 'Honeycombing',
            detail:
              'Large entrapped voids from improper compaction cause severe scattering and signal attenuation.',
          },
        ],
      },
      {
        heading: 'Importance of Water-Cement Ratio',
        paragraphs: [
          'Excess mixing water increases capillary porosity, lowering strength and velocity while accelerating ingress of moisture, chlorides, and carbonation fronts.',
        ],
      },
    ],
  },
}

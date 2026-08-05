# Ultrasonic SHM Dashboard

A prototype web dashboard for **Ultrasonic Structural Health Monitoring (SHM)** — a simulated
front-end for inspecting infrastructure (bridges, pipes, concrete structures, etc.) using
ultrasonic non-destructive testing (NDT) data.

The app runs entirely on local mock/simulated data — there is no backend or live sensor
integration, making it easy to explore the UI and interaction flows on their own.

## Features

- **Dashboard** — overview hero and feature highlights
- **Live NDT Data** — form-driven simulation of sensor readings (time-of-flight, pulse
  velocity, attenuation, impedance, chlorine, pH, depth, temperature) with instant status
  interpretation
- **Wave Analyzer** — canvas-based ultrasonic waveform visualization
- **Coverage Map** — canvas-based sensor coverage visualization across scenarios (healthy,
  microcrack, corrosion, large void, low strength, critical)
- **Risk & Planner** — risk assessment and maintenance/optimization planning
- **AI Diagnostics** — diagnosis output plus a scalogram (wavelet-style signal analysis) view
  for simulated crack detection
- **Optimization** — optimization form and output
- **Research Library** — tabbed reference/documentation panel
- **Expert Chat** — chatbot-style Q&A UI

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for dev server and bundling
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [React Hook Form](https://react-hook-form.com/) for forms
- [Lucide](https://lucide.dev/) for icons

## Getting Started

Requires [Node.js](https://nodejs.org/) and npm.

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview

# Lint the codebase
npm run lint
```

## Project Structure

```
src/
├── components/   # Feature-organized UI (Dashboard, WaveAnalyzer, CoverageMap, Diagnosis, ...)
├── context/      # React contexts (Notification, Simulation, View)
├── data/         # Static/mock data used to drive simulations
├── hooks/        # Feature hooks (useMetrics, useDiagnosis, useSimulation, ...)
├── layouts/      # App layout and footer
├── types/        # Shared TypeScript types
├── utils/        # Canvas rendering, metrics, and risk-assessment helpers
├── App.tsx
└── main.tsx
```

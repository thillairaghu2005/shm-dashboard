import { useEffect } from 'react'
import { NotificationProvider } from './context/NotificationContext'
import { ViewProvider } from './context/ViewContext'
import { SimulationProvider } from './context/SimulationContext'
import { useSimulation } from './hooks/useSimulation'
import { useView } from './hooks/useView'
import { AppLayout } from './layouts/AppLayout'

function AppInitializer() {
  const { loadScenario } = useSimulation()
  const { setView } = useView()

  useEffect(() => {
    // Mirrors the original's DOMContentLoaded init sequence: load the default coverage
    // scenario (which seeds the Live NDT Data + Risk form fields), then land on Dashboard.
    loadScenario('healthy')
    setView('dashboard', 'Dashboard')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return null
}

function App() {
  return (
    <NotificationProvider>
      <ViewProvider>
        <SimulationProvider>
          <AppInitializer />
          <AppLayout />
        </SimulationProvider>
      </ViewProvider>
    </NotificationProvider>
  )
}

export default App

import { NotificationProvider } from './context/NotificationContext'
import { ViewProvider } from './context/ViewContext'
import { SimulationProvider } from './context/SimulationContext'
import { ErrorBoundary } from './components/Shared/ErrorBoundary'
import { AppLayout } from './layouts/AppLayout'

function App() {
  return (
    <ErrorBoundary>
      <NotificationProvider>
        <ViewProvider>
          <SimulationProvider>
            <AppLayout />
          </SimulationProvider>
        </ViewProvider>
      </NotificationProvider>
    </ErrorBoundary>
  )
}

export default App

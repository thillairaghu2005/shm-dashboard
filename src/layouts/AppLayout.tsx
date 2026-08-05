import { useView } from '../hooks/useView'
import { NotificationBox } from '../components/Notification/NotificationBox'
import { Header } from '../components/Header/Header'
import { Sidebar } from '../components/Sidebar/Sidebar'
import { Dashboard } from '../components/Dashboard/Dashboard'
import { MetricsView } from '../components/Metrics/MetricsView'
import { WaveAnalyzerView } from '../components/WaveAnalyzer/WaveAnalyzerView'
import { CoverageMapView } from '../components/CoverageMap/CoverageMapView'
import { RiskPlannerView } from '../components/RiskPlanner/RiskPlannerView'
import { DiagnosisView } from '../components/Diagnosis/DiagnosisView'
import { OptimizationView } from '../components/Optimization/OptimizationView'
import { LibraryView } from '../components/ResearchLibrary/LibraryView'
import { ChatbotView } from '../components/Chatbot/ChatbotView'
import { Footer } from './Footer'

export function AppLayout() {
  const { contentWrapperRef } = useView()

  return (
    <>
      <NotificationBox />
      <Header />

      <div id="app-container" className="max-w-screen-xl mx-auto">
        <Sidebar />

        <div id="content-wrapper" className="lg:max-w-[calc(100%-280px)]" ref={contentWrapperRef}>
          <Dashboard />
          <MetricsView />
          <WaveAnalyzerView />
          <CoverageMapView />
          <RiskPlannerView />
          <DiagnosisView />
          <OptimizationView />
          <LibraryView />
          <ChatbotView />
        </div>
      </div>

      <Footer />
    </>
  )
}

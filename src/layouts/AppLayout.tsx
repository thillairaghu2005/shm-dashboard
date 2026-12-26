import { useState } from 'react'
import { useView } from '../hooks/useView'
import { NotificationBox } from '../components/Notification/NotificationBox'
import { Header } from '../components/Header/Header'
import { Sidebar } from '../components/Sidebar/Sidebar'
import { ContactModal } from '../components/Shared/ContactModal'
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
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <NotificationBox />
      <Header onOpenContact={() => setContactOpen(true)} />

      <div className="flex-1 w-full max-w-[1440px] mx-auto flex min-w-0">
        <Sidebar />

        <div
          id="content-wrapper"
          ref={contentWrapperRef}
          className="flex-1 min-w-0 flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-6 pb-10"
        >
          <main id="main-content" tabIndex={-1} className="w-full max-w-6xl focus:outline-none">
            <Dashboard />
            <MetricsView />
            <WaveAnalyzerView />
            <CoverageMapView />
            <RiskPlannerView />
            <DiagnosisView />
            <OptimizationView />
            <LibraryView />
            <ChatbotView />
          </main>

          <Footer />
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}

import { useView } from '../../hooks/useView'
import { useLibrary } from '../../hooks/useLibrary'
import { ViewHeader } from '../Shared/ViewHeader'
import { LibraryTabs } from './LibraryTabs'
import { DocumentationPane } from './DocumentationPane'

export function LibraryView() {
  const { activeView } = useView()
  const { category, selectCategory, showDocs, displayDocumentation, docsRef, content } = useLibrary()

  return (
    <div id="view-library" className={`app-view flex flex-col gap-8${activeView === 'library' ? ' active' : ''}`}>
      <ViewHeader
        title="NDT Research & Reference Library"
        description="Structured modules detailing ultrasonic pulse velocity principles, wavelet scalogram classification, and concrete degradation mechanisms."
        viewId="library"
      />

      <div className="flex flex-col gap-6 max-w-4xl">
        <LibraryTabs category={category} onSelect={selectCategory} />

        <div
          role="tabpanel"
          id={`panel-${category}`}
          aria-labelledby={`tab-${category}`}
          className="shm-panel p-6 flex flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <h2 id="library-title" className="text-xl font-semibold text-fg">
              {content.title}
            </h2>
            <p id="library-description" className="text-sm sm:text-[0.9375rem] text-fg-secondary leading-relaxed">
              {content.description}
            </p>
          </div>

          <ul id="library-list" className="list-disc pl-5 text-sm text-fg-secondary flex flex-col gap-1.5">
            {content.modules.map((module) => (
              <li key={module}>{module}</li>
            ))}
          </ul>

          <div>
            <button
              type="button"
              onClick={displayDocumentation}
              className="shm-btn-primary px-4 py-2 text-sm"
            >
              {showDocs ? 'Documentation open below' : 'View Detailed Documentation'}
            </button>
          </div>
        </div>

        <DocumentationPane content={content} visible={showDocs} paneRef={docsRef} />
      </div>
    </div>
  )
}

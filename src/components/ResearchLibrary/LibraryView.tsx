import { useView } from '../../hooks/useView'
import { useLibrary } from '../../hooks/useLibrary'
import { ViewHeader } from '../Shared/ViewHeader'
import { LibraryTabs } from './LibraryTabs'
import { DocumentationPane } from './DocumentationPane'

export function LibraryView() {
  const { activeView } = useView()
  const { category, selectCategory, showDocs, displayDocumentation, docsRef, content } = useLibrary()

  return (
    <div id="view-library" className={`app-view space-y-8${activeView === 'library' ? ' active' : ''}`}>
      <ViewHeader title="NDT Research & Case Studies Library" viewId="library" />
      <p className="text-gray-600 max-w-3xl text-left">
        Explore categorized modules covering the core technologies and research behind this project.
        This library contains the full theoretical foundation.
      </p>

      <div className="max-w-4xl mx-auto">
        <LibraryTabs category={category} onSelect={selectCategory} />

        <div className="neumorphic-card p-8 rounded-3xl space-y-4">
          <h3 id="library-title" className="text-2xl font-semibold text-gray-800">
            {content.title}
          </h3>
          <p id="library-description" className="text-gray-600 text-left">
            {content.description}
          </p>
          <ul id="library-list" className="list-disc pl-5 text-gray-700 space-y-1 text-xs text-left">
            {content.modules.map((module) => (
              <li key={module}>{module}</li>
            ))}
          </ul>
          <button onClick={displayDocumentation} className="neumorphic-cta px-6 py-2 text-sm font-semibold rounded-xl">
            View Detailed Documentation
          </button>
        </div>

        <DocumentationPane content={content} visible={showDocs} paneRef={docsRef} />
      </div>
    </div>
  )
}

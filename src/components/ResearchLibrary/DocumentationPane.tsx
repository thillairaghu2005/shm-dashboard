import type { Ref } from 'react'
import type { LibraryEntry } from '../../types'

interface DocumentationPaneProps {
  content: LibraryEntry
  visible: boolean
  paneRef: Ref<HTMLDivElement>
}

export function DocumentationPane({ content, visible, paneRef }: DocumentationPaneProps) {
  return (
    <div
      ref={paneRef}
      id="documentation-pane"
      className={`neumorphic-card p-8 space-y-6 mt-12 min-h-[500px] bg-gray-100 text-left${visible ? '' : ' hidden'}`}
    >
      <h3 id="doc-title" className="text-3xl font-bold doc-header text-gray-800 border-b-2 border-gray-400 pb-4">
        {content.title} - Full Technical Overview
      </h3>
      <div id="doc-content" className="space-y-6" dangerouslySetInnerHTML={{ __html: content.fullDocumentation }} />
    </div>
  )
}

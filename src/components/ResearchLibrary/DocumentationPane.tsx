import type { Ref } from 'react'
import type { LibraryEntry } from '../../types'

interface DocumentationPaneProps {
  content: LibraryEntry
  visible: boolean
  paneRef: Ref<HTMLDivElement>
}

export function DocumentationPane({ content, visible, paneRef }: DocumentationPaneProps) {
  if (!visible) return null

  return (
    <article
      ref={paneRef}
      id="documentation-pane"
      className="shm-panel p-6 sm:p-8 flex flex-col gap-6"
    >
      <h3 id="doc-title" className="text-xl sm:text-2xl font-semibold tracking-tight text-fg">
        {content.title} — Technical Overview
      </h3>

      <div id="doc-content" className="flex flex-col gap-6 max-w-3xl">
        {content.sections.map((section) => (
          <section key={section.heading} className="flex flex-col gap-2.5">
            <h4 className="text-base font-semibold text-fg">{section.heading}</h4>

            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="text-sm sm:text-[0.9375rem] text-fg-secondary leading-relaxed">
                {paragraph}
              </p>
            ))}

            {section.bullets && (
              <ul className="list-disc pl-5 flex flex-col gap-2 text-sm sm:text-[0.9375rem] text-fg-secondary leading-relaxed">
                {section.bullets.map((bullet) => (
                  <li key={bullet.label}>
                    <strong className="font-semibold text-fg">{bullet.label}:</strong> {bullet.detail}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  )
}

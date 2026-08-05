import { useEffect, useRef, useState } from 'react'
import { useNotification } from './useNotification'
import { libraryContent } from '../data/library'
import type { LibraryCategory } from '../types'

export function useLibrary() {
  const { showNotification } = useNotification()
  const [category, setCategory] = useState<LibraryCategory>('ultrasonic')
  const [showDocs, setShowDocs] = useState(false)
  const docsRef = useRef<HTMLDivElement>(null)

  const selectCategory = (cat: LibraryCategory) => {
    setCategory(cat)
    setShowDocs(false)
  }

  const displayDocumentation = () => {
    setShowDocs(true)
    showNotification(`Displaying full documentation for ${libraryContent[category].title}.`)
  }

  useEffect(() => {
    if (showDocs && docsRef.current) {
      docsRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [showDocs])

  return { category, selectCategory, showDocs, displayDocumentation, docsRef, content: libraryContent[category] }
}

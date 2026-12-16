import { Columns, GapSize } from '@/components/columns'
import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useContext, useEffect, useMemo, Children, forwardRef } from 'react'
import { PromptContext } from '@/components/prompt/context'
import { PromptFilesProps, PromptFilesRef } from '@/components/prompt/files/PromptFilesProps'

/**
 * PromptFiles Component
 * Container displaying the files attached to a prompt, in a horizontal scrollable row.
 * @param children {ReactNode} `PromptFile` elements, their count is shared with the prompt (Web: nothing is rendered when empty)
 * @param accessibilityLabel {string} No effect: not forwarded to the rendered container
 * @param testId {string} No effect: not forwarded to the rendered container
 * @param id {string} No effect: not forwarded to the rendered container
 * @param className {string} No effect: not forwarded to the rendered container
 */
const PromptFiles = forwardRef<PromptFilesRef, PromptFilesProps>(({ children }, ref) => {
  const { styled } = useTrilogyContext()
  const { setFiles } = useContext(PromptContext)
  const classesFiles = hashClass(styled, clsx('prompt-files'))
  const childrenLength = useMemo(() => Children.count(children), [children])

  useEffect(() => {
    setFiles(childrenLength)
  }, [childrenLength])

  if (!childrenLength) return null
  return (
    <Columns className={classesFiles} scrollable ref={ref} gap={GapSize.FOUR} marginless>
      {children}
    </Columns>
  )
})

PromptFiles.displayName = ComponentName.PromptFiles
export default PromptFiles

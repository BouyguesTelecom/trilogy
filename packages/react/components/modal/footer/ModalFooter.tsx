import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ModalFooterProps, ModalFooterRef } from '@/components/modal/footer/ModalFooterProps'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * ModalFooter Component
 * Footer of a Modal, usually holding the actions. Native: a string child is rendered as a centered title.
 * @param children {ReactNode} Footer content
 * @param id {string} Custom id attribute
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const ModalFooter = forwardRef<ModalFooterRef, ModalFooterProps>(({ children, className, id, testId }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  return (
    <div ref={ref} data-modal-footer='' id={id} className={hashClass(styled, clsx('modal-footer', className))} data-testid={testId}>
      {children}
    </div>
  )
})

ModalFooter.displayName = ComponentName.ModalFooter
export default ModalFooter

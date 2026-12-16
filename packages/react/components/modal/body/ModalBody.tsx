import { forwardRef } from 'react'
import { ModalBodyProps, ModalBodyRef } from '@/components/modal/body/ModalBodyProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * ModalBody Component
 * Main content area of a Modal. Native: scrollable.
 * @param children {ReactNode} Body content
 * @param id {string} Custom id attribute
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const ModalBody = forwardRef<ModalBodyRef, ModalBodyProps>(({ children, className, id, testId }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  return (
    <div ref={ref} id={id} className={hashClass(styled, clsx('modal-body', className))} data-testid={testId}>
      {children}
    </div>
  )
})

ModalBody.displayName = ComponentName.ModalBody
export default ModalBody

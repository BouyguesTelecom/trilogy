import { ButtonType } from '@/components/button'
import { Title, TitleLevels, TitleMarkup } from '@/components/title'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ClickEvent, OnClickEvent } from '@/events/OnClickEvent'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import translation from '@trilogy-ds/locales/lib/modal'
import clsx from 'clsx'
import { KeyboardEvent, useCallback, useEffect, useId, useRef, useState, MouseEvent as ReactMouseEvent, ReactElement, cloneElement, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { ModalProps, ModalRef } from '@/components/modal/ModalProps'

/**
 * Modal Component
 * Dialog displayed over the page (centered or side panel on Web, bottom sheet on Native), opened through `active`.
 * @param title {string} Modal title
 * @param children {ReactNode} Modal content
 * @param active {boolean} Opens or closes the modal. Default: false.
 * @param trigger {ReactNode} Element rendered before the modal. It does not open the modal by itself, control `active` from its handler. Web: receives a ref (focus is given back to it on close) and `aria-haspopup="dialog"`.
 * @param unClosable {boolean} Prevents the user from closing the modal (hides the close button, disables the backdrop, Escape key, back button and swipe down)
 * @param hideCloseButton {boolean} Hides the close button. Default: false.
 * @param onClose {(e?: OnClickEvent) => void} Called when the user closes the modal (close button, backdrop, Escape key on Web with `e` undefined, back button and swipe down on Native with an empty object as `e`)
 * @param onOpen {(e?: OnClickEvent) => void} Declared by `ModalProps` but not read by Modal: never called.
 * @param testId {string} Test id (`data-testid` on the dialog on Web, `testID` on the modal on Native)
 * @param id {string} Custom id attribute (dialog on Web, modal body on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param size {ModalSize} Modal size (SMALL|MEDIUM|LARGE values `small|medium|large`)
 * @param panel {boolean} Displays the modal as a side panel
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param onModalHide {() => void} Called once the modal is fully hidden, after the closing animation
 * @param accessibilityLabel {string} Accessibility label of the modal body view
 */
const Modal = forwardRef<ModalRef, ModalProps>(
  (
    {
      children,
      className,
      id,
      accessibilityLabel = 'Close',
      active,
      onClose,
      unClosable,
      panel,
      size,
      hideCloseButton = false,
      trigger,
      title,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const modalContentRef = useRef<HTMLDivElement>(null)
    const [display, setDisplay] = useState<boolean>(active || false)
    const { styled } = useTrilogyContext()
    const refBtnModal = useRef<any>(null)
    const refModal = useRef<HTMLDivElement>(null)
    const modalGeneratedId = useId()
    const focusableElementsRef = useRef<NodeListOf<HTMLElement> | null>(null)
    const currentFocusIndexRef = useRef<number>(0)

    const handleClose = useCallback(
      (onCloseFunc: ClickEvent | undefined, e: OnClickEvent) => {
        if (!unClosable) {
          setDisplay(false)
          refBtnModal.current && refBtnModal.current.focus()
          if (onCloseFunc) onCloseFunc(e)
        }
      },
      [refBtnModal.current],
    )

    const classes = hashClass(
      styled,
      clsx('modal', display && is('active'), size && is(size), panel && is('panel'), className),
    )

    const onKeyDown = useCallback(
      (e: KeyboardEvent<HTMLDivElement>) => {
        if (display && e.key === 'Tab') {
          e.preventDefault()
          if (focusableElementsRef.current) {
            const currentIndex = currentFocusIndexRef.current
            const offset = e.shiftKey ? -1 : 1

            const nextIndex =
              (currentIndex + offset + focusableElementsRef.current.length) % focusableElementsRef.current.length

            currentFocusIndexRef.current = nextIndex
            focusableElementsRef.current[nextIndex].focus()
          }
        }

        if (!unClosable && display && e.key === 'Escape') {
          e.preventDefault()
          setDisplay(false)
          refBtnModal.current && refBtnModal.current.focus()
          currentFocusIndexRef.current = 0
          onClose && onClose()
        }
      },
      [display, focusableElementsRef, currentFocusIndexRef, refBtnModal, onClose],
    )

    useEffect(() => {
      setDisplay((prev) => {
        if (prev) {
          refBtnModal.current && refBtnModal.current.focus()
          currentFocusIndexRef.current = 0
        }
        return active || false
      })
    }, [active, currentFocusIndexRef, refBtnModal])

    useEffect(() => {
      !hideCloseButton && display && focusableElementsRef.current && focusableElementsRef.current[0].focus()
    }, [hideCloseButton, display, focusableElementsRef])

    useEffect(() => {
      if (modalContentRef.current) {
        focusableElementsRef.current = modalContentRef.current.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), a, select:not(:disabled), textarea:not(:disabled), details:not([aria-disabled="true"]) > summary',
        )
      }
    }, [modalContentRef, focusableElementsRef])

    return (
      <div onKeyDown={onKeyDown} ref={refModal}>
        {trigger && cloneElement(trigger as ReactElement, { ref: refBtnModal, 'aria-haspopup': 'dialog' })}
        <div
          data-testid={testId}
          ref={ref}
          id={id}
          className={classes}
          role='dialog'
          aria-labelledby={modalGeneratedId}
          aria-modal={true}
          onClick={(e) => {
            if (!modalContentRef?.current?.contains(e.target as Node)) {
              handleClose(onClose, e)
            }
          }}
          {...others}
        >
          <div ref={modalContentRef} className={hashClass(styled, clsx('modal-content'))}>
            <div className={hashClass(styled, clsx('modal-header'))}>
              {!hideCloseButton && !unClosable && (
                <button
                  onClick={(e: ReactMouseEvent) => {
                    handleClose(onClose, e)
                  }}
                  className={hashClass(styled, clsx('modal-close', is('large')))}
                  type={ButtonType.BUTTON}
                >
                  <span className={hashClass(styled, clsx('sr-only'))}>
                    {translation.accessibilityLabelButtonClose}
                  </span>
                </button>
              )}
              <Title id={modalGeneratedId} level={TitleLevels.THREE} markup={TitleMarkup.H1}>
                {title}
              </Title>
            </div>
            {children && children}
          </div>
        </div>
      </div>
    )
  },
)

Modal.displayName = ComponentName.Modal

export default Modal

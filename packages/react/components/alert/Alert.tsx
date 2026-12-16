import { Icon, IconName, IconSize } from '@/components/icon'
import { Text, TextLevels } from '@/components/text'
import { Title, TitleLevels } from '@/components/title'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getStatusClassName, getStatusIconName } from '@/objects/facets/Status'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef, useCallback, useMemo, CSSProperties, useEffect, useRef, useState } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { AlertProps, AlertRef, ToasterAlertFloat, ToasterAlertPosition, ToasterStatusProps } from '@/components/alert/AlertProps'
import ToasterContext from '@/components/alert/context'

/**
 * ToasterAlert Component
 * Toast UI displayed by `ToasterAlertProvider` (Native: the props are received through a single `props` object).
 * @param title {string | ReactNode} Toast title (nothing is rendered without a title on Web)
 * @param description {string | ReactNode} Toast description
 * @param iconName {IconName | IconNameValues} Icon displayed in the toast
 * @param status {StatusState | StatusStateValues} Status variant (INFO|SUCCESS|WARNING|ERROR). Without it, Web uses the info style and Native uses the main color
 * @param closable {ClickEvent} Called with the click event when the close icon is clicked or pressed, which also closes the toast on Native
 * @param onClick {(e?: OnClickEvent) => void} Called when the toast is clicked or pressed (Web: also stops event propagation)
 * @param accessibilityLabel {string} No effect: not read by the component
 * @param deletable {ClickEvent | boolean} No effect: not read by the component
 * @param duration {number} No effect: not read by the component, the duration is handled by the provider
 * @param onShow {() => void} No effect: not read by the component, it is called by the provider
 * @param onHide {() => void} No effect: not read by the component, it is called by the provider
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Custom toast content replacing the default layout
 * @param toasterChildren {ReactNode} Extra content displayed below the description
 * @param markup {AlertMarkup | AlertMarkupValues} Title tag (p|h2|h3|h4|h5|h6)
 * @param position {ToasterAlertPosition} Vertical position of the toast (top|bottom). Default: top
 * @param float {ToasterAlertFloat} Horizontal position of the toast (right|left). Default: left
 * @param offset {number} Offset from the screen edge. Default: 0
 * @param display {boolean} Shows the toast, hides it when `false`
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ToasterAlert = ({
  title,
  position,
  float,
  description,
  iconName,
  status,
  closable,
  onClick,
  className,
  id,
  testId,
  offset,
  display,
  children,
  toasterChildren,
  markup,
  ...others
}: ToasterStatusProps) => {
  const { styled } = useTrilogyContext()

  const positionStyles: CSSProperties = {
    position: 'fixed',
    ...(position === ToasterAlertPosition.BOTTOM ? { bottom: offset || 0 } : { top: offset || 0 }),
    ...(float === ToasterAlertFloat.RIGHT ? { right: offset || 0 } : { left: offset || 0 }),
  }

  const classes = hashClass(
    styled,
    clsx('toaster', status && is(getStatusClassName(status)), !status && is('info'), className),
  )

  return title && display !== false ? (
    <div
      id={id}
      style={positionStyles}
      onClick={(e) => {

        onClick?.(e)
        e.stopPropagation()
      }}
      className={classes}
      data-testid={testId}
      {...others}
    >
      {children ? (
        children
      ) : (
        <>
          {iconName && <Icon name={iconName} size={IconSize.SMALL} />}
          <div className={hashClass(styled, clsx('body'))}>
            {title && (
              <Title markup={markup} level={TitleLevels.SIX}>
                {title}
              </Title>
            )}
            {description && <Text>{description}</Text>}
            {toasterChildren && toasterChildren}
          </div>
          {closable && (
            <Icon onClick={closable} className={'toaster-close'} name={IconName.TIMES} size={IconSize.SMALL} />
          )}
        </>
      )}
    </div>
  ) : null
}

/**
 * Alert Component
 * Inline message that informs the user about a status.
 * @param title {string | ReactNode} Alert title (Web: a string is rendered as a Title with the `markup` tag; Native: always rendered as text)
 * @param description {string | ReactNode} Alert description (a string is rendered as text)
 * @param iconName {IconName | IconNameValues} Custom icon. Default: icon matching `status`, or the info icon
 * @param status {StatusState | StatusStateValues} Status variant (INFO|SUCCESS|WARNING|ERROR). Without it, Web applies no status class and Native uses the main color
 * @param banner {boolean} Banner style (Web: `is-banner` class; Native: no border, no radius, centered text)
 * @param display {boolean} Shows the alert, renders an empty element when `false`. Default: true
 * @param onClick {(e?: OnClickEvent) => void} Called when the alert is clicked or pressed (Web: also stops event propagation)
 * @param accessibilityLabel {string} No effect: not read by the component
 * @param toaster {boolean} No effect: not read by the component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {AlertMarkup | AlertMarkupValues} Title tag (p|h2|h3|h4|h5|h6) applied to a string title
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const Alert = forwardRef<AlertRef, AlertProps>(
  (
    { banner, status, className, id, iconName, title, description, onClick, display = true, markup, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx('alert', has('body'), status && is(getStatusClassName(status)), banner && is('banner'), className),
    )

    const iconAlert = useMemo(() => {
      if (iconName != null) return iconName
      else if (status) return getStatusIconName(status) ?? IconName.INFOS_CIRCLE
      else return IconName.INFOS_CIRCLE
    }, [iconName, status])

    if (display) {
      return (
        <div
          ref={ref}
          id={id}
          onClick={(e) => {

            onClick?.(e)
            e.stopPropagation()
          }}
          className={classes}
          data-testid={testId}
          {...others}
        >
          <Icon name={iconAlert} className='alert-icon' />
          <div className={hashClass(styled, clsx('body'))}>
            {title && typeof title.valueOf() === 'string' ? (
              <Title markup={markup} level={TitleLevels.SIX}>
                {title}
              </Title>
            ) : (
              title
            )}
            {description && typeof description.valueOf() === 'string' ? (
              <Text level={TextLevels.TWO}>{description}</Text>
            ) : (
              description
            )}
          </div>
        </div>
      )
    }
    return <div />
  },
)

/**
 * ToasterAlertProvider Component
 * Provides the toaster context (`show` and `hide`) and displays the toast triggered through it.
 * @param children {ReactNode} Application content wrapped by the provider
 * @param title {string | ReactNode} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param description {string | ReactNode} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param toasterChildren {ReactNode} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param iconName {IconName | IconNameValues} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param status {StatusState | StatusStateValues} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param deletable {ClickEvent | boolean} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param closable {ClickEvent} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param position {ToasterAlertPosition} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param float {ToasterAlertFloat} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param duration {number} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param offset {number} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param display {boolean} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param markup {AlertMarkup | AlertMarkupValues} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param onClick {ClickEvent} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param onShow {() => void} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param onHide {() => void} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param accessibilityLabel {string} No effect: the provider only reads `children`
 * @param testId {string} No effect: the provider only reads `children`
 * @param id {string} No effect: the provider only reads `children`
 * @param className {string} No effect: the provider only reads `children`
 */
export const ToasterAlertProvider = ({ children }: ToasterStatusProps): JSX.Element => {
  const [toasterState, setToasterState] = useState<ToasterStatusProps | null>(null)
  const [duration, setDuration] = useState(5000)
  const timeRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const showToast = useCallback(
    (params: ToasterStatusProps) => {
      setToasterState(params)
      params.onShow?.()
      params.duration && params.duration > 0 && setDuration(params.duration)
      timeRef.current && clearTimeout(timeRef.current)
    },
    [timeRef],
  )

  useEffect(() => {
    timeRef.current = setTimeout(() => {
      toasterState?.onHide?.()
      setToasterState(null)
    }, duration)
    return () => {
      timeRef.current && clearTimeout(timeRef.current)
    }
  }, [toasterState, toasterState?.title])

  return (
    <ToasterContext.Provider value={{ show: showToast, hide: () => null }}>
      {children}
      {toasterState && (
        <ToasterAlert
          title={toasterState.title}
          id={toasterState.id}
          testId={toasterState.testId}
          description={toasterState.description}
          position={toasterState.position}
          iconName={toasterState.iconName}
          status={toasterState.status}
          onClick={toasterState.onClick}
          closable={toasterState.closable}
          float={toasterState.float}
          offset={toasterState.offset}
          className={toasterState.className}
          toasterChildren={toasterState.toasterChildren}
          display={toasterState.display}
          markup={toasterState.markup}
        />
      )}
    </ToasterContext.Provider>
  )
}

Alert.displayName = ComponentName.Alert
export default Alert

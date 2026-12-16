import { useEffect, useState, CSSProperties, forwardRef } from 'react'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { FabProps, FabRef } from '@/components/fab/FabProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { Icon, IconName } from '@/components/icon'
import { is } from '@/services/classify'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * Fab Component
 * Floating Action Button made of an icon and an optional label.
 * @param children {string | ReactNode} Label of the fab; Native: only rendered when `extended` is `true`
 * @param iconName {IconName | IconNameValues} Icon displayed inside the button
 * @param extended {boolean} Extended mode: shows the label next to the icon
 * @param disabled {boolean} Disables the button
 * @param top {DimensionValue | number} Top offset; a falsy value (including 0) is ignored. Setting any offset positions the button absolutely (fixed on Web when `fixed` is `true`)
 * @param bottom {DimensionValue | number} Bottom offset; same rules as `top`
 * @param left {DimensionValue | number} Left offset; same rules as `top`
 * @param right {DimensionValue | number} Right offset; same rules as `top`
 * @param accessibilityLabel {string} Accessibility label (`aria-label` on Web)
 * @param onClick {(e?: OnClickEvent) => void} Called when the button is pressed; `e` is the click event on Web (propagation is stopped afterwards) and the press event on Native
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param fixed {boolean} Uses `position: fixed` instead of `absolute` when an offset is set. Default: `true`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const Fab = forwardRef<FabRef, FabProps>(({
  children,
  extended,
  iconName,
  accessibilityLabel,
  onClick,
  className,
  id,
  fixed = true,
  top,
  bottom,
  left,
  right,
  disabled,
  testId,
  ...others
}, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  const [isExtended, setIsExtended] = useState<boolean>(extended || false)

  useEffect(() => {
    setIsExtended(extended || false)
  }, [isExtended])

  const positionStyle: CSSProperties | any =
    top || bottom || left || right
      ? {
          position: fixed ? 'fixed' : 'absolute',
          top: top ?? 'auto',
          bottom: bottom ?? 'auto',
          left: left ?? 'auto',
          right: right ?? 'auto',
        }
      : {
          position: 'relative',
        }

  const _className = hashClass(styled, clsx('fab', extended && is('extended'), className))

  return (
    <button
      data-testid={testId}
      ref={ref}
      id={id}
      disabled={disabled}
      aria-label={accessibilityLabel}
      onClick={(e) => {
        onClick?.(e)
        e.stopPropagation()
      }}
      style={{ ...positionStyle }}
      {...others}
      className={_className}
    >
      <Icon name={iconName as IconName} />
      {children}
    </button>
  )
})

Fab.displayName = ComponentName.Fab
export default Fab

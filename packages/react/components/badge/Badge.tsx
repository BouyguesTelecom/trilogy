import { Icon, IconColor, IconName } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { TrilogyColor } from '@/objects/facets/Color'
import { StatusState, getStatusClassName } from '@/objects/facets/Status'
import { getVariantClassName } from '@/objects/facets/Variant'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { BadgeProps, BadgeRef } from '@/components/badge/BadgeProps'

/**
 * Badge Component
 * Small counter, label, or status marker, optionally attached to another element.
 * @param children {ReactNode} Content the badge is attached to (e.g. Icon). Native: rendered only with `status`, or without `label` and `onClick`
 * @param label {string | number} Text shown in the badge. Not shown when `status` is set
 * @param inverted {boolean} Inverted style (Web: `is-inverted` class; Native: background color and text color swapped)
 * @param status {StatusState | StatusStateValues} Shows a status icon instead of the label badge (INFO|SUCCESS|WARNING|ERROR)
 * @param variant {BadgeVariant | BadgeVariantValues} Color variant (SUCCESS|INFO|WARNING|ERROR|MAIN|ACCENT). Default (Native): MAIN
 * @param position {BadgePositionEnum | BadgePositionValues} Position relative to the parent element (top-left|top-right|bottom-left|bottom-right). Native: only used with `status`, default top-left
 * @param onClick {(e?: OnClickEvent) => void} Called when the badge is clicked or pressed. Not called when `status` is set. Web: also stops event propagation
 * @param testId {string} Test id (Web: `data-testid` on the badge, or on its container when `children` is set; Native: `testID`, only applied when `onClick` is set)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label
 */
const Badge = forwardRef<BadgeRef, BadgeProps>(
  (
    { className, children, id, label, inverted, onClick, variant, position, status, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'badge',
        inverted && is('inverted'),
        variant && has(`background-${getVariantClassName(variant) || getStatusClassName(variant)}`),
        position && is(position),
        className,
      ),
    )

    let iconName: IconName | null = null
    let iconColor: IconColor | null = null

    switch (status) {
      case StatusState.SUCCESS:
        iconName = IconName.CHECK_CIRCLE
        iconColor = IconColor.SUCCESS
        break
      case StatusState.WARNING:
        iconName = IconName.EXCLAMATION_CIRCLE
        iconColor = IconColor.WARNING
        break
      case StatusState.ERROR:
        iconName = IconName.TIMES_CIRCLE
        iconColor = IconColor.ERROR
        break
      case StatusState.INFO:
        iconName = IconName.INFOS_CIRCLE
        iconColor = IconColor.INFO
        break
      default:
        break
    }

    const simpleBadge =
      status && iconName && iconColor ? (
        <Icon
          testId={!children ? testId : undefined}
          ref={ref}
          name={iconName}
          className={clsx(position && is(position), 'badge-icon')}
          circled
          backgroundColor={TrilogyColor.BACKGROUND}
          color={iconColor}
          id={id}
          {...others}
        />
      ) : (
        <span
          data-testid={!children ? testId : undefined}
          ref={ref}
          id={id}
          className={classes}
          onClick={(e) => {
            onClick?.(e)
            e.stopPropagation()
          }}
          {...others}
        >
          {label}
        </span>
      )

    if (children) {
      return (
        <span className='badge-container' data-testid={testId}>
          {children}
          {simpleBadge}
        </span>
      )
    }

    return simpleBadge
  },
)

Badge.displayName = ComponentName.Badge
export default Badge

import { Icon, IconSize } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getVariantClassName } from '@/objects/facets/Variant'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { StickerProps, StickerRef } from '@/components/sticker/StickerProps'

/**
 * Sticker Component
 * Small rounded label used to highlight a piece of information, with an optional icon.
 * @param label {string} Text displayed in the sticker
 * @param iconName {IconName | IconNameValues} Icon displayed before the label
 * @param variant {VariantState | VariantStateValues} Color variant (MAIN|ACCENT|INFO). Native default: MAIN
 * @param small {boolean} Displays a smaller sticker
 * @param outlined {boolean} Displays the sticker with an outline instead of a filled background
 * @param accessibilityLabel {string} Accessibility label of the sticker (`aria-label` on Web)
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Sticker = forwardRef<StickerRef, StickerProps>(
  (
    { className, id, variant, small, label, outlined, iconName, accessibilityLabel, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'sticker',
        variant && is(getVariantClassName(variant)),
        small && is('small'),
        className,
        outlined && is('outlined'),
        is('vcentered'),
      ),
    )

    return (
      <p ref={ref} id={id} className={classes} aria-label={accessibilityLabel} data-testid={testId} {...others}>
        {iconName && <Icon size={small ? IconSize.SMALLER : IconSize.SMALL} name={iconName} />}
        {label}
      </p>
    )
  },
)

Sticker.displayName = ComponentName.Sticker
export default Sticker

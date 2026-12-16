import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { getColorClassName, TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { IconProps, IconRef } from '@/components/icon/IconProps'
import { getJustifySelfClassName } from '@/objects/facets/Justifiable'

/**
 * Icon Component
 * Displays a Trilogy icon, optionally circled, stretched, colored, clickable or as a loading skeleton.
 * @param name {IconName | IconNameValues} Icon name
 * @param size {IconSize | IconSizeValues} Icon size (SMALLER|SMALL|MEDIUM|LARGE|HUGE). Native: SMALLER=16, SMALL=20, MEDIUM=30, LARGE=44, HUGE=66, default SMALL.
 * @param color {IconColor | IconColorValues | TrilogyColor | TrilogyColorValues | string} Icon color (IconColor: SUCCESS|ERROR|INFO|WARNING|MAIN|BACKGROUND|ACCENT|NEUTRAL|WHITE|GREY) or a Trilogy color. Native default: `BACKGROUND` when inverted by a parent, `MAIN` otherwise.
 * @param circled {boolean} Displays the icon on a circular background (`MAIN` unless `backgroundColor` is set)
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color. Native: only applied when `circled`.
 * @param stretched {boolean} Displays the icon in a stretched (skewed) shape. Native: ignored when `circled` is set, no stretched shape is rendered.
 * @param skeleton {boolean} Displays a loading placeholder instead of the icon
 * @param align {Alignable | AlignableValues | Align | AlignValues} Aligns the icon in its container (CENTER|START|END, plus deprecated ALIGNED_* values). Native: STRETCH falls back to START.
 * @param onClick {(e?: OnClickEvent) => void} Called on click (press on Native)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param stacked {boolean} Declared by `Stacked` but not read by Icon: no effect.
 * @param id {string} Custom id attribute. Native: only applied to the plain icon (not circled, stretched or skeleton).
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label, applied only to the plain icon (not circled, stretched or skeleton)
 */
const Icon = forwardRef<IconRef, IconProps>(
  (
    { className, id, size, name, circled, stretched, color, backgroundColor, onClick, skeleton, align, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const background =
      (backgroundColor && has(getBackgroundClassName(backgroundColor))) ||
      (circled && has(getBackgroundClassName(TrilogyColor.MAIN))) ||
      ''

    const classes = hashClass(
      styled,
      clsx(
        'icon',
        stretched && is('stretched'),
        size && is(size),
        circled && is('circled'),
        circled && !color && has('text-white'),
        color && is(`${getColorClassName(color as TrilogyColorValues | TrilogyColor)}`),
        skeleton && is('loading'),
        align && clsx(is('flex'), is(getJustifySelfClassName(align))),
        background,
        className,
      ),
    )

    return (
      <span id={id} onClick={onClick && onClick} className={classes} data-testid={testId} {...others} ref={ref}>
        <i className={hashClass(styled, clsx(name))} aria-hidden='true' />
      </span>
    )
  },
)

Icon.displayName = ComponentName.Icon
export default Icon

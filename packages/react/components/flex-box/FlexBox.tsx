import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { Align, getAlignClassName } from '@/objects/facets/Alignable'
import { Justify } from '@/objects/facets/Justifiable'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { AlignProps, Direction, FlexBoxProps, FlexBoxRef, FlexBoxSize, JustifyProps, WrapProps } from '@/components/flex-box/FlexBoxProps'
import { DirectionEnum, DirectionEnumValues } from '@/objects/facets/Direction'
import { GapSize } from '@/components/columns'

interface GetResponsiveClassesProp {
  value:
    | Direction
    | DirectionEnum
    | DirectionEnumValues
    | AlignProps
    | Align
    | JustifyProps
    | Justify
    | FlexBoxSize
    | GapSize
    | undefined
  getClassName: (val: string | number) => string
}

interface GetWrapClassesProp {
  value: WrapProps | boolean | undefined
  getClassName: (val: boolean) => string
}

const generateClassNames = ({ value, getClassName }: GetResponsiveClassesProp): string[] => {
  if (!value) return []

  if (typeof value === 'string' || typeof value === 'number') {
    return [getClassName(value)]
  }

  if (typeof value === 'object') {
    const breakpoints = ['mobile', 'tablet', 'desktop', 'widescreen', 'fullhd'] as const
    return breakpoints
      .filter((key) => key in value && (value as Record<typeof key, string | number>)[key] !== undefined)
      .map((key) => `${getClassName((value as Record<typeof key, string | number>)[key])}-${key}`)
  }

  return []
}

const generateWrapClassNames = ({ value, getClassName }: GetWrapClassesProp): string[] => {
  if (!value) return []

  if (typeof value === 'boolean') {
    return value ? [getClassName(true)] : []
  }

  if (typeof value === 'object') {
    const breakpoints = ['mobile', 'tablet', 'desktop', 'widescreen', 'fullhd'] as const
    return breakpoints
      .filter((key) => key in value && (value as Record<typeof key, boolean>)[key] === true)
      .map((key) => `${getClassName(true)}-${key}`)
  }

  return []
}

/**
 * Internal Jusitify class name generator fix (to remove & update real function for V5)
 * @param justifyContent
 * @returns
 */
const getJustifyClassName = (justifyContent?: string) => {
  if (!justifyContent) return 'flex-start'
  switch (true) {
    case ['CENTER', 'JUSTIFIED_CENTER'].includes(justifyContent):
      return 'justified-center'
    case ['START', 'JUSTIFIED_START'].includes(justifyContent):
      return 'justified-start'
    case ['END', 'JUSTIFIED_END'].includes(justifyContent):
      return 'justified-end'
    case ['SPACE_BETWEEN', 'SPACE_BETWEEN'].includes(justifyContent):
      return 'spaced-between'
    case justifyContent === 'SPACE_EVENLY':
      return 'spaced-evenly'
    case justifyContent === 'SPACE_AROUND':
      return 'spaced-around'
    default:
      return 'justified-start'
  }
}

/**
 * FlexBox Component
 * Flexible box layout container with responsive direction, alignment, justification and gap.
 * @beta
 * @param children {ReactNode} FlexBox child elements
 * @param gap {GapSize | FlexBoxSize} Gap between children (GapSize 0-10) or a responsive object. Web: no gap class when undefined. Native: only `mobile` is read, default 8px when undefined.
 * @param direction {Direction | DirectionEnum | DirectionEnumValues} Flex direction (ROW|COLUMN|ROW_REVERSE|COLUMN_REVERSE values `row|column|row-reverse|column-reverse`) or a responsive object. Web: no direction class when undefined. Native: only `mobile` is read, default `row`.
 * @param align {AlignProps | Align} Cross-axis alignment (Align: CENTER|START|END|STRETCH) or a responsive object. Web: supports all values. Native: only `mobile` is read; STRETCH falls back to START.
 * @param justify {JustifyProps | Justify} Main-axis justification (Justify: CENTER|START|END|SPACE_BETWEEN|SPACE_AROUND|SPACE_EVENLY) or a responsive object. Native: only `mobile` is read; SPACE_EVENLY falls back to START.
 * @param scrollable {boolean} Lets the children scroll horizontally (`is-scrollable` class on Web, horizontal `ScrollView` on Native).
 * @param fullheight {boolean} Makes the container take the full height of its parent.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param wrap {WrapProps | boolean} Wraps the children on several lines, or a responsive object (`mobile|tablet|desktop|widescreen|fullhd`)
 * @param mobile {boolean} Applies the mobile layout class (`is-mobile`)
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param fullBleed {boolean} Extends the container to the full screen width, ignoring the parent horizontal padding
 */
const FlexBox = forwardRef<FlexBoxRef, FlexBoxProps>(
  ({ className, id, gap, direction, align, justify, wrap, scrollable, fullheight, mobile, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()

    const gapClasses =
      gap === 0 ? [is('gapless')] : generateClassNames({ value: gap, getClassName: (val) => has(`gap-${val}`) })

    const classes = hashClass(
      styled,
      clsx([
        'flex-box',
        ...generateClassNames({ value: direction, getClassName: (val) => is(`direction-${val}`) }),
        ...generateClassNames({ value: align, getClassName: (val) => is(getAlignClassName(val as string)) }),
        ...generateClassNames({ value: justify, getClassName: (val) => is(getJustifyClassName(val as string)) }),
        ...gapClasses,
        ...generateWrapClassNames({ value: wrap, getClassName: (val) => is(`wrap`) }),
        scrollable && is('scrollable'),
        fullheight && is('fullheight'),
        mobile && is('mobile'),
        className,
      ]),
    )

    return <div ref={ref} id={id} className={classes} data-testid={testId} {...others} />
  },
)

FlexBox.displayName = ComponentName.FlexBox
export default FlexBox

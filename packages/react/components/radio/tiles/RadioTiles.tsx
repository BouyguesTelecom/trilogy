import { ComponentName } from '@/components/enumsComponentsName'
import { RadioTilesProps, RadioTilesRef } from '@/components/radio/tiles/RadioTilesProps'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { isRequiredChild } from '@/helpers/require'
import { getAlignClassName } from '@/objects/facets/Alignable'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'

/**
 * RadioTiles Component
 * Radio group displaying RadioTile children, optionally laid out as a grid.
 * @param children {ReactNode} RadioTile elements of the group
 * @param align {Alignable | AlignableValues | Align | AlignValues} Horizontal alignment of the tiles (START|CENTER|END). Native only handles the ALIGNED_START|ALIGNED_CENTER|ALIGNED_END values
 * @param verticalAlign {Alignable | AlignableValues | Align | AlignValues} Vertical alignment of the tiles (START|CENTER|END, plus STRETCH on Web). Native only handles the ALIGNED_START|ALIGNED_CENTER|ALIGNED_END values
 * @param numberCols {GridSize | GridItemSize} Number of grid columns, as a number (1-12) or per breakpoint. Native uses the number, or `mobile` then `tablet`, and shows no grid when the value is 1
 * @param id {string} Id set on the group element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param accessibilityLabelledBy {string} Id of the element labelling the group, set as `aria-labelledby`
 * @param className {string} Additional CSS classes applied on the group element
 * @param testId {string} Test id set as `data-testid` on the group element
 */
const RadioTiles = forwardRef<RadioTilesRef, RadioTilesProps>(
  (
    { id, className, children, align, verticalAlign, accessibilityLabelledBy, numberCols, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    let alignClass = null

    if (align) {
      alignClass =
        (getAlignClassName(align) === 'aligned-start' && is('justified-start')) ||
        (getAlignClassName(align) === 'aligned-center' && is('justified-center')) ||
        (getAlignClassName(align) === 'aligned-end' && is('justified-end')) ||
        null
    }

    let verticalAlignClass = null

    if (verticalAlign) {
      verticalAlignClass =
        (getAlignClassName(verticalAlign) === 'aligned-start' && is('aligned-start')) ||
        (getAlignClassName(verticalAlign) === 'aligned-center' && is('aligned-center')) ||
        (getAlignClassName(verticalAlign) === 'aligned-end' && is('aligned-end')) ||
        (getAlignClassName(verticalAlign) === 'aligned-stretch' && is('aligned-stretch')) ||
        null
    }

    const getGridColumnClasses = () => {
      if (!numberCols) return null
      if (typeof numberCols === 'number') return `is-grid-cols-${numberCols}`
      const responsiveClasses = []
      if (numberCols.mobile) responsiveClasses.push(`is-grid-cols-mobile-${numberCols.mobile}`)
      if (numberCols.tablet) responsiveClasses.push(`is-grid-cols-tablet-${numberCols.tablet}`)
      if (numberCols.touch) responsiveClasses.push(`is-grid-cols-touch-${numberCols.touch}`)
      if (numberCols.desktop) responsiveClasses.push(`is-grid-cols-desktop-${numberCols.desktop}`)
      if (numberCols.widescreen) responsiveClasses.push(`is-grid-cols-widescreen-${numberCols.widescreen}`)
      if (numberCols.fullhd) responsiveClasses.push(`is-grid-cols-fullhd-${numberCols.fullhd}`)
      return responsiveClasses.join(' ')
    }

    const gridColumnClasses = getGridColumnClasses()

    return (
      <div
        data-testid={testId}
        ref={ref}
        id={id}
        role={'radiogroup'}
        aria-labelledby={accessibilityLabelledBy}
        aria-required={isRequiredChild(children) ? 'true' : undefined}
        className={hashClass(
          styled,
          clsx(
            'radio-tiles',
            className,
            align && alignClass,
            verticalAlign && verticalAlignClass,
            gridColumnClasses && 'is-grid',
            gridColumnClasses && gridColumnClasses,
          ),
        )}
        {...others}
      >
        {children}
      </div>
    )
  },
)

RadioTiles.displayName = ComponentName.RadioTiles
export default RadioTiles

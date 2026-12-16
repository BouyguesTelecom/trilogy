import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { isRequiredChild } from '@/helpers/require'
import { getAlignClassName } from '@/objects/facets/Alignable'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { CheckboxTilesProps, CheckboxTilesRef } from '@/components/checkbox/tiles/CheckboxTilesProps'

/**
 * CheckboxTiles Component
 * Group of CheckboxTile elements laid out in a row or a grid.
 * @param children {ReactNode} CheckboxTile elements of the group.
 * @param numberCols {GridSize | GridItemSize} Number of columns of the grid (1-12), or per breakpoint. Web: any breakpoint (mobile|tablet|touch|desktop|widescreen|fullhd). Native: a number or the `mobile`/`tablet` value; 1 or unset keeps a wrapping row.
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the tiles (START|CENTER|END). Native: used only without a grid (`numberCols` unset or 1).
 * @param verticalAlign {Align | AlignValues | Alignable | AlignableValues} Vertical alignment of the tiles (START|CENTER|END, plus STRETCH on Web). Native: used only without a grid (`numberCols` unset or 1).
 * @param accessibilityLabelledBy {string} Id of the element that labels the group. Web: `aria-labelledby`. Native: forwarded to the view (Android only).
 * @param id {string} Custom id attribute.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native only when the grid layout is rendered.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 */
const CheckboxTiles = forwardRef<CheckboxTilesRef, CheckboxTilesProps>(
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
        role={'group'}
        aria-labelledby={accessibilityLabelledBy}
        aria-required={isRequiredChild(children) ? 'true' : undefined}
        className={hashClass(
          styled,
          clsx(
            'checkbox-tiles',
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

CheckboxTiles.displayName = ComponentName.CheckboxTiles
export default CheckboxTiles

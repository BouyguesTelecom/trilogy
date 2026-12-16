import { ColumnProps, ColumnRef } from '@/components/columns/column/ColumnProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getAlignClassName } from '@/objects/facets/Alignable'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'

/**
 * Column Component
 * Child of Columns that defines the width and alignment of one column.
 * @param children {ReactNode} Column content
 * @param size {ColumnsSize} Column width in twelfths (1 to 12). Native: computed from the parent Columns width and gap
 * @param narrow {boolean} Makes the column only as wide as its content
 * @param verticalAlign {Align | AlignValues | Alignable | AlignableValues} Vertical alignment of the column content: CENTER, START or END (Web also STRETCH)
 * @param align {Align | AlignValues | Alignable | AlignableValues} Not read by the component, so it has no effect
 * @param id {string} Custom id attribute (`nativeID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id (`data-testid`)
 * @param className {string} Additional CSS classes
 * @param mobileSize {ColumnsSize} Column width from the mobile breakpoint (`is-<n>-mobile`)
 * @param tabletSize {ColumnsSize} Column width from the tablet breakpoint (`is-<n>-tablet`)
 * @param touchSize {ColumnsSize} Column width from the touch breakpoint (applies the `is-<n>-tablet` class)
 * @param desktopSize {ColumnsSize} Column width from the desktop breakpoint (`is-<n>-desktop`)
 * @param widescreenSize {ColumnsSize} Column width from the widescreen breakpoint (`is-<n>-widescreen`)
 * @param fullhdSize {ColumnsSize} Column width from the fullhd breakpoint (`is-<n>-fullhd`)
 * @param offset {ColumnsSize} Column offset in twelfths (`is-offset-<n>`)
 * @param mobileOffset {ColumnsSize} Column offset from the mobile breakpoint (`is-offset-<n>-mobile`)
 * @param tabletOffset {ColumnsSize} Column offset from the tablet breakpoint (`is-offset-<n>-tablet`)
 * @param touchOffset {ColumnsSize} Column offset from the touch breakpoint (applies the `is-offset-<n>-tablet` class)
 * @param desktopOffset {ColumnsSize} Column offset from the desktop breakpoint (`is-offset-<n>-desktop`)
 * @param widescreenOffset {ColumnsSize} Column offset from the widescreen breakpoint (`is-offset-<n>-widescreen`)
 * @param fullhdOffset {ColumnsSize} Column offset from the fullhd breakpoint (`is-offset-<n>-fullhd`)
 */
const Column = forwardRef<ColumnRef, ColumnProps>(
  (
    {
      className,
      id,
      size,
      mobileSize,
      tabletSize,
      touchSize,
      desktopSize,
      widescreenSize,
      fullhdSize,
      offset,
      mobileOffset,
      tabletOffset,
      touchOffset,
      desktopOffset,
      widescreenOffset,
      fullhdOffset,
      narrow,
      verticalAlign,
      testId,
      ...others
    },
    ref,
  ) => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'column',
        size && is(`${size}`),
        mobileSize && is(`${mobileSize}-mobile`),
        tabletSize && is(`${tabletSize}-tablet`),
        touchSize && is(`${touchSize}-tablet`),
        desktopSize && is(`${desktopSize}-desktop`),
        widescreenSize && is(`${widescreenSize}-widescreen`),
        fullhdSize && is(`${fullhdSize}-fullhd`),
        offset && is(`offset-${offset}`),
        mobileOffset && is(`offset-${mobileOffset}-mobile`),
        tabletOffset && is(`offset-${tabletOffset}-tablet`),
        touchOffset && is(`offset-${touchOffset}-tablet`),
        desktopOffset && is(`offset-${desktopOffset}-desktop`),
        widescreenOffset && is(`offset-${widescreenOffset}-widescreen`),
        fullhdOffset && is(`offset-${fullhdOffset}-fullhd`),
        narrow && is('narrow'),
        verticalAlign && is(getAlignClassName(verticalAlign)),
        className,
      ),
    )

    return <div ref={ref} id={id} className={classes} data-testid={testId} {...others} />
  },
)
Column.displayName = ComponentName.Column
export default Column

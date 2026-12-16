import { ColumnsProps, ColumnsRef } from '@/components/columns/ColumnsProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getAlignClassName } from '@/objects/facets/Alignable'
import { getJustifiedClassName } from '@/objects/facets/Justifiable'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'

/**
 * Columns Component
 * Horizontal layout that arranges Column children side by side.
 * @param children {ReactNode} Column components
 * @param gap {GapSize} Gap between columns (0 to 10). Web: `has-gap-<n>` class; Native: 0, 4, 8, 12, 16, 24, 32, 40, 48, 54 or 62 px, default 16 px
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of columns: Web handles CENTER, START and END (default START); Native only handles `ALIGNED_CENTER` (centered)
 * @param verticalAlign {Align | AlignValues | Alignable | AlignableValues} Vertical alignment of columns: CENTER, START, END (Web also STRETCH)
 * @param multiline {boolean} Lets columns wrap onto several lines
 * @param scrollable {boolean} Makes the columns scrollable horizontally
 * @param fullBleed {boolean} Extends the columns to the full width of the screen
 * @param fullheight {boolean} Makes the columns take the full height of the parent
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute (`nativeID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param mobile {boolean} Keeps the columns side by side on mobile instead of stacking them
 * @param marginless {boolean} Removes the margin of the columns
 */
const Columns = forwardRef<ColumnsRef, ColumnsProps>(
  (
    { className, id, multiline, scrollable, mobile, gap, fullBleed, marginless, align, verticalAlign, fullheight, testId, ...others },
    ref,
  ) => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'columns',
        multiline && is('multiline'),
        fullBleed && is('fullbleed'),
        scrollable && is('scrollable'),
        gap && has(`gap-${gap}`),
        typeof gap !== 'undefined' && gap === 0 && is('gapless'),
        mobile && is('mobile'),
        align && is(getJustifiedClassName(align)),
        verticalAlign && is(getAlignClassName(verticalAlign)),
        marginless && is(`marginless`),
        fullheight && is('fullheight'),
        className,
      ),
    )

    return <div ref={ref} id={id} className={classes} data-testid={testId} {...others} />
  },
)
Columns.displayName = ComponentName.Columns
export default Columns

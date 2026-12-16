import { ColumnNativeRef, ColumnProps } from '@/components/columns/column/ColumnProps'
import { ColumnsContext } from '@/components/columns/context'
import { ComponentName } from '@/components/enumsComponentsName'
import { getAlignStyle } from '@/objects/facets/Alignable'
import { forwardRef, memo, useContext, useMemo } from 'react'
import { View, ViewStyle } from 'react-native'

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
const Column = memo(forwardRef<ColumnNativeRef, ColumnProps>(
  ({ children, narrow, size, verticalAlign, ...others }, ref): JSX.Element => {
    const { width, realGap, scrollable, childrensLength } = useContext(ColumnsContext)

    const calculatedWidth = useMemo(() =>
      (size && width > 0 ? (size / 12) * width - realGap * ((childrensLength - 1) / childrensLength) : null),
      [size, width, realGap, childrensLength]
    )

    const scrollableStyle: ViewStyle = useMemo(
      () => ({
        width: calculatedWidth || (narrow ? 'auto' : width - 2 * realGap),
      }),
      [calculatedWidth, narrow, width, realGap],
    )

    const noScrollableStyle: ViewStyle = useMemo(
      () => ({
        flex: narrow ? 0 : 1,
        flexGrow: size || narrow ? 0 : 1,
        flexShrink: narrow ? 1 : 0,
        flexBasis: calculatedWidth || (size ? `${(size / 12) * 100}%` : 'auto'),
      }),
      [narrow, size, calculatedWidth],
    )

    const justifyContentStyle = useMemo(
      () => ({ justifyContent: getAlignStyle(verticalAlign) as 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly' }),
      [verticalAlign]
    )

    return (
      <View
        ref={ref}
        style={[
          scrollable && scrollableStyle,
          !scrollable && noScrollableStyle,
          justifyContentStyle,
        ]}
        {...others}
      >
        {children}
      </View>
    )
  },
))

Column.displayName = ComponentName.Column

export default Column

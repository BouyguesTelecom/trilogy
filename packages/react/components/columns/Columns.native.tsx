import { ColumnsNativeRef, ColumnsProps } from '@/components/columns/ColumnsProps'
import { ColumnsGapValue, GapSize } from '@/components/columns/ColumnsTypes'
import { ColumnsContext, ColumnsContextType } from '@/components/columns/context'
import { ComponentName } from '@/components/enumsComponentsName'
import { Alignable, getAlignStyle } from '@/objects/facets/Alignable'
import { useState, useMemo, useCallback, Children, forwardRef } from 'react'
import { Dimensions, LayoutChangeEvent, ScrollView, StyleSheet, View } from 'react-native'

const staticStyles = StyleSheet.create({
  centered: {
    justifyContent: 'center',
  },
  multiline: {
    flexWrap: 'wrap',
  },
  mobile: {
    flexDirection: 'column',
  },
})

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
const Columns = forwardRef<ColumnsNativeRef, ColumnsProps>(
  ({ children, align, gap, verticalAlign, fullBleed, scrollable, multiline, fullheight, testId, ...others }, ref): JSX.Element => {
    const [width, setWidth] = useState(0)
    const [enlarge, setEnlarge] = useState(0)

    const onLayoutHandler = useCallback(
      (event: LayoutChangeEvent) => {
        if (!width) {
          const { width } = event.nativeEvent.layout
          if (fullBleed) {
            setEnlarge((Dimensions.get('screen').width - width) / 2)
          }
          setWidth(width)
        }
      },
      [fullBleed, width],
    )

    const realGap = useMemo(() => (typeof gap === 'undefined' && 16) || ColumnsGapValue[gap as GapSize], [gap])

    const dynamicStyles = useMemo(() => ({
      columns: {
        width: fullBleed && width ? width + enlarge * 2 : '100%' as const,
        marginHorizontal: -enlarge,
        paddingHorizontal: enlarge,
        flexDirection: 'row' as const,
        gap: realGap,
        height: fullheight ? '100%' as const : 'auto' as const
      },
      verticalAlign: {
        alignItems: getAlignStyle(verticalAlign) as 'flex-start' | 'flex-end' | 'center' | 'stretch',
      },
      scrollContainer: {
        paddingHorizontal: enlarge,
        gap: realGap,
      },
    }), [fullBleed, width, enlarge, realGap, fullheight, verticalAlign])

    const contextValue = useMemo((): ColumnsContextType => ({
      width,
      realGap,
      scrollable: scrollable || false,
      childrensLength: Children.count(children),
    }), [width, realGap, scrollable, children])

    return (
      <ColumnsContext.Provider value={contextValue}>
        {!scrollable && (
          <View
            testID={testId}
            ref={ref}
            onLayout={onLayoutHandler}
            style={[
              dynamicStyles.columns,
              multiline && staticStyles.multiline,
              align === Alignable.ALIGNED_CENTER && staticStyles.centered,
              verticalAlign && dynamicStyles.verticalAlign,
            ]}
            {...others}
          >
            {children}
          </View>
        )}

        {scrollable && (
          <View
            onLayout={onLayoutHandler}
            style={{
              marginHorizontal: -enlarge,
            }}
          >
            <ScrollView
              horizontal
              contentContainerStyle={dynamicStyles.scrollContainer}
              showsHorizontalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          </View>
        )}
      </ColumnsContext.Provider>
    )
  },
)

Columns.displayName = ComponentName.Columns
export default Columns

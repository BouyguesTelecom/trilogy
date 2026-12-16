import { ComponentName } from '@/components/enumsComponentsName'
import { getAlignStyle } from '@/objects/facets/Alignable'
import { getJustifyStyle } from '@/objects/facets/Justifiable'
import { useState, Children, forwardRef, useCallback, useMemo } from 'react'
import { Dimensions, LayoutChangeEvent, ScrollView, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { ColumnsGapValue } from '@/components/columns'
import { FlexBoxNativeRef, FlexBoxProps } from '@/components/flex-box/FlexBoxProps'
import { FlexBoxContext } from '@/components/flex-box/context'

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
const FlexBox = forwardRef<FlexBoxNativeRef, FlexBoxProps>(
  ({ id, gap, direction = 'row', align, justify, scrollable, fullBleed, children, fullheight, testId, ...others }, ref) => {
    const [width, setWidth] = useState(0)
    const [enlarge, setEnlarge] = useState(0)
    const isValueDirection = typeof direction === 'string'
    const isValueAlign = typeof align === 'string'
    const isValueJustify = typeof justify === 'string'

    const onLayoutHandler = useCallback(
      (event: LayoutChangeEvent) => {
        if (!width) {
          const { width } = event.nativeEvent.layout
          if (fullBleed) setEnlarge((Dimensions.get('screen').width - width) / 2)
          setWidth(width)
        }
      },
      [fullBleed, width],
    )

    const gapIndex = (gap && typeof gap === 'number' && gap) || (gap && gap?.mobile) || 0
    const realGap = useMemo(() => (typeof gap === 'undefined' ? 8 : ColumnsGapValue[gapIndex]), [gap])

    const styles = memoStyles({
      columns: {
        flexDirection: !isValueDirection ? direction?.mobile : direction,
        gap: realGap,
        alignItems: !isValueAlign ? getAlignStyle(align?.mobile) : getAlignStyle(align),
        justifyContent: !isValueJustify ? getJustifyStyle(justify?.mobile) : getJustifyStyle(justify),
        width: fullBleed && width ? width + enlarge * 2 : '100%',
        marginHorizontal: -enlarge,
        paddingHorizontal: enlarge,
        height: fullheight ? '100%' : 'auto',
      },
      columnsScrollable: {
        paddingHorizontal: enlarge,
        gap: realGap,
        alignItems: !isValueAlign ? getAlignStyle(align?.mobile) : getAlignStyle(align),
        justifyContent: !isValueJustify ? getJustifyStyle(justify?.mobile) : getJustifyStyle(justify),
      },
    })

    return (
      <FlexBoxContext.Provider
        value={{
          width,
          realGap,
          scrollable: scrollable || false,
          childrenLength: Children.count(children),
        }}
      >
        {!scrollable && (
          <View testID={testId} id={id} ref={ref} onLayout={onLayoutHandler} style={[styles.columns]} {...others}>
            {children}
          </View>
        )}

        {scrollable && (
          <View
            testID={testId}
            id={id}
            onLayout={onLayoutHandler}
            style={{
              marginHorizontal: -enlarge,
            }}
          >
            <ScrollView
              horizontal
              contentContainerStyle={styles.columnsScrollable}
              showsHorizontalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          </View>
        )}
      </FlexBoxContext.Provider>
    )
  },
)

FlexBox.displayName = ComponentName.FlexBox
export default FlexBox

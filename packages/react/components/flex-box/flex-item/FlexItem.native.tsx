import { ComponentName } from '@/components/enumsComponentsName'
import { FlexItemNativeRef, FlexItemProps } from '@/components/flex-box/flex-item/FlexItemProps'
import { getAlignStyle } from '@/objects/facets/Alignable'
import { forwardRef, useContext, useMemo } from 'react'
import { View, ViewStyle } from 'react-native'
import { FlexBoxContext } from '@/components/flex-box/context'

/**
 * FlexItem Component
 * Child of a FlexBox that defines its own width and vertical alignment.
 * @param children {ReactNode} FlexItem content
 * @param size {FlexSize | FlexItemSize} Item width in 12 columns (FlexItemSize 1-12) or a responsive object. Web: `mobile|tablet|touch|desktop|widescreen|fullhd`. Native: only a number or `mobile` is read.
 * @param narrow {boolean} Sizes the item to its content instead of filling the available space
 * @param verticalAlign {Alignable | AlignableValues | Align | AlignValues} Vertical alignment of the item (Align: CENTER|START|END|STRETCH, plus deprecated ALIGNED_* values). Native: default START, STRETCH falls back to START.
 * @param align {Alignable | AlignableValues | Align | AlignValues} Declared by `AlignableProps` but not read by FlexItem: no effect.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const FlexItem = forwardRef<FlexItemNativeRef, FlexItemProps>(
  ({ id, size, narrow, verticalAlign, children, testId, ...others }, ref) => {
    const { width, realGap, scrollable, childrenLength } = useContext(FlexBoxContext)
    const realSize = (size && typeof size === 'number' && size) || (size && size?.mobile) || 0

    const scrollableStyle: ViewStyle = useMemo(
      () => ({
        width: realSize
          ? (realSize / 12) * width - realGap * ((childrenLength - 1) / childrenLength)
          : narrow
          ? 'auto'
          : width - 2 * realGap,
      }),
      [realSize, narrow, width, realGap, childrenLength, realSize],
    )

    const noScrollableStyle: ViewStyle = useMemo(
      () => ({
        flex: narrow ? 0 : 1,
        flexGrow: realSize || narrow ? 0 : 1,
        flexShrink: narrow ? 1 : 0,
        flexBasis: realSize ? (realSize / 12) * width - realGap * ((childrenLength - 1) / childrenLength) : 'auto',
      }),
      [realSize, narrow, width, realGap, childrenLength, realSize],
    )

    return (
      <View
        testID={testId}
        id={id}
        ref={ref}
        style={[
          scrollable && scrollableStyle,
          !scrollable && noScrollableStyle,
          { justifyContent: getAlignStyle(verticalAlign) },
        ]}
        {...others}
      >
        {children}
      </View>
    )
  },
)
FlexItem.displayName = ComponentName.FlexItem
export default FlexItem

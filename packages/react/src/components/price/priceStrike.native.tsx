import { useCallback, useMemo, useState, type ReactNode } from "react"
import {
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

interface PriceStrikeProps {
  /** Height is the line thickness. */
  lineStyle: ViewStyle
  style?: StyleProp<ViewStyle>
  children: ReactNode
}

// Draws a line from the bottom-left to the top-right corner of its content.
export function PriceStrike({
  lineStyle,
  style,
  children,
}: PriceStrikeProps): React.JSX.Element {
  const [box, setBox] = useState({ width: 0, height: 0 })
  const onLayout = useCallback(({ nativeEvent }: LayoutChangeEvent) => {
    const { width, height } = nativeEvent.layout
    setBox((previous) =>
      previous.width === width && previous.height === height
        ? previous
        : { width, height }
    )
  }, [])
  const line = useMemo<ViewStyle>(() => {
    const thickness = Number(lineStyle.height ?? 0)
    const length = Math.hypot(box.width, box.height)
    return {
      ...lineStyle,
      position: "absolute",
      left: (box.width - length) / 2,
      top: (box.height - thickness) / 2,
      width: length,
      height: thickness,
      transform: [{ rotate: `${-Math.atan2(box.height, box.width)}rad` }],
    }
  }, [box, lineStyle])

  return (
    <View style={style} onLayout={onLayout}>
      {children}
      {box.width > 0 && (
        <View testID="price-strike" pointerEvents="none" style={line} />
      )}
    </View>
  )
}
